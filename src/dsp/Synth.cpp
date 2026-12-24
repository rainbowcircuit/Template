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

        float op3 = ops[2].process(0.0f) * op3Lvl0to1 * envelope;
        float op2 = ops[1].process(op3) * op2Lvl0to1 * envelope;

        float op1Gain = op1Lvl0to1;
        float op1 = ops[0].process(op2) * op1Gain * envelope;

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

void SynthVoice::processRouting()
{
    pitch0to1 = stepPitches[stepIndex];
    tone0to1 = stepTones[stepIndex];
    inharm0to1 = stepBends[stepIndex];
    repeat0to1 = stepRepeats[stepIndex];

    tension0to1 = 0.0f;
    inharm0to1 = 0.0f;
}