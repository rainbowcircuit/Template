import { LitElement, html, css } from 'lit';
import '../components/slider.js';
import '../components/visualizer.js';
import '../preset/preset_editor.js';
import './visualizer.js'
import { getSliderState } from '../../juce.js';
import { drawAlgorithm, drawDial, drawSmallDial } from '../voice/drawing.js';
import { drawTension, drawInharmonicity, drawPosition } from './drawing.js';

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
            flex-direction: row;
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

            <div class="knob-row" style="height: 400px; width: 500px">
                <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px">
                    <div style="display: flex; flex-direction: column">
                        <label>Tension</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawTension}
                            style="--slider-width: 90px; --slider-height: 90px">
                        </pict-slider>
                        <num-slider juceID="gain" suffix=" dB" mode="db" style="--numbox-align: center"></num-slider>
                    </div>

                    <div style="display: flex; flex-direction: column">
                        <label>Inharmonicity</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawInharmonicity}
                            style="--slider-width: 90px; --slider-height: 90px">
                        </pict-slider>
                        <num-slider juceID="gain" suffix=" dB" mode="db" style="--numbox-align: center"></num-slider>
                    </div>

                    <div style="display: flex; flex-direction: column">
                        <label>Position</label>
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawPosition}
                            style="--slider-width: 90px; --slider-height: 90px">
                        </pict-slider>
                        <num-slider juceID="gain" suffix=" dB" mode="db" style="--numbox-align: center"></num-slider>
                    </div>
                </div>

                <div>
                    <voice-visualizer></voice-visualizer>
                </div>

                <div style="display: flex; flex-direction: column; justify-content: space-between">
                    <div style="display: flex; flex-direction: row">
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 65px; --slider-height: 65px">
                        </pict-slider>

                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 65px; --slider-height: 65px">
                        </pict-slider>
                    </div>


                    <div style="display: flex; flex-direction: row">
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawAlgorithm}
                            style="--slider-width: 135px; --slider-height: 135px">
                        </pict-slider>
                    </div>

                    <div style="display: flex; flex-direction: row">
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 65px; --slider-height: 65px">
                        </pict-slider>

                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 65px; --slider-height: 65px">
                        </pict-slider>
                        
                        <pict-slider
                            juceID="gain"
                            .drawing=${drawSmallDial}
                            style="--slider-width: 65px; --slider-height: 65px">
                        </pict-slider>

                    </div>

                </div>
            </div>

        `;
    }
}

customElements.define('gain-editor', GainEditor);
