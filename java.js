// Задача 1

// Задача таймера интервала: Создайте программу, которая выводит сообщения каждую секунду с помощью setInterval. После 5 сообщений остановите выполнение интервала с помощью clearInterval.

const textEl = document.querySelector(".texting")

let count = 0;

const timer = setInterval(() => {
  count++;
   textEl.textContent =  `Сообщение номер: ${count}`;

  if (count === 5) {
    clearInterval(timer);
    textEl.textContent = ("Таймер остановлен");
  }
}, 1000);



// Задача 2

// Задача анимации элементов: создайте несколько элементов на странице и реализуйте простую анимацию, изменяя их размер, положение или стили через определенные промежутки времени с помощью setInterval.



const ballDown = document.querySelector('.down');  
const ballRight = document.querySelector('.right'); 

let posDown = 0;
let posRight = 0;
let sizeStep = 0;

function randomColor() {
  return `rgb(${Math.random()*255} ${Math.random()*255} ${Math.random()*255})`;
}

const anim = setInterval(() => {

  posDown += 1;
  ballDown.style.top = posDown + "px";

  posRight += 1;
  ballRight.style.left = posRight + "px";


  sizeStep += 1;
  const newSize = 60 + Math.sin(sizeStep / 20) * 30;

  ballDown.style.width = newSize + "px";
  ballDown.style.height = newSize + "px";

  ballRight.style.width = newSize + "px";
  ballRight.style.height = newSize + "px";


  ballDown.style.background = randomColor();
  ballRight.style.background = randomColor();


  if (posDown > 400 && posRight > 400) {
    clearInterval(anim);
  }

}, 20);




// Задача 3

// Задача интерактивной игры: создайте простую интерактивную игру, в которой игроку придется нажимать на элементы на странице в течение определенного интервала времени с помощью setInterval. Реализуйте счетчик очков и отслеживайте количество щелчков игрока.


const target = document.getElementById("target");
const scoreEl = document.getElementById("score");

let scores = 0;


target.addEventListener("click", () => {
  scores+=1;
  scoreEl.textContent = scores;

});


const move = setInterval(() => {
    
  target.style.left = Math.random() * 400 + "px";
  target.style.top = Math.random() * 300 + "px";

}, 500);


setTimeout(() => {
  clearInterval(move);
  target.style.display = "none"; 
  alert(`Час вийшов! У вас : ${scores} очков`);
}, 8000);



// Задача 4

// Задача контроля времени: создание приложения, позволяющего пользователю установить определенное время (в секундах) с помощью ввода с клавиатуры. Затем используйте setTimeout или setInterval для вывода сообщения по истечении установленного времени.


const input = document.getElementById("time");
const startBtn = document.getElementById("start");
const message = document.getElementById("message");

startBtn.addEventListener("click", () => {
  let seconds = Number(input.value);

  if (!seconds || seconds <= 0) {
    message.textContent = "Введіть число і не менше 0";
    return;
  }

  message.textContent = `Залишилось: ${seconds} сек`;

  const timer = setInterval(() => {
    seconds--;

    if (seconds > 0) {
      message.textContent = `Залишилось: ${seconds} сек`;
    } else {
      clearInterval(timer);
      message.textContent = "Час вийшов";
    }

  }, 1000);
});
