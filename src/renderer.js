export class Renderer {
  constructor(canvas, ctx, treeGen) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.treeGen = treeGen;
    this.lastHousePulse = 0;
    this.housePulse = 0;
  }

  render(offsetX, offsetY, dt) {
    const w = this.canvas.width / (window.devicePixelRatio || 1);
    const h = this.canvas.height / (window.devicePixelRatio || 1);
    const ctx = this.ctx;

    // background / ground
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = 'rgba(230,240,230,0.6)';
    ctx.fillRect(0, h*0.6, w, h*0.4);

    // draw tiled trees procedurally (cheap infinite feeling)
    const tileSize = 400;
    const startX = Math.floor((offsetX - w) / tileSize) * tileSize;
    const startY = Math.floor((offsetY - h) / tileSize) * tileSize;

    for (let tx = startX; tx < offsetX + w + tileSize; tx += tileSize) {
      for (let ty = startY; ty < offsetY + h + tileSize; ty += tileSize) {
        this.drawTreeCluster(tx - offsetX, ty - offsetY, tileSize);
      }
    }

    // draw a central house that slightly pulses
    this.lastHousePulse += dt;
    this.housePulse = 1 + Math.sin(this.lastHousePulse * 2) * 0.03;

    const hx = w/2;
    const hy = h*0.55;
    this.drawHouse(hx, hy, 64 * this.housePulse);
  }

  drawTreeCluster(x, y, size) {
    // Each cluster contains several simple stylized trees
    const ctx = this.ctx;
    const cols = 3, rows = 2;
    const pad = 18;
    const cellW = (size - pad*2) / cols;
    const cellH = (size - pad*2) / rows;
    for (let r=0;r<rows;r++){
      for (let c=0;c<cols;c++){
        const cx = x + pad + cellW * c + cellW/2 + (Math.sin((x+c)*0.01+(r*0.7))*8);
        const cy = y + pad + cellH * r + cellH*0.8;
        const scale = 0.6 + ((c + r) % 3) * 0.2;
        this.drawSimpleTree(cx, cy, 40*scale);
      }
    }
  }

  drawSimpleTree(cx, cy, size) {
    const ctx = this.ctx;
    // trunk
    ctx.fillStyle = '#6b4a2a';
    ctx.beginPath();
    ctx.roundRect(cx-6, cy - size*0.25, 12, size*0.25, 4);
    ctx.fill();

    // canopy (three circles)
    const gradients = [
      {x: cx, y: cy - size*0.5, r: size*0.55},
      {x: cx - size*0.35, y: cy - size*0.15, r: size*0.45},
      {x: cx + size*0.35, y: cy - size*0.15, r: size*0.45}
    ];
    ctx.fillStyle = '#6b8e23';
    gradients.forEach(g => {
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.r, g.r*0.8, 0, 0, Math.PI*2);
      ctx.fill();
    });
  }

  drawHouse(x, y, s) {
    const ctx = this.ctx;
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.beginPath();
    ctx.ellipse(x, y + s*0.6, s*0.9, s*0.3, 0, 0, Math.PI*2);
    ctx.fill();

    // body
    ctx.fillStyle = '#c77b48';
    ctx.beginPath();
    ctx.roundRect(x - s*0.6, y - s*0.4, s*1.2, s*0.8, 8);
    ctx.fill();

    // roof
    ctx.fillStyle = '#8b3e2f';
    ctx.beginPath();
    ctx.moveTo(x - s*0.75, y - s*0.45);
    ctx.lineTo(x, y - s*0.9);
    ctx.lineTo(x + s*0.75, y - s*0.45);
    ctx.closePath();
    ctx.fill();

    // window
    ctx.fillStyle = '#ffeb99';
    ctx.beginPath();
    ctx.rect(x - s*0.12, y - s*0.05, s*0.24, s*0.24);
    ctx.fill();

    // ladder hint
    ctx.strokeStyle = '#5a3b2a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + s*0.6 - 6, y + s*0.2);
    ctx.lineTo(x + s*0.6 - 6, y + s*0.6);
    for(let i=0;i<4;i++){
      ctx.moveTo(x + s*0.6 - 6, y + s*0.2 + i* (s*0.1));
      ctx.lineTo(x + s*0.6 - 18, y + s*0.2 + i* (s*0.1));
    }
    ctx.stroke();
  }
}