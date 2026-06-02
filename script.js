// =========================
// JS — CodePen (JS)
// =========================

let money = 100;
let food = 0;
let nature = 100;
let year = 1;
let techLevel = 1;

const moneyEl = document.getElementById("money");
const foodEl = document.getElementById("food");
const natureEl = document.getElementById("nature");
const yearEl = document.getElementById("year");
const messageEl = document.getElementById("message");
const farmEl = document.getElementById("farm");

function updateHUD() {
  moneyEl.textContent = money;
  foodEl.textContent = food;
  natureEl.textContent = nature;
  yearEl.textContent = year;
}

function addCrop() {
  const crop = document.createElement("div");
  crop.classList.add("crop");

  const crops = ["🌽", "🥬", "🍅", "🌱", "🥕"];
  crop.textContent = crops[Math.floor(Math.random() * crops.length)];

  farmEl.appendChild(crop);
}

function plant() {
  if (money >= 10) {
    money -= 10;

    const production = 10 * techLevel;
    food += production;

    nature -= 3;

    addCrop();

    messageEl.textContent =
      `Você plantou com sucesso! Produção +${production}.`;

    updateHUD();
  } else {
    messageEl.textContent =
      "Recursos insuficientes para plantar.";
  }
}

function technology() {
  if (money >= 30) {
    money -= 30;

    techLevel++;

    nature -= 2;

    messageEl.textContent =
      `Tecnologia agrícola avançou! Nível tecnológico: ${techLevel}`;

    updateHUD();
  } else {
    messageEl.textContent =
      "Você precisa de mais recursos para investir.";
  }
}

function preserve() {
  if (money >= 15) {
    money -= 15;

    nature += 10;

    if (nature > 100) nature = 100;

    messageEl.textContent =
      "Projetos ambientais melhoraram a natureza!";

    updateHUD();
  } else {
    messageEl.textContent =
      "Recursos insuficientes para preservar.";
  }
}

function advanceYear() {
  year++;

  // venda da produção
  const earnings = food * 2;

  money += earnings;

  messageEl.textContent =
    `Ano ${year} iniciado! Você vendeu sua produção e ganhou ${earnings} recursos.`;

  // clima e sustentabilidade
  if (nature < 40) {
    food -= 20;

    if (food < 0) food = 0;

    messageEl.textContent +=
      " ⚠️ O meio ambiente sofreu e a produção caiu!";
  }

  // bônus sustentável
  if (nature >= 80) {
    money += 20;

    messageEl.textContent +=
      " 🌎 Bônus sustentável recebido!";
  }

  updateHUD();

  // condição de derrota
  if (nature <= 0) {
    alert("O meio ambiente entrou em colapso. Fim de jogo!");
    location.reload();
  }

  // condição de vitória
  if (year >= 10 && nature >= 70 && food >= 200) {
    alert(
      "Parabéns! Você construiu um agro forte e sustentável!"
    );
    location.reload();
  }
}

updateHUD();