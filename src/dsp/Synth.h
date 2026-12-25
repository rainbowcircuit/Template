#pragma once
#include <JuceHeader.h>
#include "Operator.h"
#include "Envelope.h"

class SynthSound : public juce::SynthesiserSound
{
public:
    bool appliesToNote (int midiNoteNumber) override;
    bool appliesToChannel (int midiChannel) override;
};

class SynthVoice : public juce::SynthesiserVoice
{
public:
    void prepare (double sampleRate);

    bool canPlaySound (juce::SynthesiserSound *sound) override;
    void startNote (int midiNoteNumber, float velocity, juce::SynthesiserSound *sound, int currentPitchWheelPosition) override;
    void stopNote (float velocity, bool allowTailOff) override;
    void pitchWheelMoved (int newPitchWheelValue) override;
    void controllerMoved (int controllerNumber, int newControllerValue) override;

    void setAttributes(std::array<float, 8> stepPitches, std::array<float, 8> stepTones,
                       std::array<float, 8> stepBends, std::array<float, 8> stepRepeats,
                       int mode, float tension, float inharmonicity, float position);

    void renderNextBlock (juce::AudioBuffer<float> &outputBuffer, int startSample, int numSamples) override;
    int getStepIndex() { return stepIndex; }

private:
    std::array<Operator, 3> ops;
    Envelope env;
    int stepIndex = 0;

    std::array<float, 8> stepPitches, stepTones, stepBends, stepRepeats;
    int mode0to1 = 0;
    float pitch0to1 = 0.0f, tone0to1 = 0.0f, bend0to1 = 0.0f, repeat0to1 = 0.0f;
    float tension0to1 = 0.5f, inharm0to1 = 0.5f, position0to1 = 0.5f;
    float op1Lvl0to1 = 0.0f, op2Lvl0to1 = 0.0f, op3Lvl0to1 = 0.0f, noiseLvl0to1 = 0.0f, noiseFreq0to1 = 0.0f;

    float level = 0.0f;
};
