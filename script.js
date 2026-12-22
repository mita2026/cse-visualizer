let currentSteps = [];
let stepIndex = 0;
let playInterval = null;
let stackData = Array.of(10, 25, 40);

function loadTopic() {
    stopPlay();
    const key = document.getElementById("topicSelect").value;
    const topic = TOPICS[key];

    document.getElementById("topicTitle").innerText = topic.title;
    document.getElementById("complexityBadge").innerText = topic.complexity;
    document.getElementById("topicNotes").innerHTML = topic.notes;

    const codeBox = document.getElementById("codeDisplay");
    codeBox.innerHTML = topic.cppCode
        .map((line, idx) => `<span class="code-line" id="line-${idx}">${line || " "}</span>`)
        .join("");

    if (topic.type === "stack") {
        document.getElementById("standardInputBar").style.display = "none";
        document.getElementById("playbackControls").style.display = "none";
        document.getElementById("stackInputBar").style.display = "flex";
        stackData = Array.of(10, 25, 40);
        renderStack(-1, "Stack প্রস্তুত! Push বা Pop বাটনে ক্লিক করুন।");
    } else {
        document.getElementById("standardInputBar").style.display = "flex";
        document.getElementById("playbackControls").style.display = "flex";
        document.getElementById("stackInputBar").style.display = "none";
        document.getElementById("targetInput").style.display = topic.needsTarget ? "inline-block" : "none";
        resetVisualizer();
    }
}

function resetVisualizer() {
    stopPlay();
    const key = document.getElementById("topicSelect").value;
    if (TOPICS[key].type === "stack") {
        stackData = Array.of(10, 25, 40);
        renderStack(-1, "Stack রিসেট করা হয়েছে।");
        return;
    }

    const rawInput = document.getElementById("arrayInput").value;
    const arr = rawInput.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    const target = parseInt(document.getElementById("targetInput").value) || 0;

    if (arr.length === 0) return alert("দয়া করে কমা দিয়ে কিছু সংখ্যা লিখুন!");

    currentSteps = TOPICS[key].generateSteps(arr, target);
    stepIndex = 0;
    renderStep();
}

function renderStep() {
    const step = currentSteps[stepIndex];
    const canvas = document.getElementById("visualCanvas");
    const maxVal = Math.max(...step.arr, 1);

    canvas.innerHTML = step.arr.map((val, idx) => {
        let cls = "bar";
        if (step.sorted.includes(idx)) cls += " sorted";
        else if (step.swap.includes(idx)) cls += " swap";
        else if (step.compare.includes(idx)) cls += " compare";

        const height = Math.max((val / maxVal) * 185, 38);
        return `<div class="${cls}" style="height:${height}px">${val}<small>[${idx}]</small></div>`;
    }).join("");

    document.getElementById("explanationBox").innerText = step.msg;
    highlightLine(step.line);
}

function highlightLine(lineNum) {
    document.querySelectorAll(".code-line").forEach(el => el.classList.remove("active"));
    const activeLine = document.getElementById(`line-${lineNum}`);
    if (activeLine) activeLine.classList.add("active");
}

function stackPush() {
    const val = parseInt(document.getElementById("stackValInput").value);
    if (isNaN(val)) return alert("একটি সংখ্যা দিন!");
    if (stackData.length >= 5) {
        renderStack(-1, "Stack Overflow! সর্বোচ্চ ৫টি এলিমেন্ট রাখা যাবে।");
        return;
    }
    stackData.push(val);
    document.getElementById("stackValInput").value = Math.floor(Math.random() * 90) + 10;
    renderStack(3, `st.push(${val}) -> সবার উপরে ${val} যোগ করা হলো।`);
}

function stackPop() {
    if (stackData.length === 0) {
        renderStack(6, "Stack Underflow! Stack এখন খালি।");
        return;
    }
    const popped = stackData.pop();
    renderStack(7, `st.pop() -> সবার উপরের সংখ্যা ${popped} সরিয়ে ফেলা হলো।`);
}

function renderStack(lineNum, msg) {
    const canvas = document.getElementById("visualCanvas");
    const itemsHtml = stackData.map((val, idx) => {
        const isTop = idx === stackData.length - 1;
        return `<div class="stack-item ${isTop ? 'top' : ''}">${val} ${isTop ? '← TOP' : ''}</div>`;
    }).join("");

    canvas.innerHTML = `<div class="stack-bucket">${itemsHtml}</div>`;
    document.getElementById("explanationBox").innerText = msg;
    highlightLine(lineNum);
}

function nextStep() {
    if (stepIndex < currentSteps.length - 1) {
        stepIndex++;
        renderStep();
    } else {
        stopPlay();
    }
}

function prevStep() {
    if (stepIndex > 0) {
        stepIndex--;
        renderStep();
    }
}

function togglePlay() {
    if (playInterval) {
        stopPlay();
    } else {
        document.getElementById("playBtn").innerText = "⏸ Pause";
        const speed = 1700 - document.getElementById("speedSlider").value;
        playInterval = setInterval(nextStep, speed);
    }
}

function stopPlay() {
    clearInterval(playInterval);
    playInterval = null;
    document.getElementById("playBtn").innerText = "▶ Auto Play";
}

window.onload = loadTopic;
