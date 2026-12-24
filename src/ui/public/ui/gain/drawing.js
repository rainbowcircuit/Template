import { color, withAlpha, brighten } from '../shared/drawing.js';


export function drawMode(ctx, w, h, norm, hovered = false) {

}

export function drawTension(ctx, w, h, norm, hovered = false){
    ctx.beginPath()
    ctx.moveTo(w * 0.05, h * 0.25)
    ctx.lineTo(w * 0.05, h * 0.75)
    ctx.strokeStyle = "white"
    ctx.lineWidth = 2.5
    ctx.lineCap = "round"
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(w * 0.15, h * 0.25)
    ctx.lineTo(w * 0.15, h * 0.75)
    ctx.lineTo(w * 0.25 + norm * w * 0.55, h * 0.75)
    ctx.fillStyle = "white"
    ctx.fill()
}

export function drawInharmonicity(ctx, w, h, norm, hovered = false) {
    const cx = w / 2
    ctx.clearRect(0, 0, w, h)

    for(let i = 0; i < 7; i++){
        const cy = h * 0.4 + h * 0.2 * i / 7; 
        ctx.beginPath()
        ctx.ellipse(cx, cy, w * 0.35, h * 0.15, 0, Math.PI * 0.6, Math.PI * 2.4, false);
        ctx.strokeStyle = "white";
        ctx.stroke()
    }


}

export function drawPosition(ctx, w, h, norm, hovered = false) {
    ctx.beginPath()
    ctx.moveTo(w * 0.05, h * 0.75)

    const windowSize = 36;
    const center = Math.min(Math.max(norm * 128, windowSize / 2), 128 - windowSize / 2);

    for(let i = 0; i < 128; i++){
        const x = w * 0.05 + w * 0.9 * i / 128;
        let y = h * 0.75

        if (i > center - windowSize / 2 && i < center + windowSize / 2){
            const j = i - center;
            let angle = Math.cos(Math.PI  * j / windowSize)
            angle *= angle;
            angle = Math.tanh(angle * 1.5)
            y = h * 0.75 - angle * h * 0.5
        }
        ctx.lineTo(x, y)

    }
    ctx.lineWidth = 1.5
    ctx.lineCap = "round"
    ctx.strokeStyle = "white";
    ctx.stroke()

}

