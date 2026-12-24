#pragma once
#include <JuceHeader.h>
#include <cmath>

class Operator {
public:
    void prepare(double newSampleRate){
        sampleRate = newSampleRate;

        // fill table with one full sine cycle
        const float pi = juce::MathConstants<float>::pi;
        for (int i = 0; i < tableSize; ++i)
        {
            table[(size_t) i] = std::sin(2.0f * pi * (float) i / (float) tableSize);
        }
    }

    float getInterpTable(float index) const {
        // wrap into [0, tableSize) so the read always lands on a valid pair of samples
        index = std::fmod(index, (float) tableSize);
        if (index < 0.0f) index += (float) tableSize;

        int indexA = (int) index;
        int indexB = (indexA + 1) % tableSize;
        float frac = index - (float) indexA;

        return table[(size_t) indexA] + frac * (table[(size_t) indexB] - table[(size_t) indexA]);
    }

    void setAttributes(float freqInHz, float amount, float rlsInMs)
    {
        angle = (float) (freqInHz / sampleRate);
        feedbackAmount = amount;
        releaseMs = rlsInMs; // reserved for a future release envelope, unused for now
    }

    float process(float m){
        float y = 0.0f;

        switch(mode){
            case 0:
            {
                // accumulate
                phase += angle + m;
                phase -= std::floor(phase);

                float sample = getInterpTable(phase * (float) tableSize);
                y = std::tanh(sample * 4.0f); // to be changed lated

                break;
            }
            case 1:
            {
                phase += angle + m + feedback * feedbackAmount;
                phase -= std::floor(phase);

                float sample = getInterpTable(phase * (float) tableSize);
                sample = std::tanh(sample * 4.0f);
                feedback = sample;
                y = sample;

                break;
            }

            case 2:
                // add some more;
                break;

            default:
                break;
        }

        return y;
    }

private:
    double sampleRate = 48000.0;
    static constexpr int tableSize = 1024;
    std::array<float, tableSize> table {};
    int mode = 0;
    float phase = 0.0f, angle = 0.0f, feedback = 0.0f;
    float feedbackAmount = 0.0f, releaseMs = 0.0f;
};
