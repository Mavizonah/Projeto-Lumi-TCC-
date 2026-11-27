
/* Interações do painel da Lumi */

const chatPanel = document.getElementById("chat-panel");
const closeChatButton = document.getElementById("close-chat");
const chatOpenButtons = document.querySelectorAll(".chat-open-button");
const userMessageInput = document.getElementById("user-message");

/* Abrir a conversa */

function openChat() {
    chatPanel.classList.add("open");

    userMessageInput.focus();
}

/* Fechar a conversa */

function closeChat() {
    chatPanel.classList.remove("open");
}

/* Botões que abrem o chat */

chatOpenButtons.forEach((button) => {
    button.addEventListener("click", openChat);
});

/* Botão que fecha o chat */

closeChatButton.addEventListener("click", closeChat);

/* Fechar a conversa com a tecla Escape */

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeChat();
    }
});