const vidrarias = [
  {
    nome: "Tubo de ensaio",
    imagem: "tubo-ensaio.png",
    funcao: "Utilizado para efetuar reações em pequena escala.",
    situacao: "Você precisa realizar uma reação em pequena escala e observar os fenômenos que ocorrem. Qual material escolher?"
  },
  {
    nome: "Tubo tipo Falcon",
    imagem: "tubo-falcon.png",
    funcao: "É de plástico, com volumes de 15 e 50 mL. Pode ser utilizado para pequenas reações e pode ir à centrífuga.",
    situacao: "Você precisa utilizar um recipiente para uma pequena reação que também possa ir à centrífuga. Qual escolher?"
  },
  {
    nome: "Béquer",
    imagem: "bequer.png",
    funcao: "Pode ser utilizado para realizar reações, dissolver substâncias sólidas e efetuar pesagens; quando de vidro, pode ser aquecido.",
    situacao: "Você precisa dissolver uma substância sólida e realizar uma mistura. Qual material é adequado?"
  },
  {
    nome: "Erlenmeyer",
    imagem: "erlenmeyer.png",
    funcao: "Utilizado em titulações, aquecimento de líquidos, dissolução de substâncias e reações. Seu formato facilita a agitação.",
    situacao: "Você precisa realizar uma titulação e deseja uma vidraria cujo formato facilite a agitação. Qual escolher?"
  },
  {
    nome: "Proveta",
    imagem: "proveta.png",
    funcao: "Destinada para medidas aproximadas de volume. Permite a medida de vários volumes por ser graduada.",
    situacao: "Você precisa medir aproximadamente um volume de líquido. Qual vidraria escolher?"
  },
  {
    nome: "Balão volumétrico",
    imagem: "balao-volumetrico.png",
    funcao: "Utilizado para o preparo de soluções e diluição de amostras com volumes conhecidos (fixos). O menisco indica o volume final.",
    situacao: "Você precisa preparar uma solução em um volume fixo e conhecido. Qual vidraria é adequada?"
  },
  {
    nome: "Balão de fundo redondo",
    imagem: "balao-fundo-redondo.png",
    funcao: "Utilizado para destilações e evaporações a vácuo, sendo acoplado ao rotaevaporador. O fundo redondo proporciona homogeneidade no aquecimento.",
    situacao: "Você vai realizar uma evaporação a vácuo em um rotaevaporador. Qual vidraria escolher?"
  },
  {
    nome: "Balão de fundo chato",
    imagem: "balao-fundo-chato.png",
    funcao: "Utilizado para conter líquidos ou soluções, fazer reações com desprendimento de gases e sistemas de refluxo. Pode ser aquecido sobre tripé ou chapa.",
    situacao: "Você precisa realizar uma reação com desprendimento de gases e aquecer a vidraria sobre um tripé. Qual escolher?"
  },
  {
    nome: "Pipeta graduada",
    imagem: "pipeta-graduada.png",
    funcao: "Utilizada para medida e transferência de pequenos volumes variáveis com exatidão.",
    situacao: "Você precisa medir e transferir pequenos volumes variáveis com exatidão. Qual escolher?"
  },
  {
    nome: "Pipeta volumétrica",
    imagem: "pipeta-volumetrica.png",
    funcao: "Utilizada para medida e transferência de pequenos volumes, apresentando maior exatidão que a pipeta graduada.",
    situacao: "Você precisa transferir um pequeno volume com maior exatidão que uma pipeta graduada. Qual escolher?"
  },
  {
    nome: "Pipeta Pasteur",
    imagem: "pipeta-pasteur.png",
    funcao: "Utilizada para transferência de pequenos volumes de soluções e aferição de menisco (conta-gotas).",
    situacao: "Você precisa transferir pequenas quantidades de solução como conta-gotas. Qual escolher?"
  },
  {
    nome: "Bureta",
    imagem: "bureta.png",
    funcao: "Utilizada para medidas exatas de líquidos com controle de fluxo através de válvula. Possui escala graduada e é utilizada na titulação de soluções.",
    situacao: "Você precisa adicionar uma solução lentamente e controlar o fluxo durante uma titulação. Qual escolher?"
  },
  {
    nome: "Funil analítico",
    imagem: "funil-analitico.png",
    funcao: "Pode ser de vidro ou plástico e serve para transferência de soluções em diferentes recipientes.",
    situacao: "Você precisa transferir uma solução para outro recipiente sem derramá-la. Qual material é adequado?"
  },
  {
    nome: "Funil de separação",
    imagem: "funil-separacao.png",
    funcao: "Utilizado para separação de líquidos de diferentes densidades.",
    situacao: "Você precisa separar dois líquidos de diferentes densidades. Qual material escolher?"
  },
  {
    nome: "Kitassato",
    imagem: "kitassato.png",
    funcao: "Compõe o sistema para filtração por sucção (sob pressão reduzida), conectado ao funil de Büchner e a uma bomba de vácuo.",
    situacao: "Você precisa realizar uma filtração por sucção usando pressão reduzida. Qual frasco faz parte do sistema?"
  }
];

