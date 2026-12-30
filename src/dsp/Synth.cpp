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

void SynthVoice::setAttributes(std::array<float, 8> stepPitches, std::array<float, 8> stepTones,
                               std::array<float, 8> stepBends, std::array<float, 8> stepRepeats,
                               int modeIndex, float tension, float inharmonicity, float position,
                               int algorithmIndex, float op0LevelInDb, float op1LevelInDb, float op2LevelInDb)
{
    for (int step = 0; step < 8; step++) // normalize all values
    {
        this->stepPitches[step] = stepPitches[step] / 127;
        this->stepTones[step] = stepTones[step] / 100;
        this->stepBends[step] = stepBends[step] / 12;
        this->stepRepeats[step] = stepRepeats[step] / 4;
    }

    mode0to1 = modeIndex / 2.0f; // modes 0 ~ 2
    tension0to1 = tension / 100;
    inharm0to1 = inharmonicity / 100;
    position0to1 = position / 100;
    algorithm0to1 = algorithmIndex / 9;

    op0Level0to1 = juce::Decibels::decibelsToGain(op0LevelInDb);
    op1Level0to1 = juce::Decibels::decibelsToGain(op1LevelInDb);
    op2Level0to1 = juce::Decibels::decibelsToGain(op2LevelInDb);
}

void SynthVoice::renderNextBlock (juce::AudioBuffer<float> &outputBuffer, int startSample, int numSamples)
{
    if (!isVoiceActive())
        return;

    
    for (int sample = 0; sample < numSamples; ++sample)
    {
        const float envelope = env.process();
        env.setRepeat((int)(stepRepeats[stepIndex] * 4));
        env.repeatTrigger();

        float freqInHz = juce::MidiMessage::getMidiNoteInHertz((int)(stepPitches[stepIndex] * 127));
        float bendAmountInHz = juce::MidiMessage::getMidiNoteInHertz(float((stepBends[stepIndex] * 12.0f))) * envelope;
        freqInHz += bendAmountInHz;


        float tone = 0.125f + stepTones[stepIndex] * 1.0f; // this should be tuned later

        // op1 ~ op3

        std::array<float, 3> gain = {op0Level0to1, op1Level0to1, op2Level0to1};
        for(int oper = 0; oper < 3; oper++){
            ops[oper].setFreqInHz(freqInHz);
            ops[oper].setMode(juce::roundToInt(mode0to1 * 2.0f));

            auto g = getGain(oper);
            float opInput = 0;

            for(int i = 0; i < 4; i++){
                opInput += lastOp[i] * g[i];
            }

            float op = ops[oper].process(opInput) * gain[oper] * envelope;
            lastOp[oper] = op;
        }

        // output
        auto g = getGain(3);
        float output = 0;
        for (int i = 0; i < 4; i++)
        {
            output += lastOp[i] * g[i];
        }

        // update unit delays
        for (int channel = 0; channel < outputBuffer.getNumChannels(); ++channel)
            outputBuffer.addSample (channel, startSample + sample, output);

        if (!env.isActive())
        {
            clearCurrentNote();
            break;
        }
    }
}

