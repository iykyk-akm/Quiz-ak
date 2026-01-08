document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const greeting = document.getElementById("greeting");

  // 1. Dynamic Greeting based on time
  const hour = new Date().getHours();
  if (hour < 12) greeting.innerHTML = "Good Morning, Quizzer! ☀️";
  else if (hour < 18) greeting.innerHTML = "Good Afternoon, Quizzer! 🌤️";
  else greeting.innerHTML = "Good Evening, Quizzer! 🌙";

  // 2. Quick Start Button Logic
  startBtn.addEventListener("click", () => {
    alert("Finding a random quiz for you... 🚀");
  });
});

// 3. Category Selection Logic
function selectQuiz(category) {
  alert("You selected the " + category + " quiz! Loading questions...");
  // Later you can use: window.location.href = category.toLowerCase() + ".html";
}