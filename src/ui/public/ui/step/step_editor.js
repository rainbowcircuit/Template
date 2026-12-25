import { LitElement, html, css } from 'lit';
import { drawPitch, drawTone, drawBend, drawRepeat } from './drawing.js';
import '../components/slider.js'

class StepInstance extends LitElement {
    static properties = {
        index: { type: Number },
        active: { type: Boolean },
    };

    static styles = css`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
            padding: 10px;
            gap: 16px;
            box-sizing: border-box;
        }

        label {
            margin: 0;
            font-size: 12px;
            font-family: Verdana;
            color: #696969;
            text-align: center;
        }

        .knob-row {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
        }

        template-visualizer {
            flex: 1;
            min-height: 0;
        }
    `;

    constructor() {
        super();


    }

    firstUpdated() {
    }

    render() {
        return html`
        <div style="padding: 10px; height: 400px; display: flex; flex-direction: column; justify-content: space-evenly; align-items: center; background-color: ${this.active ? '#333333' : '#212121'}">
            <div class="knob-row">
                <label>Pitch</label>
                <pict-slider .drawing=${drawPitch} 
                    .drawingAux=${[this.index]}
                    style="--slider-width: 70px; --slider-height: 40px">
                </pict-slider>
                <num-slider style="--numbox-align: center"></num-slider>
            </div>

            <div class="knob-row">
                <label>Tone</label>
                <pict-slider .drawing=${drawTone} 
                .drawingAux=${[this.index]}
                style="--slider-width: 70px; --slider-height: 65px"></pict-slider>
                <num-slider style="--numbox-align: center"></num-slider>
            </div>

            <div class="knob-row">
                <label>Bend</label>
                <pict-slider .drawing=${drawBend} 
                .drawingAux=${[this.index]}
                style="--slider-width: 70px; --slider-height: 35px"></pict-slider>
            </div>

            <div class="knob-row">
                <label>Repeat</label>
                <pict-slider .drawing=${drawRepeat} 
                                .drawingAux=${[this.index]}

                style="--slider-width: 70px; --slider-height: 25px"></pict-slider>
                <num-slider style="--numbox-align: center"></num-slider>
            </div>
        </div>
        `
    }
}

customElements.define("step-instance", StepInstance);

class StepEditor extends LitElement
{
    static numSteps = 8;

    static properties = {
        currentStep: { state: true }
    }

    constructor(){
        super();
        this.currentStep = 0;
    }

    firstUpdated(){

    }

    connectedCallback() {
        super.connectedCallback();
        if (window.__JUCE__) {
            window.__JUCE__.backend.addEventListener("stepIndex", (value) => {
                const { stepIndex = 0 } = JSON.parse(value);
                this.currentStep = stepIndex;
            });
        }
    }

    render(){
        return html`
        <div>
            <div style="display: flex">
                ${Array.from({ length: StepEditor.numSteps }, (_, i) => html`
                    <step-instance .index=${i} .active=${i === this.currentStep}></step-instance>
                `)}
            </div>
        </div>
        `
    }
}

customElements.define("step-editor", StepEditor);