#pragma once
#include <JuceHeader.h>
#include <cmath>
#include "DSP.h"

class Operator {
public:
    void prepare(double sampleRate){
        this->sampleRate = sampleRate;

        // fill table with one full sine cycle
        const float pi = juce::MathConstants<float>::pi;
        for (int i = 0; i < tableSize; ++i)
        {
            table[(size_t) i] = std::sin(2.0f * pi * (float) i / (float) tableSize);
        }

        sah.prepare(sampleRate);
        bpf.prepare(sampleRate);
    }

    void reset(){
        phase = 0.0f, feedback = 0.0f;
    }

    float getSineTable(float index) const 
    {
        index = std::fmod(index, (float) tableSize);
        if (index < 0.0f) index += (float) tableSize;

        int indexA = (int) index;
        int indexB = (indexA + 1) % tableSize;
        float frac = index - (float) indexA;

        return table[(size_t) indexA] + frac * (table[(size_t) indexB] - table[(size_t) indexA]);
    }

    void setFreqInHz(float freqInHz)
    {
        angle = (float) (freqInHz / sampleRate);
    }

    float process(float mod)
    {
        float y = 0.0f;

        switch(mode){
            case 0:
            {
                phase += angle + mod;
                if (phase >= 1.0f) phase -= 1.0f;
                y = getSineTable(phase * (float)tableSize);

                break;
            }
            case 1:
            {
                phase += angle + mod + feedback * feedbackAmount;
                if (phase >= 1.0f) phase -= 1.0f;

                float sample = getSineTable(phase * (float)tableSize);
                bpf.setCoefficients(angle * sampleRate, 0.707);
                feedback = bpf.processSample(sample, 0.5);
                y = sample;

                break;
            }

            case 2:
                phase += angle + mod;
                if (phase >= 1.0f) phase -= 1.0f;

                rmPhase += angle;
                if (rmPhase >= 1.0f) rmPhase = 0.0f;

                float rmFreqInHz = (angle * sampleRate) * 2.25;
                 float rmSample = getSineTable(rmPhase * (float)tableSize);
                rmSample = sah.process(rmSample, rmFreqInHz);

                float sample = getSineTable(phase * (float)tableSize);
                y = sample * rmSample;

                break;

           // default:
           //     break;
        }

        return y;
    }

private:
    double sampleRate = 48000.0;
    static constexpr int tableSize = 1024;
    std::array<float, tableSize> table {};
    int mode = 2;
    float phase = 0.0f, angle = 0.0f, feedback = 0.0f, rmPhase;
    float feedbackAmount = 0.0f, releaseMs = 0.0f;
    SAH sah;
    SVF bpf;
};
