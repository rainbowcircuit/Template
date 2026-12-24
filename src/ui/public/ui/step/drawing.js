import { color, withAlpha, brighten, hexToRgb } from '../shared/drawing.js';

const FILL = color.lightgrey;
const strokeColor = (hovered) => hovered ? brighten(color.pink) : color.pink;


const stepColors = [
    "#D19D95",
    "#C79482",
    "#C39477",
    "#BC9974",
    "#B29968",
    "#AA9D6D",
    "#A49D77",
    "#A1A080"
]

export function drawPitch(ctx, w, h, norm, hovered, drawingAux) {
    const [ index = 0 ] = drawingAux ?? [];
    const freq = 1 + norm * 2;
    const steps = 64;
    const amp = h * 0.125;

    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';

    const y = [];
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
        const xA = w * 0.05 + w * 0.9 * i / steps;
        y[i] = Math.sin(Math.PI * 2 * freq * i / steps);

        if (i === 0) ctx.moveTo(xA, h * 0.7 - y[i] * amp);
        else ctx.lineTo(xA, h * 0.7 - y[i] * amp);
    }
    for (let i = 0; i <= steps; i++) {
        const j = steps - i;
        const xB = w * 0.2 + w * 0.6 * j / steps;
        ctx.lineTo(xB, h * 0.1 + h * 0.025 - y[j] * h * 0.025);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(w / 2, 0, w / 2, h * 0.75);
    grad.addColorStop(1, stepColors[index]);
    grad.addColorStop(0, `rgba(255, 255, 255, 0)`);

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
        const j = steps - i;
        const xC = w * 0.95 - w * 0.9 * i / steps;

        if (i === 0) ctx.moveTo(xC, h * 0.8 - y[j] * amp);
        else ctx.lineTo(xC, h * 0.8 - y[j] * amp);
    }
    ctx.strokeStyle = stepColors[index]
    ctx.stroke();
}

export function drawTone(ctx, w, h, norm, hovered, drawingAux) {
    const [index = 0] = drawingAux ?? [];

    const cx = w / 2;
    const cy = h / 2;
    const rad = { x: w * 0.45, y: h * 0.2 };

    ctx.lineWidth = 1.5;

    // back of the cylinder base
    ctx.beginPath();
    ctx.ellipse(cx, cy + h * 0.3, rad.x, rad.y, 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = '#555555';
    ctx.stroke();

    // inner "liquid" level
    const height = h * 0.3 * norm;
    ctx.beginPath();
    ctx.ellipse(cx, cy + h * 0.15 - height, rad.x * 0.8, rad.y * 0.8, 0, 0, Math.PI * 2);
    ctx.ellipse(cx, cy + h * 0.15, rad.x * 0.8, rad.y * 0.8, 0, 0, Math.PI);
    ctx.lineTo(cx - rad.x * 0.8, cy + h * 0.15 - height);


    const grad = ctx.createLinearGradient(w / 2, h * 0.75, w / 2, h * 0.25 - h * 0.5 * norm);
    grad.addColorStop(0, `rgba(255, 255, 255, 0)`);
    grad.addColorStop(1, stepColors[index]);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx, cy + h * 0.15 - height, rad.x * 0.8, rad.y * 0.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(stepColors[index], 0.85);
    ctx.fill();


    // cylinder outline
    ctx.beginPath();
    ctx.ellipse(cx, cy - h * 0.25, rad.x, rad.y, 0, 0, Math.PI * 2);
    ctx.ellipse(cx, cy + h * 0.25, rad.x, rad.y, 0, 0, Math.PI);
    ctx.lineTo(cx - rad.x, cy - h * 0.25);
    ctx.strokeStyle = '#555555';
    ctx.stroke();
}

export function drawBend(ctx, w, h, norm, hovered, drawingAux) {
    const [index = 0] = drawingAux ?? [];

    const value = 0.15 + norm * 0.7;
    const leftW = w * 0.9 * value;
    const rightW = w * 0.9 - leftW;
    const leftRad = Math.max((1 - value) * 2 - 1, 0.001);
    const rightRad = Math.max(value * 2 - 1, 0.001);
    const cy = h / 2;
    const bendAmp = h * 0.5;

    // anchor dots
    ctx.fillStyle = FILL;
    for (const x of [w * 0.05, w * 0.05 + leftW, w * 0.95]) {
        ctx.beginPath();
        ctx.arc(x, cy, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    const gradCenterX = w * 0.05 + w * 0.9 * norm
    const grad = ctx.createRadialGradient(gradCenterX, 
                                        h / 2, 
                                        0, 
                                        gradCenterX, 
                                        h / 2, 
                                        w);
    grad.addColorStop(0, stepColors[index]);
    grad.addColorStop(1, `rgba(255, 255, 255, 0)`);


    ctx.lineWidth = 1.5;
    ctx.strokeStyle = grad

    ctx.beginPath();
    ctx.ellipse(w * 0.05 + leftW / 2, cy, leftW / 2, bendAmp * leftRad, 0, Math.PI, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(w * 0.05 + leftW + rightW / 2, cy, rightW / 2, bendAmp * rightRad, 0, 0, Math.PI);
    ctx.stroke();
}

export function drawRepeat(ctx, w, h, norm, hovered, drawingAux) {
    const [index = 0] = drawingAux ?? [];

    const margin = w * 0.05; 
    const gap = margin;

    const value = Math.round(norm * 4);
    const count = Math.max(value, 1);
    const boxWidth = (w - margin * 2 - gap * (count - 1)) / count;
    const radius = Math.min(h * 0.125, boxWidth / 2);

    
    ctx.beginPath();
    for (let i = 0; i < count; i++) {

        const x = margin + (boxWidth + gap) * i;
        ctx.roundRect(x, h * 0.05, boxWidth, h * 0.9, radius);
    }
    const grad = ctx.createLinearGradient(w * 0.05, h * 0.5, w * 0.95, h * 0.5);
    grad.addColorStop(0, `rgba(255, 255, 255, 0)`);
    grad.addColorStop(1, stepColors[index]);

    if (value !== 0) {
        ctx.fillStyle = grad
        ctx.fill();
    } else {
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = grad
        ctx.stroke();
    }

}
