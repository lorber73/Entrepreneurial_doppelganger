import { getUserMe, isLoggedIn } from "../javascript/shared.js";
import { initLanguage, setLanguage, t, updateTranslations } from "../javascript/i18n.js";

initLanguage()

const redirectToLogin = () => {
    window.location.href = "/login/";
    console.log("User is not logged in or login expired, redirecting to login page.")
}

if (!isLoggedIn()) {
    redirectToLogin()
}

const user = await getUserMe()

if (user == null) {
    redirectToLogin()
}

function setLang(lang) {
    const r = document.documentElement; r.setAttribute('lang', lang);
    document.querySelectorAll('.langtog button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'));
    console.log(lang)
    setLanguage(lang)
}

document.querySelectorAll('.langtog button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

const ZAPIER_WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/28103355/42pjrpo/";
const WS_URL = "wss://unternehmer-zwilling.smartfactorylab.ch/ws";

const chat = document.getElementById("chat");
const input = document.getElementById("input");
const debug = document.getElementById("debug");
const sendBtn = document.getElementById("sendBtn");

let socket;

function log(msg, type = "log") {
    const div = document.createElement("div");
    div.className = `log ${type}`;
    div.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    debug.appendChild(div);
    debug.scrollTop = debug.scrollHeight;
}

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = `msg ${type}`;
    div.textContent = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

function connectWebSocket() {
    socket = new WebSocket(WS_URL);

    socket.onopen = () => {
        log("WebSocket connected", "ok");

        setInterval(() => {
            if (socket.readyState === 1) {
                socket.send("ping");
            }
        }, 30000);
    };

    socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.type === "next_question") {
            currentQuestion = data.question;
            addMessage(currentQuestion, "bot");
            log("Received next question", "ok");
        }
    };

    socket.onerror = (e) => {
        log("WebSocket error", "err");
    };

    socket.onclose = () => {
        log("WebSocket disconnected", "warn");
    };
}

async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    const payload = {
        answer: text,
        timestamp: new Date().toISOString(),
        interview_id: 1,
        question: currentQuestion
    };

    try {
        log("Sending to Zapier...", "ok");
        log("Payload: " + JSON.stringify(payload));

        const res = await fetch(ZAPIER_WEBHOOK_URL, {
            method: "POST",
            body: JSON.stringify(payload)
        });

        log("Status: " + res.status);

        const responseText = await res.text();
        log("Response: " + responseText);

        log("Answer sent to Zapier", "ok");

    } catch (err) {
        log("Zapier request failed: " + err.message, "err");
        addMessage("Error sending answer", "bot");
    }
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
});

connectWebSocket();

log("App initialized", "ok");