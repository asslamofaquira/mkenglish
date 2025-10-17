const idioms = [
  {
    category: "formal",
    title: "Break the ice",
    meaning: "To do or say something to relieve tension or get a conversation going",
    translation: "Quebrar o gelo"
  },
  {
    category: "formal",
    title: "Hit the nail on the head",
    meaning: "To describe exactly what is causing a situation or problem",
    translation: "Acertar em cheio"
  },
  {
    category: "everyday",
    title: "A piece of cake",
    meaning: "Something that is very easy to do",
    translation: "Moleza"
  },
  {
    category: "informal",
    title: "Spill the beans",
    meaning: "To reveal a secret",
    translation: "Revelar um segredo"
  }
];

function renderIdioms(list) {
  const container = document.getElementById("idiomsList");
  container.innerHTML = "";
  list.forEach(idiom => {
    const div = document.createElement("div");
    div.classList.add("idiom");
    div.innerHTML = `
      <h2>${idiom.title}</h2>
      <p>${idiom.meaning}</p>
      <p class="translation">${idiom.translation}</p>
    `;
    container.appendChild(div);
  });
}

function filterCategory(category) {
  if (!category) renderIdioms(idioms);
  else renderIdioms(idioms.filter(idiom => idiom.category === category));
}

function searchIdioms() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const filtered = idioms.filter(idiom =>
    idiom.title.toLowerCase().includes(input) ||
    idiom.meaning.toLowerCase().includes(input)
  );
  renderIdioms(filtered);
}

// Exibir todos no início
renderIdioms(idioms);
// Expressões rotativas com fade
function rotateExpressionFade() {
  const card = document.getElementById('expressionCard');
  card.style.opacity = 0;
  setTimeout(() => {
    const expr = expressions[currentExpr];
    document.getElementById('exprText').textContent = expr.expr;
    document.getElementById('exprMeaning').textContent = expr.meaning;
    document.getElementById('exprExample').textContent = expr.example;
    card.style.opacity = 1;
    currentExpr = (currentExpr + 1) % expressions.length;
  }, 500);
}
setInterval(rotateExpressionFade, 5000);

// Movimento de parallax nas bolhas com o mouse
document.addEventListener('mousemove', e => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const xNorm = (e.clientX/w - 0.5) * 30; // -15 a 15
  const yNorm = (e.clientY/h - 0.5) * 30;
  document.querySelectorAll('.bubble').forEach((b, i) => {
    const speed = (i+1)/3; 
    b.style.transform = `translate(${xNorm*speed}px, ${-1000 * speed/5 + yNorm*speed}px)`;
  });
  document.querySelectorAll('.floating-icon').forEach((icon) => {
    icon.style.transform = `rotate(${xNorm*2}deg) scale(${1 + yNorm*0.01})`;
  });
});
