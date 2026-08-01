import { classify } from "./engine.js";

const knowledge = await fetch("../knowledge-base/sample-faq.json").then(r => r.json());
const $ = id => document.getElementById(id);
const messages = $("messages");

function addMessage(text, role) {
  const node = document.createElement("div");
  node.className = `message ${role}`;
  node.textContent = text;
  messages.append(node);
  messages.scrollTop = messages.scrollHeight;
}

function handoff(reason = "用户主动请求") {
  $("risk").textContent = "需人工处理";
  $("risk").className = "risk danger";
  $("caseStatus").textContent = "等待人工接管";
  $("ticket").className = "ticket";
  $("ticket").textContent = `工单 #CS-018 已创建｜原因：${reason}`;
  addMessage("这个问题需要人工同事确认。我已经保留当前对话并创建工单，请稍候。", "bot");
}

function ask(question) {
  if (!question.trim()) return;
  addMessage(question, "user");
  const result = classify(question, knowledge);
  $("intent").textContent = result.intent;
  if (result.type === "handoff") return handoff(result.reason);
  $("risk").textContent = "低风险";
  $("risk").className = "risk safe";
  $("source").textContent = result.source;
  addMessage(result.answer, "bot");
}

$("chatForm").addEventListener("submit", event => { event.preventDefault(); ask($("question").value); $("question").value = ""; });
$("handoff").addEventListener("click", () => handoff());
document.querySelectorAll("[data-q]").forEach(button => button.addEventListener("click", () => ask(button.dataset.q)));
