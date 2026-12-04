export function drawMode(ctx, w, h, norm, hovered, drawingAux){

}
/*
export function drawTension(ctx, w, h, norm, hovered, drawingAux){

    const drawBentPanel = (index) => {
        const cy = h / 2 + (index - 3) * h * 0.0625;
        const bendDirection = cy >= h / 2 ? -1 : 1;
        ctx.beginPath()
        for(let i = 0; i <= 48; i++){
            const xPos = w * 0.05 + (w * 0.9 / 48) * i
            const yPos = cy + Math.sin((Math.PI / 48) * i) * h * 0.01 * norm * bendDirection;

            if (i === 0) ctx.moveTo(xPos, yPos)
            else ctx.lineTo(xPos, yPos)
        }

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.125 * index})`
        ctx.stroke()

    }

    for(let i = 0; i < 6; i++){
        drawBentPanel(i)
    }
}

export function drawInharmonicity(ctx, w, h, norm, hovered, drawingAux){

    for(let arc = 0; arc < 3; arc++) {
        const radius = h * 0.3 + h * 0.025 * arc;
        const phase = (Math.PI * 2 / 6) * arc;

        ctx.beginPath();
        for(let i = 0; i <= 64; i++){
            const devAngle = phase + (Math.PI * 14 / 64) * i
            const dev =  1 + Math.cos(devAngle) * norm * 0.0625;

            const baseAngle = Math.PI * 1.5 + ((Math.PI * 2 / 64) * i);
            const xPos = w / 2 + Math.cos(baseAngle) * radius * dev;
            const yPos = h / 2 + Math.sin(baseAngle) * radius * dev;

            if (i === 0) { ctx.moveTo(xPos, yPos) }
            else { ctx.lineTo(xPos, yPos) }

        }
        ctx.strokeStyle = 'white';
        ctx.stroke();
    }
}

export function drawPosition(ctx, w, h, norm, hovered, drawingAux){

    const radius = h * 0.25; 
    for(let arc = 0; arc < 2; arc++){
        const phase = (Math.PI) * arc

        for (let i = 0; i < 128; i++) { 
            const angle = phase + (Math.PI * 7 / 128) * i
            const xPos = w * 0.05 + (w * 0.9 / 128) * i;
            const yPos = h / 2 + Math.sin(angle) * radius;

            ctx.beginPath();
            ctx.arc(xPos, yPos, 1, 0, Math.PI * 2, true);
            const opacity = Math.cos(angle) * 0.5 + 0.5;
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
            ctx.fill();
        }
    }
}
*/

export function drawAlgorithm(ctx, w, h, norm, hovered, drawingAux){
 //   const [isHover1, isHover2, isHover3, isHoverN] = drawingAux;

    const algorithmIndex = Math.floor(norm * algorithms.length);

    const margin = w * 0.05;
    const cols = 3;
    const rows = 4;
    const availH = h - margin * 2;

    const blockSize = (availH * 0.8) / rows;
    const rowSpacing = availH / rows;
    const colSpacing = w / 4;
    const cornerRadius = Math.min(colSpacing, rowSpacing) * 0.25;

    const drawBlock = (cx, cy, label = null) => {
        ctx.beginPath()
        ctx.roundRect(cx - blockSize / 2, cy - blockSize / 2, blockSize, blockSize, 3)
        ctx.strokeStyle = label ? 'white' : 'grey'
        ctx.fillStyle = 'white'
        label ? ctx.fill() : ctx.stroke()

        if (label){
            ctx.fillStyle = 'black';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, cx, cy);
        }
    }

    const drawCable = (cx, cy, direction = null) => {
        if (direction){
            ctx.beginPath()
            ctx.strokeStyle = 'white'
            ctx.moveTo(cx, cy);
            switch (direction) {
                case "down":
                    ctx.lineTo(cx, cy + rowSpacing);
                    break;

                case "down-left":
                    ctx.arcTo(cx, cy + rowSpacing, cx - colSpacing, cy + rowSpacing, cornerRadius);
                    ctx.lineTo(cx - colSpacing, cy + rowSpacing);
                    break;
                case "down-right":
                    ctx.arcTo(cx, cy + rowSpacing, cx + colSpacing, cy + rowSpacing, cornerRadius);
                    ctx.lineTo(cx + colSpacing, cy + rowSpacing);
                    break;
                case "right-down":
                    ctx.arcTo(cx + colSpacing, cy, cx + colSpacing, cy + rowSpacing, cornerRadius);
                    ctx.lineTo(cx + colSpacing, cy + rowSpacing);
                    break;

            }
            ctx.stroke()
        }
    }

    const alg = algorithms[algorithmIndex];
    const op3 = alg[0], op2 = alg[1], op1 = alg[2], nos = alg[3];
    const labelByPos = {
        [op3.pos]: op3.lbl,
        [op2.pos]: op2.lbl,
        [op1.pos]: op1.lbl,
        [nos.pos]: nos.lbl,
    };

    const cableByPos = {
        [op3.pos]: op3.cbl,
        [op2.pos]: op2.cbl,
        [op1.pos]: op1.cbl,
        [nos.pos]: nos.cbl,
    }

    for(let block = 0; block < 12; block++){
        const col = block % cols;
        const row = Math.floor(block / cols);
        const xPos = (w / 2) + (col - 1) * colSpacing;
        const yPos = margin + availH * (row + 0.5) / rows;

        drawCable(xPos, yPos, cableByPos[block] ?? null);
        drawBlock(xPos, yPos, labelByPos[block] ?? null);
    }
}

