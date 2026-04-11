const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskPriority = document.getElementById('task-priority');
const taskList = document.getElementById('task-list');

const aiTopic = document.getElementById('ai-topic');
const aiGenerate = document.getElementById('ai-generate');
const aiOutput = document.getElementById('ai-output');

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-timer');
const pauseBtn = document.getElementById('pause-timer');
const resetBtn = document.getElementById('reset-timer');

let timerSeconds = 25 * 60;
let timerId = null;

const plannerKey = 'studywave_tasks';
const routineKey = 'studywave_routine';

function renderTasks(tasks) {
  taskList.innerHTML = '';
  for (const task of tasks) {
    const li = document.createElement('li');
    const title = document.createElement('span');
    title.textContent = task.title;

    const badge = document.createElement('span');
    badge.className = `priority ${task.priority}`;
    badge.textContent = task.priority;

    li.append(title, badge);
    taskList.appendChild(li);
  }
}

function loadTasks() {
  return JSON.parse(localStorage.getItem(plannerKey) || '[]');
}

function saveTasks(tasks) {
  localStorage.setItem(plannerKey, JSON.stringify(tasks));
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  const tasks = loadTasks();
  tasks.push({ title, priority: taskPriority.value });
  saveTasks(tasks);
  renderTasks(tasks);
  taskInput.value = '';
});

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function renderTimer() {
  timerDisplay.textContent = formatTime(timerSeconds);
}

startBtn.addEventListener('click', () => {
  if (timerId) return;
  timerId = setInterval(() => {
    timerSeconds -= 1;
    if (timerSeconds <= 0) {
      clearInterval(timerId);
      timerId = null;
      timerSeconds = 0;
      alert('Focus session complete. Take a short break!');
    }
    renderTimer();
  }, 1000);
});

pauseBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  timerSeconds = 25 * 60;
  renderTimer();
});

aiGenerate.addEventListener('click', () => {
  const topic = aiTopic.value.trim();
  if (!topic) {
    aiOutput.textContent = 'Please enter a topic first.';
    return;
  }

  aiOutput.textContent = [
    `📘 Quick Explain: ${topic} is best understood by breaking it into 3 parts: definition, process, and real-life example.`,
    `📝 Study Plan:\n1) Read notes for 20 min\n2) Active recall for 10 min\n3) Solve 5 practice questions`,
    `❓Self-Test: Can you explain ${topic} in under 60 seconds without looking at notes?`,
  ].join('\n\n');
});

function loadRoutine() {
  return JSON.parse(localStorage.getItem(routineKey) || '{}');
}

function saveRoutine(state) {
  localStorage.setItem(routineKey, JSON.stringify(state));
}

document.querySelectorAll('[data-routine]').forEach((checkbox) => {
  const routineState = loadRoutine();
  checkbox.checked = Boolean(routineState[checkbox.dataset.routine]);

  checkbox.addEventListener('change', () => {
    const currentState = loadRoutine();
    currentState[checkbox.dataset.routine] = checkbox.checked;
    saveRoutine(currentState);
  });
});

renderTasks(loadTasks());
renderTimer();