let score = 0;
let questionIndex = 0;
let questions = [];
let currentPhase = 1;

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startGame() {
  score = 0;
  questionIndex = 0;
  questions = [];

  vidrarias.forEach(v => {
    questions.push({ type: 1, item: v });
    questions.push({ type: 2, item: v });
    questions.push({ type: 4, item: v });
  });

  questions = shuffle(questions).slice(0, 20);

  document.getElementById("home").classList.remove("active");
  document.getElementById("result").classList.remove("active");
  document.getElementById("game").classList.add("active");
  renderQuestion();
}

function imageHTML(item) {
  return `
    <div class="image-box">
      <img src="imagens/${item.imagem}" alt="${item.nome}"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
      <div class="placeholder" style="display:none">
        🖼️<br><br>
        <strong>Imagem ainda não inserida</strong><br>
        <small>Coloque <b>${item.imagem}</b> na pasta <b>imagens</b>.</small>
      </div>
    </div>`;
}

function renderQuestion() {
  const q = questions[questionIndex];
  currentPhase = q.type;
  document.getElementById("score").textContent = score;
  document.getElementById("phaseLabel").textContent =
    q.type === 1 ? "🟢 Fase 1 — Identificação" :
    q.type === 2 ? "🟡 Fase 2 — Função" :
    "🔴 Fase 4 — Situação de laboratório";

  document.getElementById("progressBar").style.width =
    `${(questionIndex / questions.length) * 100}%`;

  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "feedback";
  document.getElementById("nextBtn").classList.add("hidden");

  let html = `<div class="question">`;

  if (q.type === 1) {
    const options = makeOptions(q.item, "nome");
    html += `<h2>Que material é este?</h2>${imageHTML(q.item)}
             <div class="options">${options.map(o =>
             `<button class="option" onclick="answer(this, '${escapeJS(o)}', '${escapeJS(q.item.nome)}')">${o}</button>`).join("")}</div>`;
  }

  if (q.type === 2) {
    const options = makeOptions(q.item, "funcao");
    html += `<h2>Qual é a função deste material?</h2>${imageHTML(q.item)}
             <div class="options">${options.map(o =>
             `<button class="option" onclick="answer(this, '${escapeJS(o)}', '${escapeJS(q.item.funcao)}')">${o}</button>`).join("")}</div>`;
  }

  if (q.type === 4) {
    const options = makeOptions(q.item, "nome");
    html += `<h2>🧪 Situação de laboratório</h2>
             <p style="text-align:center;font-size:1.1rem">${q.item.situacao}</p>
             <div class="options">${options.map(o =>
             `<button class="option" onclick="answer(this, '${escapeJS(o)}', '${escapeJS(q.item.nome)}')">${o}</button>`).join("")}</div>`;
  }

  html += `</div>`;
  document.getElementById("questionArea").innerHTML = html;
}

function escapeJS(text) {
  return String(text).replaceAll("\\", "\\\\").replaceAll("'", "\\'");
}

function makeOptions(item, field) {
  const correct = item[field];
  const others = shuffle(vidrarias.filter(v => v !== item)).slice(0, 3).map(v => v[field]);
  return shuffle([correct, ...others]);
}

function answer(button, selected, correct) {
  const buttons = document.querySelectorAll(".option");
  buttons.forEach(b => b.disabled = true);

  if (selected === correct) {
    score += 2;
    button.classList.add("correct");
    showFeedback("✓ Muito bem! Você acertou. +2 pontos", true);
  } else {
    button.classList.add("wrong");
    buttons.forEach(b => {
      if (b.textContent === correct) b.classList.add("correct");
    });
    showFeedback(`✗ A resposta correta é: ${correct}`, false);
  }

  document.getElementById("score").textContent = score;
  document.getElementById("nextBtn").classList.remove("hidden");
}

function showFeedback(text, ok) {
  const el = document.getElementById("feedback");
  el.textContent = text;
  el.className = `feedback ${ok ? "ok" : "bad"}`;
}

function nextQuestion() {
  questionIndex++;
  if (questionIndex >= questions.length) {
    finishGame();
  } else {
    renderQuestion();
  }
}

function finishGame() {
  document.getElementById("game").classList.remove("active");
  document.getElementById("result").classList.add("active");
  document.getElementById("finalScore").textContent = score;

  let msg;
  if (score >= 34) msg = "🏆 Excelente! Você domina muito bem as vidrarias e suas funções.";
  else if (score >= 26) msg = "👏 Muito bom! Você já conhece bem os materiais de laboratório.";
  else if (score >= 18) msg = "👍 Bom trabalho! Vale revisar algumas funções e tentar novamente.";
  else msg = "📚 Continue estudando e tente novamente. A prática ajuda a fixar!";
  document.getElementById("message").textContent = msg;
}

function restartGame() {
  document.getElementById("result").classList.remove("active");
  startGame();
}
