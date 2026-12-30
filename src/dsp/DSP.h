#pragma once
#include <JuceHeader.h>

class SVF
{
public:
    void prepare(float sampleRate)
    {
        this->sampleRate = sampleRate;
        reset();
    }

    void setCoefficients(float cf, float q)
    {
        g = juce::dsp::FastMathApproximations::tan(juce::MathConstants<float>::pi * cf / static_cast<float>(sampleRate));
        k = 1.0f / std::max(q, 0.001f);
        a1 = 1.0f / (1.0f + g * (g + k));
        a2 = g * a1;
        a3 = g * a2;
    }

    float processSample(float x, float shape) noexcept // shape crossfade 0 ~ 1
    {
        float v3 = x - z2;
        float v1 = a1 * z1 + a2 * v3;
        float v2 = z2 + a2 * z1 + a3 * v3;

        z1 = 2.0f * v1 - z1;
        z2 = 2.0f * v2 - z2;

        float lp = v2;
        float bp = v1 * k;
        float hp = x - k * v1 - v2;
        float lpToBp = std::clamp(shape * 2, 0.0f, 1.0f);
        float bpToHp = std::clamp(shape * 2 - 1.0f, 0.0f, 1.0f);

        float y = lp + (bp - lp) * lpToBp + (hp - bp) * bpToHp;
        return y;
    }

private:
    void reset()
    {
        g = 0.0f, k = 0.0f, a1 = 0.0f, a2 = 0.0f, a3 = 0.0f;
        z1 = 0.0f, z2 = 0.0f;
    }

    double sampleRate = 48000.0;
    float g = 0.0f, k = 0.0f, a1 = 0.0f, a2 = 0.0f, a3 = 0.0f, z1 = 0.0f, z2 = 0.0f;
};

struct SAH 
{
    void prepare(double sampleRate) { this->sampleRate = sampleRate; }

    float process(float input, float rateInHz){
        float y = prevInput, incr = rateInHz / sampleRate;
        phase += incr;
        if (phase >= 1.0f) phase -= 1.0f;
        bool trig = phase < prevPhase;

        if (trig) y = prevInput = input;
        prevPhase = phase;

        return y;
    }

    double sampleRate;
    float prevInput = 0.0f, phase = 0.0f, prevPhase = 0.0f;
};