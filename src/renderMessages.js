import { createMessageContent } from "./createMessageContent.js";
import { deleteMessage } from "./deleteMessage.js";
import { editMessage } from "./editMessage.js";

const messagesList = document.querySelector("#messages-list");

export function renderMessages(db, messages) {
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

    // Copy button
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
        console.error("Error copying message:", error);
        alert("Не удалось скопировать сообщение");
      }
    });

    // Edit button
    const editButton = document.createElement("button");
    editButton.classList.add("edit-button");
    editButton.textContent = "Изменить";

    editButton.addEventListener("click", () => {
      const textarea = document.createElement("textarea");
      textarea.value = message.text;
      textarea.classList.add("message-input");
      textarea.style.width = "100%";
      textarea.style.minHeight = "100px";

      const saveButton = document.createElement("button");
      saveButton.classList.add("copy-button");
      saveButton.textContent = "Сохранить";

      saveButton.addEventListener("click", async () => {
        const newText = textarea.value.trim();

        if (!newText) {
          alert("Сообщение не может быть пустым");
          return;
        }

        if (newText === message.text) {
          renderMessages(db, messages);
          return;
        }

        saveButton.disabled = true;

        const success = await editMessage(db, message.id, newText);

        if (!success) {
          saveButton.disabled = false;
        }
      });

      const cancelButton = document.createElement("button");
      cancelButton.classList.add("delete-button");
      cancelButton.textContent = "Отмена";

      cancelButton.addEventListener("click", () => {
        renderMessages(db, messages);
      });

      textElement.replaceChildren(textarea);
      actions.replaceChildren(saveButton, cancelButton);
      textarea.focus();
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "Удалить";

    deleteButton.addEventListener("click", () => {
      deleteMessage(db, message.id);
    });

    actions.append(copyButton, editButton, deleteButton);
    footer.append(dateElement, actions);
    messageElement.append(textElement, footer);
    messagesList.append(messageElement);
  });
}
