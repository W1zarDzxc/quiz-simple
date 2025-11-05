async function loadQuiz() {
  try {
    const response = await fetch("../api/get_questions.php");
    const questions = await response.json();

    const container = document.getElementById("quiz-container");
    container.innerHTML = "";

    if (!Array.isArray(questions) || questions.length === 0) {
      container.innerHTML = "<p>Brak pytań w bazie 😕</p>";
      return;
    }

    questions.forEach(q => {
      const block = document.createElement("div");
      block.classList.add("question");
      block.innerHTML = `
        <h3>${q.text}</h3>
        <label><input type="radio" name="q${q.id}" value="a"> ${q.option_a}</label><br>
        <label><input type="radio" name="q${q.id}" value="b"> ${q.option_b}</label><br>
        <label><input type="radio" name="q${q.id}" value="c"> ${q.option_c}</label><br>
        <label><input type="radio" name="q${q.id}" value="d"> ${q.option_d}</label>
      `;
      container.appendChild(block);
    });

  } catch (err) {
    console.error("Error loading quiz:", err);
    document.getElementById("quiz-container").innerHTML = "<p>Błąd ładowania pytań!</p>";
  }
}

document.getElementById("submit-btn").addEventListener("click", async () => {
  const answers = {};
  document.querySelectorAll(".question").forEach((block, index) => {
    const qId = block.querySelector("input").name.substring(1);
    const checked = block.querySelector("input:checked");
    answers[qId] = checked ? checked.value : null;
  });

  const response = await fetch("../api/save_answer.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers })
  });

  const result = await response.json();
  alert(result.status === "success" ? "Odpowiedzi zapisane!" : "Błąd zapisu!");
});

loadQuiz();
