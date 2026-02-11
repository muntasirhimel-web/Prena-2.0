const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const PARTICLE_COUNT = 2000;

let width, height;
let particles = [];
let isCelebrated = false;

window.onload = () => {
    resize();
    initParticles();
    animate();
};

window.addEventListener('resize', resize);

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

function moveNoButton() {
    noBtn.style.position = 'fixed';
    noBtn.style.left = Math.random() * 80 + '%';
    noBtn.style.top = Math.random() * 80 + '%';
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('click', moveNoButton);

window.acceptProposal = function () {
    if (isCelebrated) return;
    isCelebrated = true;

    document.getElementById("bgMusic").play();
    document.getElementById('mainUI').style.opacity = '0';

    const layer = document.getElementById('successScreen');
    layer.style.opacity = '1';

    particles.forEach(p => {
        p.vx = (Math.random() - 0.5) * 10;
        p.vy = (Math.random() - 0.5) * 10;
    });
};

class Particle {
    constructor() {
        this.x = width/2;
        this.y = height/2;
        this.vx = (Math.random()-0.5)*2;
        this.vy = (Math.random()-0.5)*2;
        this.size = Math.random()*3;
    }
    update(){
        this.x += this.vx;
        this.y += this.vy;
    }
    draw(){
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
        ctx.fillStyle="pink";
        ctx.fill();
    }
}

function initParticles(){
    for(let i=0;i<PARTICLE_COUNT;i++){
        particles.push(new Particle());
    }
}

function animate(){
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,width,height);
    particles.forEach(p=>{
        p.update();
        p.draw();
    });
}
