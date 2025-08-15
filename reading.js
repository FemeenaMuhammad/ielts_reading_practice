window.onload = function() {
  
  // --------------------------
  // --
  // 1. Timer Setup
  // ----------------------------
  let seconds = 0;
  const maxTime = 60*60; // 60 minutes

  // Load saved time if any (persistent across pages)
  if (localStorage.getItem("quizSeconds")) {
    seconds = parseInt(localStorage.getItem("quizSeconds"));
  }

  const timerElement = document.getElementById("timer");
  let timerInterval = setInterval(updateTimer, 1000);

  function updateTimer() {
    seconds++;
    localStorage.setItem("quizSeconds", seconds); // save progress

    let mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    let secs = String(seconds % 60).padStart(2, '0');

    if (timerElement) timerElement.textContent = `${mins}:${secs}`;

    if (seconds >= maxTime) {
      clearInterval(timerInterval);
      localStorage.removeItem("quizSeconds"); // reset timer

      saveAnswers(); // save answers before submit
     submitQuiz(); // redirect to result page

      // Show custom modal (optional)
      const modal = document.getElementById("customAlert");
      if (modal) modal.style.display = "block";
    }
  }

  // ----------------------------
  // 2. Clear all textboxes on focus
  // ----------------------------
  const textboxes = document.querySelectorAll("input[type='text']");
  textboxes.forEach(function(txtbox) {
    txtbox.addEventListener("focus", function() {
      this.value = "";
    });
  });

  // ----------------------------
  // 3. Radio button handling (optional)
  // ----------------------------
  const radios = document.querySelectorAll("input[type='radio']");
  radios.forEach(function(radio) {
    radio.addEventListener("change", function() {
      console.log(`Selected: ${this.value}`);
    });
  });

  // ----------------------------
  // 4. Next / Back Navigation
  // ----------------------------
  const nextBtn = document.getElementById("nextBtn");
  const backBtn = document.getElementById("backBtn");

  const pages = ["reading.html", "reading2.html", "reading3.html"];
  const currentPage = window.location.pathname.split("/").pop();
  const currentIndex = pages.indexOf(currentPage);

  if (backBtn) backBtn.disabled = currentIndex <= 0;
  if (nextBtn) nextBtn.disabled = currentIndex >= pages.length - 1;

  if (nextBtn) {
    nextBtn.addEventListener("click", function() {
      saveAnswers(); // save answers before navigating
      if (currentIndex < pages.length - 1) {
        window.location.href = pages[currentIndex + 1];
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener("click", function() {
      saveAnswers(); // save answers before navigating
      if (currentIndex > 0) {
        window.location.href = pages[currentIndex - 1];
      }
    });
  }

  // ----------------------------
  // 5. Submit Button
  // ----------------------------
  const submitBtn = document.getElementById("submit");
  if (submitBtn) {
    submitBtn.addEventListener("click", function() {
      submitQuiz();
    });
  }

  // ----------------------------
  // 6. Modal OK button
  // ----------------------------
  const okButton = document.getElementById("alertOkBtn");
  if (okButton) {
    okButton.addEventListener("click", function() {
      window.location.href = "index.html"; // redirect home
    });
  }
};

// ------------------------------
// Save all answers to localStorage
// ------------------------------
function saveAnswers() {
    const answers = {};
    document.querySelectorAll("input[type='radio']:checked, input[type='text']").forEach(input => {
        answers[input.name] = input.value;
    });

    let allAnswers = JSON.parse(localStorage.getItem("quizAnswers")) || {};
    allAnswers = { ...allAnswers, ...answers };
    localStorage.setItem("quizAnswers", JSON.stringify(allAnswers));
}
function showScoreInModal() {
    saveAnswers();
    const savedAnswers = JSON.parse(localStorage.getItem("quizAnswers")) || {};
    let score = 0;

    for (let q in answerKey) {
        const userAnswer = savedAnswers["q" + q] || "";
        if (typeof answerKey[q] === "string") {
            if (userAnswer.toLowerCase() === answerKey[q].toLowerCase()) score++;
        } else if (Array.isArray(answerKey[q])) {
            if (answerKey[q].some(ans => userAnswer.toLowerCase() === ans.toLowerCase())) score++;
        }
    }

    const modal = document.getElementById("customAlert");
    const scoreText = document.getElementById("scoreText");
    if (scoreText) scoreText.textContent = `Your Score: ${score} / ${Object.keys(answerKey).length}`;
    if (modal) modal.style.display = "block";

    // Optionally clear stored data after finishing
    localStorage.removeItem("quizAnswers");
    localStorage.removeItem("quizSeconds");
}

// ------------------------------
// Submit Button function
// ------------------------------
function submitQuiz() {
  saveAnswers();

    showScoreInModal();
}; // redirect to result page


// ------------------------------
// Answer Key (for results calculation)
// ------------------------------
const answerKey = {
  1: "TRUE", 2: "FALSE", 3: "TRUE", 4: "FALSE", 5: "FALSE",
  6: "defend", 7: "drones", 8: "pesticides", 9: "waggle", 10: "disorder",
  11: "B", 12: "C", 13: "B", 14: "C", 15: "D", 16: "A",
  17: "TRUE", 18: "FALSE", 19: "FALSE", 20: "TRUE",
  21: ["data analysis","customer service"],
  22: ["creativity","emotional intelligence"],
  23: "reskilling programs",
  24: "bias",
  25: ["maintenance","development"],
  26: "C", 27: "B", 28: "A", 29: "A", 30: "B",
  31: "TRUE", 32: "FALSE", 33: "TRUE", 34: "FALSE", 35: "TRUE",
  36: "Robotics", 37: "Automated", 38: "Creativity", 39: "Job", 40: "thrive"
};

// ------------------------------
// Calculate Score (call on result page)
// ------------------------------
function calculateScore() {
  const savedAnswers = JSON.parse(localStorage.getItem("quizAnswers")) || {};
  let score = 0;

  for (let q in answerKey) {
    const userAnswer = savedAnswers["q" + q] || "";

    if (typeof answerKey[q] === "string") {
      if (userAnswer.toLowerCase() === answerKey[q].toLowerCase()) score++;
    } else if (Array.isArray(answerKey[q])) {
      if (answerKey[q].some(ans => userAnswer.toLowerCase() === ans.toLowerCase())) score++;
    }
  }

  alert("Your Score: " + score + " / " + Object.keys(answerKey).length);
  // Optionally, clear stored answers
  // localStorage.removeItem("quizAnswers");
  // localStorage.removeItem("quizSeconds");
}
