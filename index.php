<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>AI Quiz App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="app">
  <h1>Quiz Challenge</h1>

  <div id="setup" class="card">
    <select id="category">
      <option value="math">Maths</option>
      <option value="science">Science</option>
      <option value="react">React</option>
      <option value="java">Java</option>
    </select>

    <select id="level">
      <option value="easy">Easy</option>
      <option value="medium">Medium</option>
      <option value="hard">Hard</option>
    </select>

    <button id="startBtn">Start Quiz</button>
  </div>

  <div id="quizBox" class="card hidden">
    <h2 id="question"></h2>
    <div id="options"></div>

    <p>⏱ Time Left: <span id="timer">10</span>s</p>

    <div class="btn-group">
      <button id="nextBtn">Next</button>
      <!-- ✅ Submit Button Added -->
      <button id="submitBtn" class="hidden">Submit</button>
    </div>
  </div>

  <div id="resultBox" class="card hidden">
    <h2>Result</h2>
    <p id="scoreText"></p>

    <canvas id="resultChart"></canvas>
    <br><br>
    <canvas id="timeChart"></canvas>
  </div>
</div>

<!-- Chart.js CDN -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<!-- Your Script -->
<script src="script.js"></script>

</body>
</html>
