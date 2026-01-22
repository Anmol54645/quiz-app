const setup = document.getElementById("setup");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");

const category = document.getElementById("category");
const level = document.getElementById("level");

const question = document.getElementById("question");
const options = document.getElementById("options");
const timerEl = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");

// ✅ NEW SUBMIT BUTTON
const submitBtn = document.getElementById("submitBtn");

const quizData = {
  math: {
    easy: [
      { q: "2 + 2 = ?", o: ["2","3","4","5"], a: "4" },
      { q: "5 - 3 = ?", o: ["1","2","3","4"], a: "2" },
      { q: "3 + 1 = ?", o: ["3","4","5","6"], a: "4" },
      { q: "6 ÷ 2 = ?", o: ["2","3","4","5"], a: "3" },
      { q: "1 + 4 = ?", o: ["3","4","5","6"], a: "5" },
      { q: "10 - 6 = ?", o: ["2","3","4","5"], a: "4" },
      { q: "7 + 2 = ?", o: ["7","8","9","10"], a: "9" },
      { q: "9 ÷ 3 = ?", o: ["2","3","4","5"], a: "3" },
      { q: "8 - 5 = ?", o: ["1","2","3","4"], a: "3" },
      { q: "4 + 6 = ?", o: ["8","9","10","11"], a: "10" }
    ]
  },

  science: {
    easy: [
      { q: "Water formula?", o: ["H2O","CO2","O2","NaCl"], a: "H2O" },
      { q: "Sun is a?", o: ["Planet","Star","Moon","Comet"], a: "Star" },
      { q: "Humans breathe?", o: ["CO2","O2","N2","H2"], a: "O2" },
      { q: "Plants make food by?", o: ["Respiration","Photosynthesis","Digestion","Evaporation"], a: "Photosynthesis" },
      { q: "Earth is?", o: ["Star","Planet","Galaxy","Asteroid"], a: "Planet" },
      { q: "Boiling point of water (°C)?", o: ["0","50","100","150"], a: "100" },
      { q: "Which is a gas?", o: ["Iron","Oxygen","Wood","Glass"], a: "Oxygen" },
      { q: "Human heart has?", o: ["1","2","3","4"], a: "4" },
      { q: "Which is a renewable source?", o: ["Coal","Oil","Solar","Gas"], a: "Solar" },
      { q: "Force unit is?", o: ["Watt","Newton","Joule","Pascal"], a: "Newton" }
    ]
  },

  // ✅ NEW SUBJECT: REACT
  react: {
    easy: [
      { q: "React is developed by?", o: ["Google","Meta (Facebook)","Microsoft","Amazon"], a: "Meta (Facebook)" },
      { q: "React uses _____ to build UI.", o: ["SQL","JSX","PHP","XML"], a: "JSX" },
      { q: "Which hook is used for state?", o: ["useState","useFetch","useData","useStore"], a: "useState" },
      { q: "Which hook is used for side effects?", o: ["useState","useEffect","useMemo","useRef"], a: "useEffect" },
      { q: "React components are mostly _____.", o: ["Functions","Files","Databases","Servers"], a: "Functions" },
      { q: "Props are used to _____.", o: ["store data permanently","pass data to components","connect DB","start server"], a: "pass data to components" },
      { q: "Virtual DOM helps in _____.", o: ["fast updates","slow updates","database queries","server hosting"], a: "fast updates" },
      { q: "Key attribute is used in _____.", o: ["loops/lists","forms","API calls","routing"], a: "loops/lists" },
      { q: "React is mainly used for _____.", o: ["Backend","Frontend UI","Database","Networking"], a: "Frontend UI" },
      { q: "React Router is used for _____.", o: ["styling","routing/navigation","database","testing"], a: "routing/navigation" }
    ]
  },

  // ✅ NEW SUBJECT: JAVA
  java: {
    easy: [
      { q: "Java is a ____ language.", o: ["procedural","object-oriented","markup","query"], a: "object-oriented" },
      { q: "JVM stands for?", o: ["Java Virtual Machine","Java Visual Model","Just Virtual Mode","None"], a: "Java Virtual Machine" },
      { q: "Which keyword is used to create object?", o: ["create","make","new","object"], a: "new" },
      { q: "Which is the entry point of Java program?", o: ["main()","start()","run()","init()"], a: "main()" },
      { q: "Java is ____ dependent.", o: ["platform","hardware","compiler","none"], a: "platform" },
      { q: "Which is used for inheritance?", o: ["extends","implements","inherit","super"], a: "extends" },
      { q: "Which is NOT a primitive type?", o: ["int","float","String","char"], a: "String" },
      { q: "Which loop runs at least once?", o: ["for","while","do-while","none"], a: "do-while" },
      { q: "Which is used to handle exceptions?", o: ["try-catch","if-else","switch","loop"], a: "try-catch" },
      { q: "OOP concept in Java includes?", o: ["Encapsulation","Routing","Hosting","DNS"], a: "Encapsulation" }
    ]
  }
};

