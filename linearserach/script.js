const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const arrayInput = document.getElementById("arrayInput");
const targetInput = document.getElementById("targetInput");
const languageSelect = document.getElementById("language");
const speedSlider = document.getElementById("speedSlider");
const speedDisplay = document.getElementById("speedDisplay");
const codeBlock = document.getElementById("code");
const visualization = document.getElementById("visualization");
const statusBox = document.getElementById("statusBox");

let paused = false;

const codeSnippets = {
  c: [
    "int linearSearch(int arr[], int n, int target) {",
    "  for (int i = 0; i < n; i++) {",
    "    if (arr[i] == target)",
    "      return i;",
    "  }",
    "  return -1;",
    "}"
  ],
  cpp: [
    "int linearSearch(vector<int>& arr, int target) {",
    "  for (int i = 0; i < arr.size(); i++) {",
    "    if (arr[i] == target)",
    "      return i;",
    "  }",
    "  return -1;",
    "}"
  ],
  python: [
    "def linear_search(arr, target):",
    "  for i in range(len(arr)):",
    "    if arr[i] == target:",
    "      return i",
    "  return -1"
  ],
  java: [
    "int linearSearch(int[] arr, int target) {",
    "  for (int i = 0; i < arr.length; i++) {",
    "    if (arr[i] == target)",
    "      return i;",
    "  }",
    "  return -1;",
    "}"
  ]
};

function displayCode(lang) {
  const code = codeSnippets[lang];
  codeBlock.innerHTML = code.map(line => `<div>${line}</div>`).join("");
}

function highlightLine(lineNum) {
  const lines = codeBlock.querySelectorAll("div");
  lines.forEach((line, i) => {
    line.classList.toggle("highlight", i === lineNum);
  });
}

function createBoxes(arr) {
  visualization.innerHTML = "";
  arr.forEach(num => {
    const box = document.createElement("div");
    box.classList.add("box");
    box.innerText = num;
    visualization.appendChild(box);
  });
}

async function visualizeLinearSearch(arr, target, speed) {
  const boxes = document.querySelectorAll(".box");
  statusBox.innerText = "";

  for (let i = 0; i < arr.length; i++) {
    highlightLine(1); await waitForResume(speed);
    highlightLine(2); await waitForResume(speed);

    boxes[i].classList.add("active");
    statusBox.innerText = `🔍 At index ${i}: comparing ${arr[i]} == ${target} → ${arr[i] == target}`;

    if (arr[i] == target) {
      highlightLine(3); await waitForResume(speed);
      boxes[i].classList.remove("active");
      boxes[i].classList.add("found");
      statusBox.innerText = `✅ Value ${target} found at index ${i}`;
      return;
    }

    await waitForResume(speed);
    boxes[i].classList.remove("active");
    boxes[i].classList.add("visited");
  }

  highlightLine(5);
  statusBox.innerText = `❌ Value ${target} not found in array.`;
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function waitForResume(ms) {
  return new Promise(resolve => {
    function check() {
      if (!paused) {
        setTimeout(resolve, ms);
      } else {
        setTimeout(check, 100);
      }
    }
    check();
  });
}

// --- Events ---

startBtn.addEventListener("click", () => {
  const arr = arrayInput.value.split(",").map(Number);
  const target = Number(targetInput.value);
  const lang = languageSelect.value;
  const speed = parseInt(speedSlider.value);

  if (!arr.length || isNaN(target)) {
    alert("Please enter valid array and target.");
    return;
  }

  paused = false;
  pauseBtn.innerText = "Pause";

  displayCode(lang);
  createBoxes(arr);
  highlightLine(-1);
  visualizeLinearSearch(arr, target, speed);
});

pauseBtn.addEventListener("click", () => {
  paused = !paused;
  pauseBtn.innerText = paused ? "Resume" : "Pause";
});

languageSelect.addEventListener("change", () => {
  const lang = languageSelect.value;
  displayCode(lang);
});

speedSlider.addEventListener("input", () => {
  speedDisplay.innerText = speedSlider.value;
});

// Initial load
displayCode(languageSelect.value);
speedDisplay.innerText = speedSlider.value;
