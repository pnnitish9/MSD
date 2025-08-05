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
    "int binarySearch(int arr[], int n, int target) {",
    "  int left = 0, right = n - 1;",
    "  while (left <= right) {",
    "    int mid = (left + right) / 2;",
    "    if (arr[mid] == target) return mid;",
    "    else if (arr[mid] < target) left = mid + 1;",
    "    else right = mid - 1;",
    "  }",
    "  return -1;",
    "}"
  ],
  cpp: [
    "int binarySearch(vector<int>& arr, int target) {",
    "  int left = 0, right = arr.size() - 1;",
    "  while (left <= right) {",
    "    int mid = (left + right) / 2;",
    "    if (arr[mid] == target) return mid;",
    "    else if (arr[mid] < target) left = mid + 1;",
    "    else right = mid - 1;",
    "  }",
    "  return -1;",
    "}"
  ],
  python: [
    "def binary_search(arr, target):",
    "  left, right = 0, len(arr) - 1",
    "  while left <= right:",
    "    mid = (left + right) // 2",
    "    if arr[mid] == target:",
    "      return mid",
    "    elif arr[mid] < target:",
    "      left = mid + 1",
    "    else:",
    "      right = mid - 1",
    "  return -1"
  ],
  java: [
    "int binarySearch(int[] arr, int target) {",
    "  int left = 0, right = arr.length - 1;",
    "  while (left <= right) {",
    "    int mid = (left + right) / 2;",
    "    if (arr[mid] == target) return mid;",
    "    else if (arr[mid] < target) left = mid + 1;",
    "    else right = mid - 1;",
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

async function visualizeBinarySearch(arr, target, speed) {
  const boxes = document.querySelectorAll(".box");
  statusBox.innerText = "";

  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    highlightLine(2); await waitForResume(speed);
    highlightLine(3); await waitForResume(speed);

    let mid = Math.floor((left + right) / 2);

    boxes.forEach((box, i) => {
      box.classList.remove("active", "visited", "found");
      if (i < left || i > right) box.classList.add("visited");
    });

    boxes[mid].classList.add("active");
    statusBox.innerText = `🔍 Comparing mid index ${mid} value ${arr[mid]} with ${target}`;

    if (arr[mid] == target) {
      highlightLine(4); await waitForResume(speed);
      boxes[mid].classList.remove("active");
      boxes[mid].classList.add("found");
      statusBox.innerText = `✅ Found ${target} at index ${mid}`;
      return;
    } else if (arr[mid] < target) {
      highlightLine(5); await waitForResume(speed);
      left = mid + 1;
    } else {
      highlightLine(6); await waitForResume(speed);
      right = mid - 1;
    }
  }

  highlightLine(8);
  statusBox.innerText = `❌ Target ${target} not found.`;
}

function waitForResume(ms) {
  return new Promise(resolve => {
    function check() {
      if (!paused) setTimeout(resolve, ms);
      else setTimeout(check, 100);
    }
    check();
  });
}

// --- Events ---
startBtn.addEventListener("click", () => {
  const arr = arrayInput.value.split(",").map(Number).filter(n => !isNaN(n));
  const target = Number(targetInput.value);
  const speed = parseInt(speedSlider.value);
  const lang = languageSelect.value;

  if (!arr.length || isNaN(target)) {
    alert("Please enter valid sorted array and target.");
    return;
  }

  paused = false;
  pauseBtn.innerText = "Pause";

  displayCode(lang);
  createBoxes(arr);
  highlightLine(-1);
  visualizeBinarySearch(arr, target, speed);
});

pauseBtn.addEventListener("click", () => {
  paused = !paused;
  pauseBtn.innerText = paused ? "Resume" : "Pause";
});

languageSelect.addEventListener("change", () => {
  displayCode(languageSelect.value);
});

speedSlider.addEventListener("input", () => {
  speedDisplay.innerText = speedSlider.value;
});

// Initial code display
displayCode(languageSelect.value);
speedDisplay.innerText = speedSlider.value;
