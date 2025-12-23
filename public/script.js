let currentModule = null;
let sessionId = Date.now(); // agora é let, para poder resetar
const moduleDescriptions = {
  symptoms: "Analyze your symptoms",
  prevention: "Prevention guidance",
  nutrition: "Nutrition advice",
  recommendations: "Medical recommendations"
};

function addMessage(type, text) {
  const chat = document.getElementById("chat");
  chat.innerHTML += `<div class="msg ${type}">${text}</div>`;
  chat.scrollTop = chat.scrollHeight;
}

function selectModule(module) {
  currentModule = module;
  document.getElementById("module-description").innerText = moduleDescriptions[module];
  addMessage("bot", `Module selected: ${module}`);
}

async function send() {
  if (!currentModule) {
    alert("Please select a module first.");
    return;
  }

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const location = document.getElementById("location").value;
  const question = document.getElementById("question").value;

  if (!question) return;

  addMessage("user", question);
  addMessage("bot", "Thinking...");

  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        module: currentModule,
        question,
        patient: { name, age, location },
        sessionId
      })
    });

    const data = await response.json();
    document.querySelector(".msg.bot:last-child").innerText = data.answer;

    if (data.emergency) {
      addMessage("bot", "⚠️ Emergency detected. Seek immediate medical help.");
    }

    if (data.hospitals?.length) {
      addMessage("bot", "<b>Nearest hospitals:</b><br>" + data.hospitals.map(h => h.name).join("<br>"));
    }
  } catch (err) {
    document.querySelector(".msg.bot:last-child").innerText = "Error: " + err.message;
  }

  document.getElementById("question").value = "";
}

// --- NOVA FUNÇÃO: Delete / Reset ---
function resetChat() {
  // Limpa chat
  document.getElementById("chat").innerHTML = "";

  // Limpa campos
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("location").value = "";
  document.getElementById("question").value = "";

  // Reseta módulo selecionado
  currentModule = null;
  addMessage("bot", "✅ Chat reset. Please select a module to start a new diagnosis.");

  // Novo sessionId
  sessionId = Date.now();
}
