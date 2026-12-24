#pragma once
#include <JuceHeader.h>
#include <cmath>

class Envelope
{
public:
    void setSampleRate(double newSampleRate)
    {
        sampleRate = newSampleRate;
        suppression.reset(sampleRate, 0.01);
        updateCoeff();
    }

    void setDecay(float milliseconds)
    {
        decayMs = milliseconds;
        updateCoeff();
    }

    void suppressEnvelope(bool shouldSuppress) noexcept
    {
        suppression.setTargetValue(shouldSuppress ? 0.0f : 1.0f);
    }

    void trigger() noexcept { envelope = 1.0f; }

    float process() noexcept
    {
        const float out = envelope;
        envelope *= coeff;
        return out * suppression.getNextValue();
    }

    bool isActive() const noexcept { return envelope > 0.0001f; }

private:
    void updateCoeff()
    {
        const double samples = std::max(decayMs * 0.001 * sampleRate, 1.0);
        coeff = (float)std::exp(-6.9077552789821 / samples);
    }

    double sampleRate = 48000.0;
    float decayMs = 200.0f, coeff = 0.0f, envelope = 0.0f;
    juce::SmoothedValue<float> suppression{1.0f};
};