let userInfo = {};
let selectedAnswers = {};
let randomQuestions = [];

const questionBank = [
  {
    question: "Which organ pumps blood in the human body?",
    options: ["Brain", "Heart", "Lungs", "Kidney"],
    correct: 1
  },
  {
    question: "Which gas do plants release during photosynthesis?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    correct: 0
  },
  {
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"],
    correct: 1
  },
  {
    question: "Which vitamin is produced in the skin when exposed to sunlight?",
    options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin B12"],
    correct: 2
  },
  {
    question: "How many chambers does the human heart have?",
    options: ["2", "3", "4", "5"],
    correct: 2
  }
];
function registerUser() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const age = parseInt(document.getElementById('age').value);
  const errorMsg = document.getElementById('errorMsg');

  try {
    if (!name || !email || !age) {
      throw new Error("All fields are required!");
    }
    if (age < 12) {
      throw new Error("Age must be 12 or above to participate.");
    }

  
    errorMsg.textContent = "";
    userInfo = { name, email, age };

    document.getElementById('registerSection').classList.add('hidden');
    document.getElementById('quizSection').classList.remove('hidden');
    generateRandomQuestions();

  } catch (error) {
    errorMsg.textContent = error.message;
  }
}
function generateRandomQuestions() {
  randomQuestions = questionBank.sort(() => 0.5 - Math.random()).slice(0, 3);
  const container = document.getElementById('questionsContainer');
  container.innerHTML = "";

  randomQuestions.forEach((q, index) => {
    const qDiv = document.createElement('div');
    qDiv.className = "question";
    qDiv.innerHTML = `<p><b>${index + 1}:</b> ${q.question}</p>`;
    
    q.options.forEach((opt, i) => {
      qDiv.innerHTML += `
        <label class="option">
          <input type="radio" name="q${index}" value="${i}">
          ${opt}
        </label>
      `;
    });
    container.appendChild(qDiv);
  });
}
function submitQuiz() {
  const ans = document.querySelector('input[name="answer"]:checked');
  if (!ans) { alert("Please select an answer!"); return; }
  userAnswers[currentIndex] = ans.value;

  document.getElementById('quizSection').style.display = "none";
  document.getElementById('resultSection').style.display = "block";
  document.getElementById('loadingMsg').textContent = "Calculating result";
}
function submitQuiz() {
  const radios = document.querySelectorAll('input[type="radio"]:checked');
  if (radios.length < 3) {
    alert("Please answer all questions!");
    return;
  }
  radios.forEach((r, idx) => {
    selectedAnswers[idx] = parseInt(r.value);
  });

  
  new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        let score = 0;
        randomQuestions.forEach((q, idx) => {
          if (selectedAnswers[idx] === q.correct) score++;
        });
        resolve(score);
      } catch (err) {
        reject("Error calculating score.");
      }
    }, 2000);
  })
  .then(score => {
    const totalQuestions = randomQuestions.length;
    const percentage = (score / totalQuestions) * 100;
    let grade = "";

    if (percentage === 100) grade = "A+";
    else if (percentage >= 70) grade = "A";
    else if (percentage >= 50) grade = "B";
    else grade = "C";

    const timestamp = new Date().toLocaleString();
    document.getElementById('quizSection').classList.add('hidden');
    document.getElementById('resultSection').classList.remove('hidden');
    document.getElementById('scoreDisplay').textContent = `Score: ${score} / ${totalQuestions}`;
    document.getElementById('gradeDisplay').textContent = `Grade: ${grade} (${percentage.toFixed(2)}%)`;
    document.getElementById('timeDisplay').textContent = `Completed on: ${timestamp}`;

  
    const resultData = { ...userInfo, score, grade, timestamp };
    document.getElementById('jsonDisplay').textContent = JSON.stringify(resultData, null, 2);
  })
  .catch(error => {
    alert(error);
  });
}