const algorithms = [
    [{ lbl: "3", pos: 4, cbl: "down" }, { lbl: "2", pos: 7, cbl: "down" },
        { lbl: "1", pos: 10, cbl: "down" }, { lbl: "N", pos: 11, cbl: "down" }],

    [{ lbl: "3", pos: 6, cbl: "right-down" }, { lbl: "1", pos: 9, cbl: "down" },
        { lbl: "2", pos: 10, cbl: "down" }, { lbl: "N", pos: 11, cbl: "down" }],

    [{ lbl: "3", pos: 7, cbl: "down" }, { lbl: "2", pos: 8, cbl: "down-left" },
        { lbl: "N", pos: 9, cbl: "down" }, { lbl: "1", pos: 10, cbl: "down" }],

    [{ lbl: "3", pos: 4, cbl: "down" }, { lbl: "N", pos: 6, cbl: "down-right" },
        { lbl: "2", pos: 7, cbl: "down" }, { lbl: "1", pos: 10, cbl: "down" }],

    [{ lbl: "N", pos: 6, cbl: "down-right" }, { lbl: "3", pos: 7, cbl: "right-down" },
        { lbl: "1", pos: 10, cbl: "down" }, { lbl: "2", pos: 11, cbl: "down" }],

    [{ lbl: "N", pos: 6, cbl: "down-right" }, { lbl: "3", pos: 7, cbl: "down" },
        { lbl: "2", pos: 8, cbl: "down-left" }, { lbl: "1", pos: 10, cbl: "down" }],

    [{ lbl: "N", pos: 3, cbl: "down-right" }, { lbl: "3", pos: 5, cbl: "down-left" },
        { lbl: "2", pos: 7, cbl: "down" }, { lbl: "1", pos: 10, cbl: "down" }],

    [{ lbl: "N", pos: 4, cbl: "down" }, { lbl: "3", pos: 7, cbl: "down" },
        { lbl: "1", pos: 10, cbl: "down" }, { lbl: "2", pos: 11, cbl: "down" }],

    [{ lbl: "N", pos: 4, cbl: "down" }, { lbl: "3", pos: 7, cbl: "down" },
        { lbl: "2", pos: 8, cbl: "down-left" }, { lbl: "1", pos: 10, cbl: "down" }],

    [{ lbl: "N", pos: 1, cbl: "down" }, { lbl: "3", pos: 4, cbl: "down" },
        { lbl: "2", pos: 7, cbl: "down" }, { lbl: "1", pos: 10, cbl: "down" }],
]


export function drawTransientDesigner(attack, sustain){

}

export function drawResonator(freq, amount) {



}

export function drawRoomReverb() {

}

export function drawDial(ctx, w, h, norm, hovered, drawingAux){
    const cx = w / 2, cy = h / 2;
    const startAngle = Math.PI * 0.75;
    const angle = startAngle + Math.PI * 1.5 * norm;
    const radius = w * 0.45;

    // range
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, startAngle + Math.PI * 1.5, false);
    ctx.strokeStyle = 'white'
    ctx.stroke();

    // body
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.875, 0, Math.PI * 2, true);
    ctx.fillStyle = 'white'
    ctx.fill();

    // dot
    ctx.beginPath();
    const xPos = cx + Math.cos(angle) * radius * 0.7;
    const yPos = cy + Math.sin(angle) * radius * 0.7;

    ctx.arc(xPos, yPos, 2, 0, Math.PI * 2, true);
    ctx.fillStyle = 'black'
    ctx.fill();
}

export function drawSmallDial(ctx, w, h, norm, hovered, drawingAux) {
    const cx = w / 2, cy = h / 2;
    const startAngle = Math.PI * 0.75;
    const angle = startAngle + Math.PI * 1.5 * norm;
    const radius = w * 0.425;

    // range
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2, false);
    ctx.strokeStyle = 'grey'
    ctx.stroke();

    // body
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.8, 0, Math.PI * 2, true);
    ctx.fillStyle = 'white'
    ctx.fill();

    // dot
    ctx.beginPath();
    const xPos = cx + Math.cos(angle) * radius * 0.6;
    const yPos = cy + Math.sin(angle) * radius * 0.6;

    ctx.arc(xPos, yPos, 1.5, 0, Math.PI * 2, true);
    ctx.fillStyle = 'black'
    ctx.fill();
}

function drawNoise(){

}