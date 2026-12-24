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
    op.prepare (sampleRate);
    envelope.setSampleRate (sampleRate);
    envelope.setParameters (envelopeParams);
}

bool SynthVoice::canPlaySound (juce::SynthesiserSound *sound)
{
    return dynamic_cast<SynthSound *> (sound) != nullptr;
}

void SynthVoice::startNote (int midiNoteNumber, float velocity, juce::SynthesiserSound * /*sound*/, int /*currentPitchWheelPosition*/)
{
    level = velocity;
    const auto freqHz = (float) juce::MidiMessage::getMidiNoteInHertz (midiNoteNumber);
    op.setAttributes (freqHz, 0.0f, 0.0f);

    envelope.reset();
    envelope.noteOn();
}

void SynthVoice::stopNote (float /*velocity*/, bool allowTailOff)
{
    if (allowTailOff)
    {
        envelope.noteOff();
    }
    else
    {
        clearCurrentNote();
        envelope.reset();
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
    if (! isVoiceActive())
        return;

    for (int i = 0; i < numSamples; ++i)
    {
        const float envValue = envelope.getNextSample();
        const float sample = op.process (0.0f) * level * envValue;

        for (int channel = 0; channel < outputBuffer.getNumChannels(); ++channel)
            outputBuffer.addSample (channel, startSample + i, sample);

        if (! envelope.isActive())
        {
            clearCurrentNote();
            break;
        }
    }
}
