import { LitElement, html, css } from 'lit';
import { drawPatchBay } from './drawing.js';

const DESIGN_WIDTH = 350;
const DESIGN_HEIGHT = 300;

class PatchNode {
    constructor(index, id, label, isInput) {
        this.id = id;
        this.label = label;
        this.index = index;
        this.isInput = isInput;
        this.hover = false;
    }

    setCenterCoords(x, y){
        this.x = x, this.y = y;
    }

    isOver(x, y, s = 1){
        const thres = 10 * s;
        const isOverX = x >= this.x - thres && x < this.x + thres;
        const isOverY = y >= this.y - thres && y < this.y + thres;
        return isOverY && isOverX;
    }
}

class Connection {
    constructor(fromNode, toNode, s = 1) {
        this.fromNode = fromNode;
        this.toNode = toNode;
        this.s = s;

        this.bottomX = fromNode.x + (toNode.x - fromNode.x) / 2;
        this.bottomY = fromNode.y + (toNode.y - fromNode.y) / 2;
    }

    update(){
        const centerX = this.fromNode.x + (this.toNode.x - this.fromNode.x) / 2;
        const centerY = this.fromNode.y + (this.toNode.y - this.fromNode.y) / 2;
        this.bottomX += (centerX - this.bottomX) * 0.1;
        this.bottomY += (centerY + 60 * this.s - this.bottomY) * 0.1;
    }
}

class PatchBay extends LitElement
{
    constructor(){
        super();
        this.mouseDown = this.mouseDown.bind(this);
        this.mouseMove = this.mouseMove.bind(this);
        this.mouseUp = this.mouseUp.bind(this);
        this.mouseLeave = this.mouseLeave.bind(this);
        this.tick = this.tick.bind(this);
    }
    nodes = []
    connections = []
    mouse = {
        x: 0, y: 0, state: 'idle', selFromNode: null, selToNode: null
    }
    tempCable = { fromNode: null, toX: null, toY: null }


    firstUpdated(){
        // get canvas
        this.patchBayCanvas = this.shadowRoot.getElementById("patchBay");
        this.patchBayCanvas.addEventListener("mousedown", this.mouseDown);
        this.patchBayCanvas.addEventListener("mousemove", this.mouseMove);
        this.patchBayCanvas.addEventListener("mouseup", this.mouseUp);
        this.patchBayCanvas.addEventListener("mouseleave", this.mouseLeave);


        const w = this.patchBayCanvas.width, h = this.patchBayCanvas.height
        this.w = w, this.h = h;
        const dpr = Math.max(window.devicePixelRatio || 1, 2);
        this.patchBayCanvas.style.width = `${w}px`;
        this.patchBayCanvas.style.height = `${h}px`;
        this.patchBayCanvas.width = Math.round(w * dpr);
        this.patchBayCanvas.height = Math.round(h * dpr);
        this.ctx = this.patchBayCanvas.getContext('2d');
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.s = Math.min(w / DESIGN_WIDTH, h / DESIGN_HEIGHT);
        const s = this.s;

        // grid layout from the Max version
        const xIncr = (w - 68 * s) / 6.5;
        const yIncr = (h - 75 * s) / 4;
        const xMargin = 34 * s;
        const yMargin = 42.5 * s;

        // instantiate nodes, and pass values from array
        for (let node = 0; node < patchNodes.length; node++){
            const id = patchNodes[node].id;
            const label = patchNodes[node].label;
            const isInput = patchNodes[node].isInput;


            const n = new PatchNode(node, id, label, isInput);
            let xPos, yPos;
            if (node < 25){
                xPos = xMargin + (node % 5) * xIncr;
                yPos = yMargin + Math.floor(node / 5) * yIncr;
            } else {
                const i = node - 25;
                const xOffset = xIncr * 5.5;
                xPos = xMargin + xOffset + (i % 2) * xIncr;
                yPos = yMargin + Math.floor(i / 2) * yIncr;
            }
            n.setCenterCoords(xPos, yPos)
            this.nodes.push(n);
        }

        this.frame = requestAnimationFrame(this.tick);
    }

    disconnectedCallback(){
        super.disconnectedCallback();
        cancelAnimationFrame(this.frame);
    }

    // animation loop: lets cables settle into their sag, like the Max metro -> update()
    tick(){
        for (const c of this.connections) {
            c.update();
        }
        this.draw();
        this.frame = requestAnimationFrame(this.tick);
    }

    isInputInUse(node){
        return this.connections.some(c => c.toNode === node);
    }

