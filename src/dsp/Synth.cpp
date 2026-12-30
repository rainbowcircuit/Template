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
                               int modeIndex, float tension, float inharmonicity, float position)
{
    for (int step = 0; step < 8; step++) // normalize all values
    {
        this->stepPitches[step] = stepPitches[step] / 127;
        this->stepTones[step] = stepTones[step] / 100;
        this->stepBends[step] = stepBends[step] / 12;
        this->stepRepeats[step] = stepRepeats[step] / 4;
    }

    mode0to1 = modeIndex / 4;
    tension0to1 = tension / 100;
    inharm0to1 = inharmonicity / 100;
    position0to1 = position / 100;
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

        ops[0].setFreqInHz(freqInHz);
        ops[1].setFreqInHz(freqInHz);
        ops[2].setFreqInHz(freqInHz);

        float tone = 0.125f + stepTones[stepIndex] * 1.0f; // this should be tuned later

        // op3
        auto g2 = getGain(2);
        float op2Input = lastOp0 * g2[0] + lastOp1 * g2[1] + lastOp2 * g2[2] + lastNoise * g2[3];
        float op2 = ops[2].process(op2Input) * envelope;

        // op2
        auto g1 = getGain(1);
        float op1Input = lastOp0 * g1[0] + lastOp1 * g1[1] + lastOp2 * g1[2] + lastNoise * g1[3];
        float op1 = ops[1].process(op1Input) * envelope;

        // op1
        auto g0 = getGain(0);
        float op0Input = lastOp0 * g0[0] + lastOp1 * g0[1] + lastOp2 * g0[2] + lastNoise * g0[3];
        float op0 = ops[0].process(op0Input) * envelope;

        auto gOut = getGain(3);
        float output = lastOp0 * gOut[0] + lastOp1 * gOut[1] + lastOp2 * gOut[2] + lastNoise * gOut[3];

        // update unit delays
        lastOp2 = op2, lastOp1 = op1, lastOp0 = op0;

        for (int channel = 0; channel < outputBuffer.getNumChannels(); ++channel)
            outputBuffer.addSample (channel, startSample + sample, output);

        if (!env.isActive())
        {
            clearCurrentNote();
            break;
        }
    }
}

