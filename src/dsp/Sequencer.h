#pragma once
#include <JuceHeader.h>
#include <cmath>

class Sequencer
{
public:
    void prepare(double newSampleRate)
    {
        sampleRate = newSampleRate;
        updateAngle();
    }

    void setEnabled(bool shouldBeEnabled) { isEnabled = shouldBeEnabled; }
    void setTempo(double bpm) { tempo = bpm; updateAngle(); }
    void setBaseNote(int note) { baseNote = note; }
    void setSwing(float newSwing) { swing = juce::jlimit(0.01f, 0.99f, newSwing); }

    void process(juce::MidiBuffer &midi, int sampleIndex)
    {
        if (!isEnabled)
            return;

        phase += angle;
        if (phase >= 1.0f) phase -= 1.0f;

        bool gate = phase < swing;
        bool rising = gate && !lastGate;
        bool falling = !gate && lastGate;
        lastGate = gate;

        if (rising)
        {
            noteNumber = (noteNumber + 1) % numSteps;
            midi.addEvent(juce::MidiMessage::noteOn(1, baseNote + noteNumber, 1.0f), sampleIndex);
        }
        else if (falling)
        {
            midi.addEvent(juce::MidiMessage::noteOff(1, baseNote + noteNumber, 1.0f), sampleIndex);
        }
    }

private:
    void updateAngle()
    {
        const double stepsPerSecond = (tempo / 60.0) * 2.0;
        angle = (float) (stepsPerSecond / sampleRate);
    }

    double sampleRate = 48000.0, tempo = 120.0;
    static constexpr int numSteps = 8;

    bool isEnabled = true, lastGate = false;
    int baseNote = 64, noteNumber = numSteps - 1;
    float swing = 0.65f, phase = 0.0f, angle = 0.0f;
};
