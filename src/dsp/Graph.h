#pragma once
#include <JuceHeader.h>
#include <cmath>
#include "/Operator.h"

class Graph
{
public:
    void prepare(double sampleRate)
    {
        this->sampleRate = sampleRate;
    }

    void setAlgorithm(){}

    
    std::array<3, Operator>
    double sampleRate = 48000.0;

    void renderConnection(){

    }

    struct Connection 
    {
        int fromNode = -1;
        int toNode = -1;
    }

    struct Param
    {
        bool isConnected = false;
        float origVal = 0.0f;
        float patchedVal = 0.0f;
        float value = isConnected ? origVal : patchedVal;
    };
    
    std::array<25, Param> pts;

    unordered_map<string, int> p;
    p["pitchOut"] = 0;
    p["toneOut"] = 1;
    p["bendOut"] = 2;
    p["rptOut"] = 3;
    p["stepOut"] = 4;

    p["pitchIn"] = 5;
    p["toneIn"] = 6;
    p["bendIn"] = 7;
    p["rptIn"] = 8;
    p["stepIn"] = 9;

    p["modeIn"] = 10;
    p["tensionIn"] = 11;
    p["inharmIn"] = 12;
    p["posIn"] = 13;
    p["algoIn"] = 14;

    p["atkIn"] = 15;
    p["susIn"] = 16;
    p["resPitchIn"] = 17;
    p["resAmtIn"] = 18;
    p["rvbIn"] = 19;
};