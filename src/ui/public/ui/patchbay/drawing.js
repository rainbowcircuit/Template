const lerp = (a, b, t) => a * (1 - t) + b * t;


export const drawCableInstance = (ctx, fromX, fromY, toX, toY, s, offsetX = 0, offsetY = 0, endRadius = 3) => {
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 4 * s;
    ctx.lineCap = 'round';

    const drawCableEnd = (ctx, x, y, r) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    // cable start
    drawCableEnd(ctx, fromX, fromY, 4 * s);

    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    for (let i = 0; i <= 128; i++) {
        const norm = i / 128;
        const bend = 5 * norm * (1 - norm);

        const x = lerp(fromX, toX, norm) + offsetX * bend;
        const y = lerp(fromY, toY, norm) + offsetY * bend;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // cable end
    drawCableEnd(ctx, toX, toY, endRadius * s);
}

export const drawConnections = (ctx, connections = [], s) => {
    for (let i = 0; i < connections.length; i++) {
        const c = connections[i];
        const { fromNode, toNode } = c;
        const centerX = fromNode.x + (toNode.x - fromNode.x) / 2;
        const centerY = fromNode.y + (toNode.y - fromNode.y) / 2;
        const offsetX = c.bottomX - centerX, offsetY = c.bottomY - centerY;

        drawCableInstance(ctx, fromNode.x, fromNode.y, toNode.x, toNode.y, s, offsetX, offsetY);
    }
}

const drawNode = (ctx, bgGrad, node, panelWidth, s) => {
    const { x, y, label, isInput, hover } = node;
    const panelHeight = panelWidth * 1.5;

    // panel
    ctx.beginPath();
    ctx.roundRect(
        x - panelWidth / 2,
        y - panelHeight / 2 - panelHeight * 0.15,
        panelWidth,
        panelHeight,
        5 * s
    );
    ctx.fillStyle = isInput ? 'rgb(38, 38, 38)' : bgGrad;
    ctx.fill();

    // jack
    ctx.beginPath();
    ctx.arc(x, y, 7 * s, 0, Math.PI * 2);
    ctx.fillStyle = hover ? 'white' : 'rgb(13, 13, 13)';
    ctx.fill();

    // label
    ctx.font = `${9.5 * s}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = isInput ? 'white' : 'rgb(26, 26, 26)';
    ctx.fillText(String(label), x, y - 11 * s);
}

export const drawPatchBay = (ctx, w, h, s, tempCable, connections = [], nodes = [], mouse = {}) => {
    ctx.clearRect(0, 0, w, h);

    // divider line
    ctx.beginPath();
    ctx.strokeStyle = 'rgb(38, 38, 38)';
    ctx.lineWidth = 1;
    ctx.moveTo(w * 0.685, h * 0.075);
    ctx.lineTo(w * 0.685, h * 0.925);
    ctx.stroke();

    const panelWidth = w * 0.0725;

    const mouseX = mouse.x, mouseY = mouse.y
    const bgGrad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, w / 2);
    bgGrad.addColorStop(0, "lightgrey")
    bgGrad.addColorStop(1, "grey")

    for (let node = 0; node < nodes.length; node++) {
        drawNode(ctx, bgGrad, nodes[node], panelWidth, s);
    }

    drawConnections(ctx, connections, s);

    if (tempCable.fromNode) {
        drawCableInstance(ctx, tempCable.fromNode.x, tempCable.fromNode.y, tempCable.toX, tempCable.toY, s, 0, 0, 4);
    }
}
