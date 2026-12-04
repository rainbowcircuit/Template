import { LitElement, html, css } from 'lit';
import '../components/slider.js';
import '../components/visualizer.js';
import '../preset/preset_editor.js';
import { getSliderState } from '../../juce.js';
import { drawGainKnob } from './drawing.js';
import { drawAlgorithm, drawDial, drawSmallDial } from '../voice/drawing.js';
export class GainEditor extends LitElement {
    static properties = {
        gainNorm: { type: Number },
    };

    static styles = css`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
            padding: 20px;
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
            gap: 4px;
        }

        template-visualizer {
            flex: 1;
            min-height: 0;
        }
    `;

    constructor() {
        super();
        this.gainNorm = 0.5;
    }

    firstUpdated() {
        this.gainSlider = getSliderState("gain");
        this.onGainChange = () => { this.gainNorm = this.gainSlider.getNormalisedValue(); };
        this.onGainChange();
        this.gainSlider.valueChangedEvent.addListener(this.onGainChange);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        if (this.onGainChange) {
            this.gainSlider?.valueChangedEvent.removeListener(this.onGainChange);
        }
    }

    render() {
        return html`
            <preset-editor></preset-editor>

            <div class="knob-row" style="width: 500px">
                <div style="display: flex; flex-direction: row; justify-content: space-between">
">
                    <div style="display: flex; flex-direction: column">
                        <label>Tension</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawDial}
                            style="--slider-width: 85px; --slider-height: 85px">
                        </pict-slider>
                        <num-slider juceID="gain" suffix=" dB" mode="db" style="--numbox-align: center"></num-slider>
                    </div>

                    <div style="display: flex; flex-direction: column">
                        <label>Inharmonicity</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawDial}
                            style="--slider-width: 85px; --slider-height: 85px">
                        </pict-slider>
                        <num-slider juceID="gain" suffix=" dB" mode="db" style="--numbox-align: center"></num-slider>
                    </div>

                    <div style="display: flex; flex-direction: column">
                        <label>Position</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawDial}
                            style="--slider-width: 85px; --slider-height: 85px">
                        </pict-slider>
                        <num-slider juceID="gain" suffix=" dB" mode="db" style="--numbox-align: center"></num-slider>
                    </div>
                </div>

                <div style="display: flex; flex-direction: row; justify-content: space-between">
                    <div style="display: flex; flex-direction: column">
                        <label>Op1</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 40px; --slider-height: 40px">
                        </pict-slider>

                        <label>Op2</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 40px; --slider-height: 40px">
                        </pict-slider>
                    </div>


                    <div style="display: flex; flex-direction: column">
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawAlgorithm}
                            style="--slider-width: 100px; --slider-height: 100px">
                        </pict-slider>
                    </div>

                    <div style="display: flex; flex-direction: column">
                        <label>Op3</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 40px; --slider-height: 40px">
                        </pict-slider>

                        <label>Noise</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 40px; --slider-height: 40px">
                        </pict-slider>
                    </div>

                    <div style="display: flex; flex-direction: column">
                        <label>Gain</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawDial}
                            style="--slider-width: 70px; --slider-height: 70px">
                        </pict-slider>
                        <num-slider juceID="gain" suffix=" dB" mode="db" style="--numbox-align: center"></num-slider>
                    </div>


                </div>
            </div>

        `;
    }
}

customElements.define('gain-editor', GainEditor);
