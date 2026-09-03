const canvas =
document.getElementById("starfield");

const ctx =
canvas.getContext("2d");

function resize(){

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;
}

resize();

window.addEventListener(
    "resize",
    resize
);

const mouse = {

    x:null,
    y:null

};

const camera = {

    x: 0,
    y: 0

};

window.addEventListener(
    "mousemove",
    (e)=>{

        mouse.x = e.clientX;
        mouse.y = e.clientY;

    }
);

window.addEventListener(
    "mouseleave",
    ()=>{

        mouse.x = null;
        mouse.y = null;

    }
);

let scrollY = 0;

window.addEventListener("scroll", () => {
    scrollY = window.scrollY;
});

class Star{

    constructor(layer){

        this.layer = layer;

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.originalX = this.x;
        this.originalY = this.y;

        this.vx = 0;
        this.vy = 0;

        if(layer === 1){

            this.size = Math.random()*0.6 + 0.2;
            this.opacity = 0.25 + Math.random()*0.3;
            this.parallax = 0.02;
            this.repulsion = 0.25;

        }

        else if(layer === 2){

            this.size = Math.random()*1.2 + 0.4;
            this.opacity = 0.45 + Math.random()*0.3;
            this.parallax = 0.05;
            this.repulsion = 0.7;

        }

        else{

            this.size = Math.random()*2 + 0.8;
            this.opacity = 0.8 + Math.random()*0.2;
            this.parallax = 0.1;
            this.repulsion = 1.4;

        }

        this.baseOpacity = this.opacity;

        const colors = [

"#ffffff",

"#dbe9ff",

"#cfd8ff",

"#f4f7ff"

];

this.color =

colors[

Math.floor(

Math.random()
*

colors.length

)
];

        this.twinkleSpeed =
            0.003 +
            Math.random()*0.006;

    }

}

const stars = [];

const nebulas = [];

function createLayer(count, layer){

    for(let i=0;i<count;i++){

        stars.push(
            new Star(layer)
        );

    }

}

createLayer(350,1);

createLayer(220,2);

createLayer(120,3);

function createNebulas(){

    for(let i = 0; i < 4; i++){

        nebulas.push({

            x:
                Math.random() * canvas.width,

            y:
                Math.random() * canvas.height,

            radius:
                250 + Math.random() * 250,

            vx:
                (Math.random() - 0.5) * 0.05,

            vy:
                (Math.random() - 0.5) * 0.05,

            opacity:
                0.05 + Math.random() * 0.04,

            color:
                Math.random() > 0.5
                ? "110,140,190"
                : "140,120,180"

        });

    }

}

createNebulas();

function updateNebulas(){

    nebulas.forEach(nebula => {

        nebula.x += nebula.vx;

        nebula.y += nebula.vy;

        if(nebula.x < -nebula.radius){

            nebula.x =
                canvas.width + nebula.radius;

        }

        if(nebula.x >
            canvas.width + nebula.radius){

            nebula.x =
                -nebula.radius;

        }

        if(nebula.y < -nebula.radius){

            nebula.y =
                canvas.height + nebula.radius;

        }

        if(nebula.y >
            canvas.height + nebula.radius){

            nebula.y =
                -nebula.radius;

        }

    });

}

function drawNebulas(){

    ctx.save();

    ctx.globalCompositeOperation = "screen";

    nebulas.forEach(nebula => {

        const gradient =
            ctx.createRadialGradient(

                nebula.x,
                nebula.y,
                0,

                nebula.x,
                nebula.y,
                nebula.radius

            );

        gradient.addColorStop(
            0,
            `rgba(${nebula.color},${nebula.opacity})`
        );

        gradient.addColorStop(
            1,
            "rgba(0,0,0,0)"
        );

        ctx.fillStyle = gradient;

        ctx.beginPath();

        ctx.arc(
            nebula.x,
            nebula.y,
            nebula.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.restore();

}

function drawStars(){

    stars.forEach(star => {

        ctx.beginPath();

        const offsetX =
camera.x
*
star.parallax
*
0.4;

const drawX =
    star.x
    +
    offsetX;

const offsetY =
camera.y
*
star.parallax
*
0.4;

const drawY =
    star.y
    +
    offsetY
    -
    scrollY * star.parallax;

ctx.beginPath();

ctx.arc(
    drawX,
    drawY,
    star.size,
    0,
    Math.PI * 2
);

        ctx.shadowBlur =

star.layer * 4;

ctx.shadowColor =

"white";

ctx.globalAlpha = star.opacity;

ctx.fillStyle = star.color;

        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

    });

}

function drawConstellations(){

    const maxDistance = 120;
    const maxConnections = 3;

    for(let i = 0; i < stars.length; i++){

        let connections = 0;

        for(let j = i + 1; j < stars.length; j++){

            const starA = stars[i];
            const starB = stars[j];

            if(starA.layer !== starB.layer)
                continue;

            const drawXA =
            starA.x +
            camera.x * starA.parallax * 0.4;

            const drawYA =
            starA.y +
            camera.y * starA.parallax * 0.4 -
            scrollY * starA.parallax;

            const drawXB =
            starB.x +
            camera.x * starB.parallax * 0.4;

            const drawYB =
            starB.y +
            camera.y * starB.parallax * 0.4 -
            scrollY * starB.parallax;

            const dx = drawXB - drawXA;
            const dy = drawYB - drawYA;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if(distance < maxDistance && connections < maxConnections){

                connections++;

                const alpha =
                (1 - distance / maxDistance) * 0.2;

                const ax =
                starA.x +
                camera.x * starA.parallax * 0.4;

                const ay =
                starA.y +
                camera.y * starA.parallax * 0.4 -
                scrollY * starA.parallax;

                const bx =
                starB.x +
                camera.x * starB.parallax * 0.4;

                const by =
                starB.y +
                camera.y * starB.parallax * 0.4 -
                scrollY * starB.parallax;

                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(bx, by);
                ctx.strokeStyle =
                `rgba(255,255,255,${alpha})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();

            }

        }

    }

}

function updateStars(){

    const targetX =
mouse.x
?
(mouse.x - canvas.width / 2)
:
0;

const targetY =
mouse.y
?
(mouse.y - canvas.height / 2)
:
0;

camera.x +=
(targetX - camera.x) * 0.08;

camera.y +=
(targetY - camera.y) * 0.08;

    stars.forEach(star=>{

        if(mouse.x !== null){

            const dx =
            star.x - mouse.x;

            const dy =
            star.y - mouse.y;

            const distance =
            Math.sqrt(
                dx*dx +
                dy*dy
            );

            const radius =

80 + star.layer * 40;

            if(distance < radius){

                const force =

Math.pow(

(radius-distance)

/ radius,

2

);

                star.vx +=
(dx/distance)
*
force
*
star.repulsion;

                star.vy +=
(dy/distance)
*
force
*
star.repulsion;

            }

        }

        const spring = 0.02;

        star.vx +=
        (star.originalX - star.x)
        *
        spring;

        star.vy +=
        (star.originalY - star.y)
        *
        spring;

       star.opacity += star.twinkleSpeed;

if(

    star.opacity >

    star.baseOpacity + 0.15 ||

    star.opacity <

    star.baseOpacity - 0.15

){

    star.twinkleSpeed *= -1;

}

        star.x += star.vx;
       
        star.y += star.vy;

        const friction = 0.92;

        star.vx *= friction;
        star.vy *= friction;

    });

}

function animate(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    updateStars();

    drawConstellations();
    drawStars();

    requestAnimationFrame(
        animate
    );

}

animate();