let questions = [];
let index = 0;
let score = 0;
let timeLeft = 10;
let timer;
let selected = "";
let timeSpent = [];
let startTime = 0;

const TOTAL_QUESTIONS = 10;

startBtn.onclick = () => {
  // ✅ Safe selection (avoid undefined)
  const cat = category.value;
  const lev = level.value;

  if (!quizData[cat] || !quizData[cat][lev]) {
    alert("No questions found for selected category/level!");
    return;
  }

  questions = quizData[cat][lev];
  setup.classList.add("hidden");
  quizBox.classList.remove("hidden");
  resultBox.classList.add("hidden");

  index = 0;
  score = 0;
  timeSpent = [];

  nextBtn.classList.remove("hidden");
  submitBtn.classList.add("hidden");

  loadQuestion();
};

nextBtn.onclick = nextQuestion;

// ✅ Submit button click
submitBtn.onclick = () => {
  finishQuiz();
};

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  timerEl.textContent = timeLeft;
  startTime = Date.now();

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft === 0) nextQuestion();
  }, 1000);

  question.textContent = questions[index].q;
  options.innerHTML = "";
  selected = "";

  questions[index].o.forEach(opt => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = opt;

    div.onclick = () => {
      document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
      div.classList.add("selected");
      selected = opt;
    };

    options.appendChild(div);
  });

  // ✅ last question UI control
  if (index === TOTAL_QUESTIONS - 1) {
    nextBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.remove("hidden");
    submitBtn.classList.add("hidden");
  }
}

function nextQuestion() {
  const spent = Math.floor((Date.now() - startTime) / 1000);
  timeSpent.push(spent);

  if (selected === questions[index].a) score++;

  index++;

  if (index < TOTAL_QUESTIONS) loadQuestion();
  else finishQuiz();
}

function finishQuiz() {
  clearInterval(timer);
  showResult();
}

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");

  document.getElementById("scoreText").innerText =
    `Score: ${score}/${TOTAL_QUESTIONS} | Correct: ${score} | Wrong: ${TOTAL_QUESTIONS - score}`;

  // ✅ Destroy old charts if exist (avoid overlap)
  if (window.pieChartObj) window.pieChartObj.destroy();
  if (window.barChartObj) window.barChartObj.destroy();

  window.pieChartObj = new Chart(document.getElementById("resultChart"), {
    type: "pie",
    data: {
      labels: ["Correct", "Wrong"],
      datasets: [{
        data: [score, TOTAL_QUESTIONS - score],
        backgroundColor: ["#00ff99", "#ff4d4d"]
      }]
    }
  });

  window.barChartObj = new Chart(document.getElementById("timeChart"), {
    type: "bar",
    data: {
      labels: Array.from({length: TOTAL_QUESTIONS}, (_, i) => `Q${i+1}`),
      datasets: [{
        label: "Time (seconds)",
        data: timeSpent,
        backgroundColor: "#00c6ff"
      }]
    }
  });
}
