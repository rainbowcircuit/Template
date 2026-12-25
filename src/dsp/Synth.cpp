#include "Synth.h"

bool SynthSound::appliesToNote (int /*midiNoteNumber*/)
{
    return true;
}

bool SynthSound::appliesToChannel (int /*midiChannel*/)
{
    return true;
}

void SynthVoice::prepare (double sampleRate)
{
    ops[0].prepare(sampleRate);
    ops[1].prepare(sampleRate);
    ops[2].prepare(sampleRate);

    env.setSampleRate (sampleRate);
}

bool SynthVoice::canPlaySound (juce::SynthesiserSound *sound)
{
    return dynamic_cast<SynthSound *> (sound) != nullptr;
}

void SynthVoice::startNote (int midiNoteNumber, float velocity, juce::SynthesiserSound * /*sound*/, int /*currentPitchWheelPosition*/)
{
    level = velocity;
    stepIndex = midiNoteNumber - 64;

    const auto freqInHz = (float)juce::MidiMessage::getMidiNoteInHertz(midiNoteNumber);
    ops[0].setFreqInHz(freqInHz);
    ops[1].setFreqInHz(freqInHz);
    ops[2].setFreqInHz(freqInHz);

    ops[0].reset();
    ops[1].reset();
    ops[2].reset();

    env.trigger();
}

void SynthVoice::stopNote (float /*velocity*/, bool allowTailOff)
{
    if (allowTailOff)
    {

    }
    else
    {
        clearCurrentNote();
    }
}

void SynthVoice::pitchWheelMoved (int /*newPitchWheelValue*/)
{
}

void SynthVoice::controllerMoved (int /*controllerNumber*/, int /*newControllerValue*/)
{
}

void SynthVoice::renderNextBlock (juce::AudioBuffer<float> &outputBuffer, int startSample, int numSamples)
{
    if (!isVoiceActive())
        return;


    for (int i = 0; i < numSamples; ++i)
    {
        const float envelope = env.process();
        env.setRepeat((int)(stepRepeats[stepIndex] * 4));
        env.repeatTrigger();

        float freqInHz = juce::MidiMessage::getMidiNoteInHertz((int)(stepPitches[stepIndex] * 127));
        float bendAmountInHz = juce::MidiMessage::getMidiNoteInHertz(float((stepBends[stepIndex] * 12.0f))) * envelope;
        freqInHz += bendAmountInHz;

        ops[0].setFreqInHz(freqInHz);
        ops[1].setFreqInHz(freqInHz);
        ops[2].setFreqInHz(freqInHz);

        float tone = 1.0f + stepTones[stepIndex] * 4.0f; // this should be tuned later
        float op3 = ops[2].process(0.0f) * envelope;
        float op2 = ops[1].process(op3 * tone) * envelope;
        float op1 = ops[0].process(op2 * tone) * envelope;

        const float sample = op1;
        for (int channel = 0; channel < outputBuffer.getNumChannels(); ++channel)
            outputBuffer.addSample (channel, startSample + i, sample);

        if (!env.isActive())
        {
            clearCurrentNote();
            break;
        }
    }
}

void SynthVoice::setAttributes(std::array<float, 8> stepPitches, std::array<float, 8> stepTones,
                               std::array<float, 8> stepBends, std::array<float, 8> stepRepeats,
                               int modeIndex, float tension, float inharmonicity, float position)
{
    for(int step = 0; step < 8; step++){ // normalize all values
        this->stepPitches[step] = stepPitches[step] / 127;
        this->stepTones[step] = stepTones[step] / 100;
        this->stepBends[step] = stepBends[step] / 12; 
        this->stepRepeats[step] = stepRepeats[step] / 4;
    }

    tension0to1 = tension / 100;
    inharm0to1 = inharmonicity / 100;
    position0to1 = position / 100;    
}
