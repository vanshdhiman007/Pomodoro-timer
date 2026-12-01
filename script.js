let time = document.querySelector(".timer p");
let startBtn = document.querySelector("#start");
let pauseBtn = document.querySelector("#pause");
let resetBtn = document.querySelector("#reset");
let taskInput = document.querySelector("#taskInput");
let sessionList = document.querySelector("#sessionList");
let totalMinutesEl = document.querySelector("#totalMinutes");

let sessions = JSON.parse(localStorage.getItem("focusSession")) || [];

let timeLeft = 25*60;
let timerId = null;

function updateDisplay(){
    let minutes = Math.floor(timeLeft/60);
    let seconds = timeLeft % 60;

    let formattedMin = String(minutes).padStart(2, "0");
    let formattedSec = String(seconds).padStart(2, "0");

    time.textContent = `${formattedMin}:${formattedSec}`;
}

function logSession(){
    let newSession = {
        id: Date.now(),
        duration: 25,
        task: taskInput.value.trim() || "Untitled Focus Session"
    }
    sessions.push(newSession);
    localStorage.setItem("focusSession", JSON.stringify(sessions))
    taskInput.value=""
    renderSessions()
};

function renderSessions(){
    sessionList.innerHTML= " ";
    let total=0;
    sessions.forEach(function(item){
        total+=item.duration;
        sessionList.innerHTML+=`
        <div class="card">
        <h3>${item.task} - ${item.duration}mins</h3>
        <button id="delete" onclick="deleteSession(${item.id})">Delete</button>
        </div>
        `;
    });
    totalMinutesEl.textContent=total;
}

function deleteSession(id){
    sessions = sessions.filter(function(item){
        return item.id!==id;
    })
    localStorage.setItem("focusSession", JSON.stringify(sessions));
    renderSessions();
}

startBtn.addEventListener("click", function(){
    if (timerId !== null) return;

    timerId = setInterval(
        function(){
            timeLeft--;
            updateDisplay();

            if (timeLeft === 0) {
                clearInterval(timerId);
                timerId=null;
                logSession()
                timeLeft=25;
                updateDisplay();
                alert("Time is over.");
            }
    } ,1000);
});

pauseBtn.addEventListener("click", function(){
    clearInterval(timerId);
    timerId=null;
});

resetBtn.addEventListener("click", function(){
    clearInterval(timerId);
    timerId=null;
    timeLeft=25*60;
    updateDisplay();
});

updateDisplay();
renderSessions();