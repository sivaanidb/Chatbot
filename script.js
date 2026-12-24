const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const chatMessages = document.getElementById('chat-messages');

const GROQ_API_KEY = "Enter your API Key here";
const MODEL = "openai/gpt-oss-20b";

async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage("You", text, "user-message");
    userInput.value = "";

    try {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [
                    { role: "system", content: "Be empathetic, concise, and helpful." },
                    { role: "user", content: text }
                ]
            })
        });

        const data = await res.json();

        if (!res.ok) {
            const msg = data?.error?.message || `HTTP ${res.status}`;
            addMessage("Chatbot", `Error: ${msg}`, "bot-message");
            return;
        }

        const reply = data.choices?.[0]?.message?.content ?? "(empty reply)";
        addMessage("Chatbot", reply, "bot-message");
    } catch (err) {
        console.error(err);
        addMessage("Chatbot", `Network error: ${err.message}`, "bot-message");
    }
}

function addMessage(sender, text, type) {
    const div = document.createElement('div');
    div.classList.add('message', type);
    div.innerHTML = `<i>${sender}</i><br><b></b>`;
    div.querySelector('b').textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendButton.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});