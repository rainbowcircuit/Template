import { LitElement, html, css } from 'lit';
import { drawPanel } from './drawing.js';

class PatchNode {
    constructor(index, id, label, isInput) {
        this.id = id;
        this.label = label;
        this.index = index;
        this.isInput = isInput;
    }

    setCenterCoords(x, y){
        this.x = x, this.y = y;
    }

    isOver(x, y){
        const thres = 10;
        const isOverX = x > this.x - thres && x < this.x + thres;
        const isOverY = y > this.y - thres && y < this.y + thres;
        return isOverY && isOverX;
    }
}

class Connection {
    constructor(fromNode, toNode) {
        this.fromNode = fromNode;
        this.toNode = toNode;
    }
}

class PatchBay extends LitElement
{
    constructor(){
        super();
        this.mouseDown = this.mouseDown.bind(this);
        this.mouseMove = this.mouseMove.bind(this);
        this.mouseUp = this.mouseUp.bind(this);
    }
    nodes = []
    connections = []
    mouse = {
        state: 'idle', selFromNode: null, selToNode: null
    }
    tempCable = { fromNode: null, toX: null, toY: null }


    firstUpdated(){
        // get canvas
        this.patchBayCanvas = this.shadowRoot.getElementById("patchBay");
        this.patchBayCanvas.addEventListener("mousedown", this.mouseDown);
        this.patchBayCanvas.addEventListener("mousemove", this.mouseMove);
        this.patchBayCanvas.addEventListener("mouseup", this.mouseUp);

        // get height
        const w = this.patchBayCanvas.width, h = this.patchBayCanvas.height
        this.ctx = this.patchBayCanvas.getContext('2d');

        // instantiate nodes, and pass values from array
        for (let node = 0; node < patchNodes.length; node++){
            const id = patchNodes[node].id;
            const label = patchNodes[node].label;
            const isInput = patchNodes[node].isInput;


            const n = new PatchNode(node, id, label, isInput);
            let xPos, yPos;
            if (node < 25){
                xPos = (w / 7) * ((node % 5) + 0.5);
                yPos = (h / 5) * (Math.floor(node / 5) + 0.5);
            } else {
                const i = node - 25;
                xPos = w * 0.75 + (w / 7) * ((i % 2) + 0.5);
                yPos = (h / 5) * (Math.floor(i / 2) + 0.5);
            }
            n.setCenterCoords(xPos, yPos)
            this.nodes.push(n);
        }

        this.redraw()
    }


    mouseDown(e){
        for(let node = 0; node < this.nodes.length; node++){
            const n = this.nodes[node];
            if (n.isOver(e.offsetX, e.offsetY)){
                this.mouse.state = "drag"
                this.mouse.selFromNode = n;
                this.tempCable.fromNode = n;
                break;
            }
        }
    }

    mouseMove(e){
        if (this.mouse.state === "drag"){
            this.tempCable.toX = e.offsetX;
            this.tempCable.toY = e.offsetY;
            this.redraw()
        }
    }

    mouseUp(e){

        for (let node = 0; node < this.nodes.length; node++) {
            const n = this.nodes[node];
            if (n.isOver(e.offsetX, e.offsetY)) {
                const fromNode = this.mouse.selFromNode;
                const toNode = n;
                this.connections.push(new Connection(fromNode, toNode))
                break;
            }
        }

        this.tempCable.fromNode = null;
        this.tempCable.toX = null;
        this.tempCable.toY = null;
        this.mouse.selFromNode = null;

        this.redraw();
        this.mouse.state = "idle"
    }

    redraw(){
        drawPanel(this.ctx, 
            this.patchBayCanvas.width, 
            this.patchBayCanvas.height, 
            this.tempCable,
            this.connections, 
            this.nodes);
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