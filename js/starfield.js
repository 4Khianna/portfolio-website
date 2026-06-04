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

const stars = [];

for(let i = 0; i < 800; i++){

    const x =
    Math.random() * canvas.width;

    const y =
    Math.random() * canvas.height;

    stars.push({

        x,
        y,

        originalX:x,
        originalY:y,

        vx:0,
        vy:0,

        size: Math.random()*1.5 + 0.2,
        opacity: Math.random(),
        twinkleSpeed: 0.005 + Math.random() * 0.01

    });

}

function drawStars(){

    stars.forEach(star => {

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
        `rgba(255,255,255,${star.opacity})`;

        ctx.fill();

    });

}

function updateStars(){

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

            const radius = 120;

            if(distance < radius){

                const force =
                (radius-distance)
                /
                radius;

                star.vx +=
                (dx/distance)
                *
                force
                *
                1.5;

                star.vy +=
                (dy/distance)
                *
                force
                *
                1.5;

            }

        }

        star.vx +=
        (star.originalX-star.x)
        *
        0.005;

        star.vy +=
        (star.originalY-star.y)
        *
        0.005;

        star.opacity += star.twinkleSpeed;

        if(star.opacity > 1 || star.opacity < 0.2){
            star.twinkleSpeed *= -1;
        }

        star.x += star.vx;
        star.y += scrollY * 0.0002;
        star.y += star.vy;

        star.vx *= 0.95;
        star.vy *= 0.95;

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

    drawStars();

    requestAnimationFrame(
        animate
    );

}

animate();