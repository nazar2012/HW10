const counterEl = document.querySelector(".counter");

let count = 0;

const id = setInterval(() => {
    count += 1;
    counterEl.textContent = `Повідомлення: ${count}`;

    if (count === 5) {
        clearInterval(id);
    }
}, 1000);




const box = document.querySelector(".box");

let position = 0;
let scale = 1;

const ides = setInterval(() => {
    position += 5;
    scale += 0.02;

    box.style.transform = `translateX(${position}px) scale(${scale})`;

    if (position >= 200) {
        clearInterval(ides);
    }
}, 100);




const btn = document.querySelector(".btn");
const scoreEl = document.querySelector(".score");
const end = document.querySelector(".end");

let score = 0;
let time = 7;

btn.addEventListener("click", () => {
    score += 1;
    scoreEl.textContent = score;
});

const timer = setInterval(() => {
    time -= 1;

    if (time === 0) {
        clearInterval(timer);
        btn.disabled = true;
        end.textContent = `кінець гри! ваш результат ${score}`;
    }
}, 1000);



const form = document.querySelector(".form");
const text = document.querySelector(".text");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = Number(event.target.elements.time.value.trim());

    text.textContent = `очікуємо ${value} секунд`;

    setTimeout(() => {
        text.textContent = "час вийшов";
    }, value * 1000);
});