export const drawCableInstance = (ctx, fromX, fromY, toX, toY) => {
    ctx.beginPath()
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.strokeStyle = 'black'
    ctx.stroke()
}

export const drawConnections = (ctx, connections = []) => {
    for (let i = 0; i < connections.length; i++) {
        const { fromNode, toNode } = connections[i];
        drawCableInstance(ctx, fromNode.x, fromNode.y, toNode.x, toNode.y);
    }
}

const drawNode = (ctx, x, y, w, h, label, isInput) => {
    ctx.beginPath()
    ctx.roundRect(x - w / 2, y - h / 2, w, h, 5);
    ctx.fillStyle = isInput ? 'grey' : 'white'
    ctx.fill()

    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.strokeStyle = 'black';
    ctx.stroke()

    ctx.fillStyle = 'black'
    ctx.textAlign = 'center'
    ctx.fillText(label, x, y - 20)
}

export const drawPanel = (ctx, w, h, tempCable, connections = [], nodes = []) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, '#3a3a3a');
    gradient.addColorStop(1, '#1a1a1a');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    const nodeWidth = h / 10;
    const nodeHeight = nodeWidth * 2;


    for(let node = 0; node < nodes.length; node++){
        const label = nodes[node].label;
        const isInput = nodes[node].isInput;
        const xPos = nodes[node].x;
        const yPos = nodes[node].y;

        drawNode(ctx, xPos, yPos, nodeWidth, nodeHeight, label, isInput);
    }

    drawConnections(ctx, connections);

    if (tempCable.fromNode) {
        drawCableInstance(ctx, tempCable.fromNode.x, tempCable.fromNode.y, tempCable.toX, tempCable.toY);
    }
}

