// Canvas animation component for interactive mouse/touch trails

interface Config {
  debug: boolean;
  friction: number;
  trails: number;
  size: number;
  dampening: number;
  tension: number;
}

interface Node {
  x: number;
  y: number;
  vy: number;
  vx: number;
}

interface Position {
  x: number;
  y: number;
}

interface OscillatorConfig {
  phase?: number;
  offset?: number;
  frequency?: number;
  amplitude?: number;
}

class Oscillator {
  phase: number;
  offset: number;
  frequency: number;
  amplitude: number;

  constructor(config: OscillatorConfig = {}) {
    this.phase = config.phase || 0;
    this.offset = config.offset || 0;
    this.frequency = config.frequency || 0.001;
    this.amplitude = config.amplitude || 1;
  }

  update(): number {
    this.phase += this.frequency;
    return this.offset + Math.sin(this.phase) * this.amplitude;
  }

  value(): number {
    return this.offset + Math.sin(this.phase) * this.amplitude;
  }
}

class Line {
  spring: number;
  friction: number;
  nodes: Node[];

  constructor(config: { spring: number }, pos: Position, E: Config) {
    this.spring = config.spring + 0.1 * Math.random() - 0.05;
    this.friction = E.friction + 0.01 * Math.random() - 0.005;
    this.nodes = [];

    for (let n = 0; n < E.size; n++) {
      const node: Node = {
        x: pos.x,
        y: pos.y,
        vx: 0,
        vy: 0,
      };
      this.nodes.push(node);
    }
  }

  update(pos: Position, E: Config): void {
    let spring = this.spring;
    let node = this.nodes[0];

    node.vx += (pos.x - node.x) * spring;
    node.vy += (pos.y - node.y) * spring;

    for (let i = 0; i < this.nodes.length; i++) {
      node = this.nodes[i];

      if (i > 0) {
        const prevNode = this.nodes[i - 1];
        node.vx += (prevNode.x - node.x) * spring;
        node.vy += (prevNode.y - node.y) * spring;
        node.vx += prevNode.vx * E.dampening;
        node.vy += prevNode.vy * E.dampening;
      }

      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;

      spring *= E.tension;
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const firstNode = this.nodes[0];
    let x = firstNode.x;
    let y = firstNode.y;

    ctx.beginPath();
    ctx.moveTo(x, y);

    for (let a = 1; a < this.nodes.length - 2; a++) {
      const node = this.nodes[a];
      const nextNode = this.nodes[a + 1];
      x = 0.5 * (node.x + nextNode.x);
      y = 0.5 * (node.y + nextNode.y);
      ctx.quadraticCurveTo(node.x, node.y, x, y);
    }

    const lastNode = this.nodes[this.nodes.length - 1];
    const secondLastNode = this.nodes[this.nodes.length - 2];
    ctx.quadraticCurveTo(secondLastNode.x, secondLastNode.y, lastNode.x, lastNode.y);
    ctx.stroke();
    ctx.closePath();
  }
}

interface CanvasContext extends CanvasRenderingContext2D {
  running?: boolean;
  frame?: number;
  canvas: HTMLCanvasElement;
}

let ctx: CanvasContext | null = null;
let f: Oscillator | null = null;
let pos: Position = { x: 0, y: 0 };
let lines: Line[] = [];
let activeCanvasId: string | null = null;

const E: Config = {
  debug: true,
  friction: 0.5,
  trails: 80,
  size: 50,
  dampening: 0.025,
  tension: 0.99,
};

function onMousemove(e: MouseEvent | TouchEvent): void {
  function handleMove(e: MouseEvent | TouchEvent): void {
    if ('touches' in e && e.touches) {
      pos.x = e.touches[0].pageX;
      pos.y = e.touches[0].pageY;
    } else if ('clientX' in e) {
      pos.x = e.clientX;
      pos.y = e.clientY;
    }
    e.preventDefault();
  }

  function handleTouchStart(e: TouchEvent): void {
    if (e.touches.length === 1) {
      pos.x = e.touches[0].pageX;
      pos.y = e.touches[0].pageY;
    }
  }

  function initLines(): void {
    lines = [];
    for (let i = 0; i < E.trails; i++) {
      lines.push(new Line({ spring: 0.45 + (i / E.trails) * 0.025 }, pos, E));
    }
  }

  document.removeEventListener('mousemove', onMousemove);
  document.removeEventListener('touchstart', onMousemove);
  document.addEventListener('mousemove', handleMove);
  document.addEventListener('touchmove', handleMove);
  document.addEventListener('touchstart', handleTouchStart);

  handleMove(e);
  initLines();
  render();
}

function render(): void {
  if (!ctx || !ctx.running || !f) return;

  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = `hsla(${Math.round(f.update())},100%,50%,0.025)`;
  ctx.lineWidth = 10;

  for (let t = 0; t < E.trails; t++) {
    const line = lines[t];
    line.update(pos, E);
    line.draw(ctx);
  }

  if (ctx.frame !== undefined) {
    ctx.frame++;
  }

  window.requestAnimationFrame(render);
}

function resizeCanvas(): void {
  if (!ctx) return;
  ctx.canvas.width = window.innerWidth - 20;
  ctx.canvas.height = window.innerHeight;
}

export const renderCanvas = function (canvasId = 'canvas'): void {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return;

  ctx = canvas.getContext('2d') as CanvasContext;
  if (!ctx) return;

  activeCanvasId = canvasId;
  ctx.running = true;
  ctx.frame = 1;

  f = new Oscillator({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });

  document.addEventListener('mousemove', onMousemove);
  document.addEventListener('touchstart', onMousemove);
  document.body.addEventListener('orientationchange', resizeCanvas);
  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('focus', () => {
    if (ctx && !ctx.running) {
      ctx.running = true;
      render();
    }
  });

  window.addEventListener('blur', () => {
    if (ctx) {
      ctx.running = false;
    }
  });

  resizeCanvas();
};

export const stopCanvas = function (): void {
  if (ctx) {
    ctx.running = false;
  }
  activeCanvasId = null;
};

