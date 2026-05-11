const addBtn = document.getElementById("addBtn");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");

const doneSound = document.getElementById("doneSound");

const darkBtn = document.getElementById("darkModeBtn");

const resultBox = document.getElementById("resultBox");

const timeInput = document.getElementById("timeInput");

const searchInput = document.getElementById("searchInput");

darkBtn.addEventListener("click", function () {

  document.body.classList.toggle("dark");

});

function getEvaluation() {

  const arr = [

    {
      score: "⭐ Excellent",
      tip: "Amazing focus!",
      advice: "Keep going 🚀"
    },

    {
      score: "👍 Good",
      tip: "Nice work!",
      advice: "Try reducing distractions 💬"
    },

    {
      score: "⏳ Improve",
      tip: "Break tasks into smaller parts",
      advice: "Stay consistent 🧠"
    }

  ];

  return arr[Math.floor(Math.random() * arr.length)];

}

function showResult(result) {

  resultBox.innerHTML =
    result.score + "<br>" +
    result.tip + "<br>" +
    result.advice;

  resultBox.style.display = "block";

  setTimeout(() => {

    resultBox.style.display = "none";

  }, 4000);

}

addBtn.addEventListener("click", function () {

  const taskText = taskInput.value;

  if(taskText === ""){

    alert("Please enter a task");

    return;

  }

  const li = document.createElement("li");

  li.innerHTML = `
  
    <div class="progress"></div>

    <span>${taskText}</span>

    <span class="timer">00:00</span>

    <div class="buttons">

      <button class="doneBtn">
        Done
      </button>

      <button class="editBtn">
        Edit
      </button>

      <button class="deleteBtn">
        Remove
      </button>

      <button class="startTimer">
        Start
      </button>

    </div>
  `;

  taskList.appendChild(li);

  taskInput.value = "";

  const doneBtn = li.querySelector(".doneBtn");

  const editBtn = li.querySelector(".editBtn");

  const deleteBtn = li.querySelector(".deleteBtn");

  const startTimerBtn = li.querySelector(".startTimer");

  const timerDisplay = li.querySelector(".timer");

  const progress = li.querySelector(".progress");

  const taskSpan = li.querySelector("span");

  let interval;

  doneBtn.addEventListener("click", function () {

    clearInterval(interval);

    progress.style.width = "0%";

    li.classList.toggle("completed");

    doneSound.currentTime = 0;

    doneSound.play();

    const result = getEvaluation();

    showResult(result);

  });

  editBtn.addEventListener("click", function () {

    let newTask = prompt("Edit your task");

    if(newTask !== null && newTask !== ""){

      taskSpan.textContent = newTask;

    }

  });

  deleteBtn.addEventListener("click", function () {

    clearInterval(interval);

    li.remove();

  });

  startTimerBtn.addEventListener("click", function () {

    clearInterval(interval);

    let timeValue = timeInput.value;

    if(!timeValue.includes(":")){

      alert("Write time like 20:44");

      return;

    }

    let parts = timeValue.split(":");

    let minutes = Number(parts[0]);

    let seconds = Number(parts[1]);

    let selectedTime =
    (minutes * 60) + seconds;

    if(selectedTime <= 0){

      alert("Enter valid time");

      return;

    }

    let totalTime = selectedTime;

    let time = selectedTime;

    interval = setInterval(() => {

      let m = Math.floor(time / 60);

      let s = time % 60;

      timerDisplay.textContent =
        m + ":" + (s < 10 ? "0" : "") + s;

      let progressWidth =
        ((totalTime - time) / totalTime) * 100;

      progress.style.width = progressWidth + "%";

      time--;

      if(time < 0){

        clearInterval(interval);

        const result = getEvaluation();

        showResult(result);

        doneSound.currentTime = 0;

        doneSound.play();

        li.classList.add("completed");

        progress.style.width = "100%";

      }

    }, 1000);

  });

});

searchInput.addEventListener("keyup", function () {

  let searchValue = searchInput.value.toLowerCase();

  let tasks = taskList.querySelectorAll("li");

  tasks.forEach(function(task){

    let text =
      task.querySelector("span").textContent.toLowerCase();

    if(text.includes(searchValue)){

      task.style.display = "flex";

    }else{

      task.style.display = "none";

    }

  });

});