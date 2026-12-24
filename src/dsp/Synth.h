#pragma once
#include <JuceHeader.h>
#include "Operator.h"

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

    void renderNextBlock (juce::AudioBuffer<float> &outputBuffer, int startSample, int numSamples) override;

private:
    Operator op;
    juce::ADSR envelope;
    juce::ADSR::Parameters envelopeParams { 0.005f, 0.1f, 0.8f, 0.2f };
    float level = 0.0f;
};
