const input = document.getElementById("promptInput");
const conversation = document.getElementById("conversation");
const welcome = document.getElementById("welcome");
const modeName = document.getElementById("modeName");
const sidebar = document.getElementById("sidebar");
const toast = document.getElementById("toast");
let currentMode = "Brain";

const demoReplies = {
  Brain: "I can help you break that idea into clear steps. In this prototype, I can demonstrate planning, outlining and structured thinking. The live AI engine will be connected in a later development phase.",
  Create: "Let's shape that into a creative brief. We can define the audience, style, format and deliverables first. Image and video generation will be connected as separate services in a later phase.",
  Build: "Let's turn this into a product plan. First define the users, core features, screens and data needed. Then we can create a working web or app prototype and test it.",
  Research: "A useful research workflow starts with a focused question, credible sources, cross-checking and a short evidence-based summary. Live web research is not connected in this prototype.",
  Agents: "An AI Agent needs a goal, approved tools, clear permissions and a review step. This demo can outline the workflow; it does not run background tasks or control your device.",
  Verify: "Verification should check whether each requirement was met, what evidence supports the result and what remains uncertain. This prototype demonstrates the concept only."
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}
function addMessage(text, role) {
  const row = document.createElement("div");
  row.className = `message ${role}`;
  if (role === "assistant") {
    const avatar = document.createElement("div");
    avatar.className = "mini-avatar";
    avatar.textContent = "N";
    row.appendChild(avatar);
  }
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.appendChild(bubble);
  conversation.appendChild(row);
  row.scrollIntoView({behavior:"smooth", block:"nearest"});
}
function sendMessage(prefill) {
  const message = (prefill ?? input.value).trim();
  if (!message) return;
  welcome.style.display = "none";
  addMessage(message, "user");
  input.value = "";
  const reply = demoReplies[currentMode] || demoReplies.Brain;
  setTimeout(() => addMessage(reply, "assistant"), 450);
}
document.getElementById("sendBtn").addEventListener("click", () => sendMessage());
input.addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
});
document.getElementById("newChat").addEventListener("click", () => {
  conversation.innerHTML = "";
  welcome.style.display = "";
  input.value = "";
  sidebar.classList.remove("open");
});
document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  currentMode = button.dataset.mode;
  modeName.textContent = currentMode === "Brain" ? "AI Brain" : currentMode;
  sidebar.classList.remove("open");
  showToast(`${currentMode} workspace selected`);
}));
document.querySelectorAll(".quick-card").forEach(button => button.addEventListener("click", () => {
  if (button.dataset.mode) {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.mode === button.dataset.mode));
    currentMode = button.dataset.mode;
    modeName.textContent = currentMode;
  }
  sendMessage(button.dataset.prompt);
}));
document.getElementById("menuBtn").addEventListener("click", () => sidebar.classList.toggle("open"));
document.getElementById("aboutBtn").addEventListener("click", () => showToast("NEXORA AI — early interactive UI prototype"));
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