    mouseDown(e){
        for(let node = 0; node < this.nodes.length; node++){
            const n = this.nodes[node];
            // cables can only start from outputs
            if (n.isOver(e.offsetX, e.offsetY, this.s) && !n.isInput){
                this.mouse.state = "drag"
                this.mouse.selFromNode = n;
                this.tempCable.fromNode = n;
                this.tempCable.toX = e.offsetX;
                this.tempCable.toY = e.offsetY;

                // re-patching an output pulls out its existing cable
                this.connections = this.connections.filter(c => c.fromNode !== n);
                break;
            }
        }
    }

    mouseMove(e){
        for (const n of this.nodes) {
            n.hover = n.isOver(e.offsetX, e.offsetY, this.s);
        }

        if (this.mouse.state === "drag"){
            this.tempCable.toX = e.offsetX;
            this.tempCable.toY = e.offsetY;
        }

        this.mouse.x = e.offsetX, this.mouse.y = e.offsetY;
    }

    mouseUp(e){
        if (this.mouse.state !== "drag") return;

        for (let node = 0; node < this.nodes.length; node++) {
            const n = this.nodes[node];

            // cables can only end on a free input
            if (n.isOver(e.offsetX, e.offsetY, this.s) && n.isInput && !this.isInputInUse(n)) {
                const fromNode = this.mouse.selFromNode;
                const toNode = n;
                this.connections.push(new Connection(fromNode, toNode, this.s))
                break;
            }
        }

        this.resetTempCable();
        this.outputConnections();
    }

    mouseLeave(){
        for (const n of this.nodes) {
            n.hover = false;
        }

        if (this.mouse.state === "drag") {
            this.resetTempCable();
            this.outputConnections();
        }
    }

    resetTempCable(){
        this.tempCable.fromNode = null;
        this.tempCable.toX = null;
        this.tempCable.toY = null;
        this.mouse.selFromNode = null;
        this.mouse.state = "idle"
    }

    reset(){
        this.connections = [];
        this.outputConnections();
    }

    outputConnections(){
        const list = this.connections.map(c => ({
            fromIndex: c.fromNode.index,
            toIndex: c.toNode.index
        }));

        this.dispatchEvent(new CustomEvent("connections-changed", {
            detail: list, bubbles: true, composed: true
        }));
    }

    draw(){
        drawPatchBay(this.ctx,
            this.w,
            this.h,
            this.s,
            this.tempCable,
            this.connections,
            this.nodes,
            this.mouse);
    }

    render(){
        return html`
        <div>
            <canvas id="patchBay" width="500" height="400"></canvas>
        </div>
        `
    }
}

customElements.define("patch-bay", PatchBay);

const patchNodes = [
    // main
    { id: "pitchOut", label: "Pch", isInput: false},
    { id: "toneOut", label: "Ton", isInput: false },
    { id: "bendOut", label: "Bnd", isInput: false },
    { id: "rptOut", label: "Rpt", isInput: false },
    { id: "probOut", label: "Prb", isInput: false },

    { id: "pitchIn", label: "Pch", isInput: true },
    { id: "toneIn", label: "Ton", isInput: true },
    { id: "bendIn", label: "Bnd", isInput: true },
    { id: "rptIn", label: "Rpt", isInput: true },
    { id: "probIn", label: "Prb", isInput: true },

    { id: "modeIn", label: "Mde", isInput: true },
    { id: "tensionIn", label: "Tsn", isInput: true },
    { id: "inharmIn", label: "Inh", isInput: true },
    { id: "posIn", label: "Pos", isInput: true },
    { id: "algoIn", label: "Alg", isInput: true },

    { id: "op1Out", label: "Op1", isInput: false },
    { id: "op2Out", label: "Op2", isInput: false },
    { id: "op3Out", label: "Op3", isInput: false },
    { id: "noiseOut", label: "Nse", isInput: false },
    { id: "vcaOut", label: "Vca", isInput: false },

    { id: "op1In", label: "Op1", isInput: true },
    { id: "op2In", label: "Op2", isInput: true },
    { id: "op3In", label: "Op3", isInput: true },
    { id: "noiseLvlIn", label: "N.Lv", isInput: true },
    { id: "noiseFreqIn", label: "N.Fq", isInput: true },

    // secondary
    { id: "modWheelOut", label: "Mod", isInput: false },
    { id: "pitchBendOut", label: "P.Bd", isInput: false },

    { id: "randAOut", label: "Ran", isInput: true },
    { id: "randBOut", label: "Ran", isInput: false },

    { id: "slewAIn", label: "Slw", isInput: true },
    { id: "slewAOut", label: "Slw", isInput: false },

    { id: "sahIn", label: "S&H", isInput: true },
    { id: "sahOut", label: "S&H", isInput: false },

    { id: "sahIn", label: "S&H", isInput: true },
    { id: "sahOut", label: "S&H", isInput: false }

];