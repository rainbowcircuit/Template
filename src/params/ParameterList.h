#pragma once

// X(id, displayName, min, max, step, skew, default)
#define TEMPLATE_FLOAT_PARAMS(X)                                       \
    X(gain, "Gain", -60.0f, 12.0f, 0.01f, 2.0f, 0.0f)                  \
    X(step1Tone, "Step 1 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
    X(step2Tone, "Step 2 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
    X(step3Tone, "Step 3 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
    X(step4Tone, "Step 4 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
    X(step5Tone, "Step 5 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
    X(step6Tone, "Step 6 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
    X(step7Tone, "Step 7 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
    X(step8Tone, "Step 8 Tone", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)       \
                                                                       \
    X(step1Bend, "Step 1 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
    X(step2Bend, "Step 2 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
    X(step3Bend, "Step 3 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
    X(step4Bend, "Step 4 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
    X(step5Bend, "Step 5 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
    X(step6Bend, "Step 6 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
    X(step7Bend, "Step 7 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
    X(step8Bend, "Step 8 Bend", -12.0f, 12.0f, 0.01f, 1.0f, 0.0f)      \
                                                                       \
    X(tension, "Tension", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)             \
    X(inharmonicity, "Inharmonicity", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f) \
    X(position, "Position", 0.0f, 100.0f, 0.01f, 1.0f, 0.0f)           \
                                                                       \
    X(op0Level, "Oper 1 Level", -72.0f, 6.0f, 0.01f, 1.0f, 0.0f)       \
    X(op1Level, "Oper 2 Level", -72.0f, 6.0f, 0.01f, 1.0f, 0.0f)       \
    X(op2Level, "Oper 3 Level", -72.0f, 6.0f, 0.01f, 1.0f, 0.0f)

// X(id, displayName, default = bool)
#define TEMPLATE_BOOL_PARAMS(X) \
    X(noteInputMode, "Note Input Mode", false)

// X(id, displayName, min, max, default)
#define TEMPLATE_INT_PARAMS(X) \
    X(step1Pitch, "Step 1 Pitch", 0, 127, 36) \
    X(step2Pitch, "Step 2 Pitch", 0, 127, 36) \
    X(step3Pitch, "Step 3 Pitch", 0, 127, 36) \
    X(step4Pitch, "Step 4 Pitch", 0, 127, 36) \
    X(step5Pitch, "Step 5 Pitch", 0, 127, 36) \
    X(step6Pitch, "Step 6 Pitch", 0, 127, 36) \
    X(step7Pitch, "Step 7 Pitch", 0, 127, 36) \
    X(step8Pitch, "Step 8 Pitch", 0, 127, 36) \
    \
    X(step1Repeat, "Step 1 Repeat", 0, 4, 1) \
    X(step2Repeat, "Step 2 Repeat", 0, 4, 1) \
    X(step3Repeat, "Step 3 Repeat", 0, 4, 1) \
    X(step4Repeat, "Step 4 Repeat", 0, 4, 1) \
    X(step5Repeat, "Step 5 Repeat", 0, 4, 1) \
    X(step6Repeat, "Step 6 Repeat", 0, 4, 1) \
    X(step7Repeat, "Step 7 Repeat", 0, 4, 1) \
    X(step8Repeat, "Step 8 Repeat", 0, 4, 1) \
    \
    X(modeIndex, "Mode Index", 0, 2, 0) \
    X(algorithmIndex, "Algorithm Index", 0, 9, 0)

// X(id, displayName = string, choices = juce::StringArray("Up", "Down"), defaultIndex = 0)
#define TEMPLATE_CHOICE_PARAMS(X)

#define TEMPLATE_ALL_SCALAR_PARAMS(X) \
        TEMPLATE_FLOAT_PARAMS(X)          \
        TEMPLATE_BOOL_PARAMS(X)           \
        TEMPLATE_INT_PARAMS(X)            \
        TEMPLATE_CHOICE_PARAMS(X)
