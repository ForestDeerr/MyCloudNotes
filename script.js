import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
  getDatabase,
  ref,
  push,
  remove,
  onValue,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

import { createMessageContent } from "./src/createMessageContent.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZ9Junu3rNOs1KxFUJiCgJcEriyPKxla8",
  authDomain: "mycloudnotes-17fcc.firebaseapp.com",
  projectId: "mycloudnotes-17fcc",
  storageBucket: "mycloudnotes-17fcc.firebasestorage.app",
  messagingSenderId: "731190502814",
  appId: "1:731190502814:web:0ffc2584fe864716e9e28f",
  measurementId: "G-VM14FKE8LC",

  databaseURL:
    "https://mycloudnotes-17fcc-default-rtdb.europe-west1.firebasedatabase.app",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Messages reference
const messagesRef = ref(db, "messages");

// DOM elements
const messageForm = document.querySelector("#message-form");
const messageInput = document.querySelector("#message-input");
const messagesList = document.querySelector("#messages-list");

// Add message
messageForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (!text) {
    return;
  }

  try {
    await push(messagesRef, {
      text,
      createdAt: serverTimestamp(),
    });

    messageInput.value = "";
  } catch (error) {
    console.error("Error adding message:", error);
    alert("Не удалось отправить сообщение");
  }
});

// Delete message
async function deleteMessage(id) {
  try {
    await remove(ref(db, `messages/${id}`));
  } catch (error) {
    console.error("Error deleting message:", error);
    alert("Не удалось удалить сообщение");
  }
}

// Render messages
function renderMessages(messages) {
  messagesList.replaceChildren();

  messages.forEach((message) => {
    const messageElement = document.createElement("article");
    messageElement.classList.add("message");

    const textElement = document.createElement("div");
    textElement.classList.add("message-text");
    textElement.append(createMessageContent(message.text));

    const footer = document.createElement("div");
    footer.classList.add("message-footer");

    const dateElement = document.createElement("span");

    dateElement.textContent = message.createdAt
      ? new Date(message.createdAt).toLocaleString("ru-RU")
      : "Отправляется...";

    const actions = document.createElement("div");
    actions.classList.add("message-actions");

    const copyButton = document.createElement("button");
    copyButton.classList.add("copy-button");
    copyButton.textContent = "Копировать";

    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(message.text);

        copyButton.textContent = "Скопировано";

        setTimeout(() => {
          copyButton.textContent = "Копировать";
        }, 1500);
      } catch (error) {
        console.error("Ошибка копирования:", error);
        alert("Не удалось скопировать сообщение");
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "Удалить";

    deleteButton.addEventListener("click", () => {
      deleteMessage(message.id);
    });

    actions.append(copyButton, deleteButton);
    footer.append(dateElement, actions);
    messageElement.append(textElement, footer);
    messagesList.append(messageElement);
  });
}

// Listen for messages updates
onValue(
  messagesRef,
  (snapshot) => {
    const messages = [];

    snapshot.forEach((childSnapshot) => {
      messages.push({
        id: childSnapshot.key,
        ...childSnapshot.val(),
      });
    });

    messages.sort((a, b) => b.createdAt - a.createdAt);

    renderMessages(messages);
  },
  (error) => {
    console.error("Error loading messages:", error);
    messagesList.textContent = "Не удалось загрузить сообщения";
  },
);
