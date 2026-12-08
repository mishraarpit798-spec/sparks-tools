
// NOTES MANAGER
function saveNotes() {
    let notes = document.getElementById("notes").value;

    localStorage.setItem("sparksNotes", notes);

    document.getElementById("noteMessage").innerText =
        "Notes saved successfully!";
}

document.getElementById("notes").value =
    localStorage.getItem("sparksNotes") || "";


// CALCULATOR
function calculate() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (a === "" || b === "") {
        alert("Enter both numbers!");
        return;
    }

    document.getElementById("result").innerText =
        "Result: " + (Number(a) + Number(b));
}


// TO-DO LIST

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let tasks = JSON.parse(
        localStorage.getItem("sparksTasks") || "[]"
    );

    tasks.push(task);

    localStorage.setItem(
        "sparksTasks",
        JSON.stringify(tasks)
    );

    input.value = "";
    displayTasks();
}

function displayTasks() {
    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let tasks = JSON.parse(
        localStorage.getItem("sparksTasks") || "[]"
    );

    tasks.forEach(function(task, index) {
        let li = document.createElement("li");
        li.textContent = task + " ";

        let remove = document.createElement("button");
        remove.textContent = "Delete";

        remove.onclick = function() {
            tasks.splice(index, 1);

            localStorage.setItem(
                "sparksTasks",
                JSON.stringify(tasks)
            );

            displayTasks();
        };

        li.appendChild(remove);
        taskList.appendChild(li);
    });

    document.getElementById("taskCount").innerText =
        tasks.length;
}

displayTasks();


// STUDY TIMER
let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("clock").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimer();
        } else {
            pauseTimer();
            alert("Study session completed!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateTimer();
}

updateTimer();

// DIGITAL CLOCK

function updateDigitalClock() {
    let now = new Date();

    document.getElementById("digitalClock").innerText =
        now.toLocaleTimeString();
}

updateDigitalClock();

setInterval(updateDigitalClock, 1000);


// TASK COUNTER

function updateTaskCount() {
    let tasks = document.getElementById("taskList").children.length;

    document.getElementById("taskCount").innerText = tasks;
}

updateTaskCount();

// AI STUDY ASSISTANT

function askAI() {

    let question = document
        .getElementById("aiQuestion")
        .value.trim();

    let response = document.getElementById("aiResponse");

    if (question === "") {
        response.innerText = "Please enter a question first.";
        return;
    }

    let text = question.toLowerCase();

    if (text.includes("photosynthesis")) {

        response.innerText =
            "Photosynthesis is the process by which green plants " +
            "use sunlight, water and carbon dioxide to make food. " +
            "Oxygen is released during this process.";

    }

    else if (text.includes("ai") ||
             text.includes("artificial intelligence")) {

        response.innerText =
            "Artificial Intelligence (AI) is a branch of computer " +
            "science that enables machines to perform tasks that " +
            "normally require human intelligence.";

    }

    else if (text.includes("computer")) {

        response.innerText =
            "A computer is an electronic device that accepts data, " +
            "processes it and produces useful information.";

    }

    else if (text.includes("study")) {

        response.innerText =
            "Study tip: Break your syllabus into small topics, " +
            "revise regularly and practise questions.";

    }

    else {

        response.innerText =
            "Thank you for your question! This is a basic demo " +
            "assistant. A real AI connection will be added in " +
            "the next development stage.";

    }

}
function clearNotes() {
    document.getElementById("notes").value = "";

    localStorage.removeItem("sparksNotes");

    document.getElementById("noteMessage").innerText =
        "Notes cleared successfully!";
}
function clearAllTasks() {
    localStorage.removeItem("sparksTasks");
    displayTasks();
}