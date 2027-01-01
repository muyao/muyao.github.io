const canvas = document.querySelector("#click-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.screen.availWidth;
canvas.height = window.screen.availHeight;

let clicks = [];
let keyup = true;

function addClick(ev) {
    clicks.push({
        x: ev.x,
        y: ev.y,
        age: 0,
    });
    document.getElementById("display").innerHTML = clicks.length;
    setTimeout(() => {
        clicks.shift();
        document.getElementById("display").innerHTML = clicks.length;
    }, 1000);
}

function displayClicks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff11";
    clicks.forEach((el) => {
        ctx.fillRect(
            el.x - el.age - 5,
            el.y - el.age - 5,
            10 + 2 * el.age,
            10 + 2 * el.age
        );
        el.age += 0.2;
    });
    requestAnimationFrame(displayClicks);
}

function handleClick(ev) {
    addClick(ev);
}

document.addEventListener("mousedown", (ev) => {
    handleClick(ev);
});

document.addEventListener("contextmenu", (ev) => {
    ev.preventDefault();
});

document.addEventListener("keydown", (ev) => {
    if (ev.key === " " && keyup) {
        keyup = false;
        addClick({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height
        });
    }
});

document.addEventListener("keyup", (ev) => {
    keyup = true;
})

window.addEventListener("resize", () => {
    canvas.width = window.screen.availWidth;
    canvas.height = window.screen.availHeight;
});

displayClicks();