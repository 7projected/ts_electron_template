const canvas = document.getElementById('screen') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

ctx.fillStyle = '#00ffcc';
ctx.fillRect(50, 50, 100, 100);
