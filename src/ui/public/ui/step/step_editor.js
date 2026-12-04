import { LitElement, html, css } from 'lit';
import '../components/slider.js'

class StepInstance extends LitElement {
    constructor() {
        super();
    }

    firstUpdated() {
    }


    render() {
        return html` 
        <div>
            <div>
                <label>Pitch</label>
                <pict-slider></pict-slider>
                <num-slider></num-slider>
            </div>

            <div>
                <label>Tone</label>
                <pict-slider></pict-slider>
                <num-slider></num-slider>
            </div>

            <div>
                <pict-slider></pict-slider>
                <num-slider></num-slider>
            </div>

            <div>
                <pict-slider></pict-slider>
                <num-slider></num-slider>
            </div>

            <div>
                <pict-slider></pict-slider>
                <num-slider></num-slider>
            </div>
        </div>
        `
    }
}

customElements.define("step-instance", StepInstance);

class StepEditor extends LitElement
{
    constructor(){
        super();
    }

    firstUpdated(){
    }


    render(){
        return html`
        <div>
            <step-instance></step-instance>
            <step-instance></step-instance>
            <step-instance></step-instance>
            <step-instance></step-instance>
            <step-instance></step-instance>
            <step-instance></step-instance>
        </div>
        `
    }
}

customElements.define("step-editor", StepEditor);