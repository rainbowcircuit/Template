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
                       int modeIndex, float tension, float inharmonicity, float position,
                       int algorithmIndex, float op0LevelInDb, float op1LevelInDb, float op2LevelInDb);

    void renderNextBlock(juce::AudioBuffer<float> &outputBuffer, int startSample, int numSamples) override;
    int getStepIndex() { return stepIndex; }

private:
    std::array<float, 4> getGain(int opSel) // 3 = output
        {
            std::array<std::array<float, 4>, 10> gain = opSel == 0 ? op1AlgGain : opSel == 1 ? op2AlgGain
                                                : opSel == 2   ? op3AlgGain : outputAlgGain;

            int algorithmIndex = juce::roundToInt(algorithm0to1 * 9.0f);
            return gain[algorithmIndex];
        }

    std::array<Operator, 3> ops;
    Envelope env;
    int stepIndex = 0;

    std::array<float, 8> stepPitches, stepTones, stepBends, stepRepeats;
    float mode0to1 = 0.0f;
    float pitch0to1 = 0.0f, tone0to1 = 0.0f, bend0to1 = 0.0f, repeat0to1 = 0.0f;
    float tension0to1 = 0.5f, inharm0to1 = 0.5f, position0to1 = 0.5f, algorithm0to1 = 0;
    float op0Level0to1 = 0.0f, op1Level0to1 = 0.0f, op2Level0to1 = 0.0f, noiseLevel0to1 = 0.0f, noiseFreq0to1 = 0.0f;

    float level = 0.0f;
    std::array<float, 4> lastOp = { 0.0f, 0.0f, 0.0f, 0.0f }; // 4 is noise

    static constexpr std::array<std::array<float, 4>, 10> op3AlgGain =
        {{
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 1.0f},
            {0.0f, 0.0f, 0.0f, 1.0f},
            {0.0f, 0.0f, 0.0f, 1.0f},
        }};

    static constexpr std::array<std::array<float, 4>, 10> op2AlgGain =
        {{
            {0.0f, 0.0f, 1.0f, 0.0f},
            {0.0f, 0.0f, 1.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 1.0f, 0.0f},
            {0.0f, 0.0f, 1.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 1.0f, 1.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 1.0f, 0.0f},
        }};

    static constexpr std::array<std::array<float, 4>, 10> op1AlgGain =
        {{
            {0.0f, 1.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 0.0f, 0.0f},
            {0.0f, 1.0f, 1.0f, 0.0f},
            {0.0f, 1.0f, 0.0f, 1.0f},
            {0.0f, 0.0f, 0.0f, 1.0f},
            {0.0f, 1.0f, 1.0f, 1.0f},
            {0.0f, 1.0f, 0.0f, 0.0f},
            {0.0f, 0.0f, 1.0f, 0.0f},
            {0.0f, 1.0f, 1.0f, 0.0f},
            {0.0f, 1.0f, 0.0f, 0.0f},
        }};

    static constexpr std::array<std::array<float, 4>, 10> outputAlgGain =
        {{
            {1.0f, 0.0f, 0.0f, 1.0f},
            {1.0f, 1.0f, 0.0f, 1.0f},
            {1.0f, 0.0f, 0.0f, 1.0f},
            {1.0f, 0.0f, 0.0f, 0.0f},
            {1.0f, 1.0f, 0.0f, 0.0f},
            {1.0f, 0.0f, 0.0f, 0.0f},
            {1.0f, 0.0f, 0.0f, 0.0f},
            {1.0f, 1.0f, 0.0f, 0.0f},
            {1.0f, 0.0f, 0.0f, 0.0f},
            {1.0f, 0.0f, 0.0f, 0.0f},
        }};
};
