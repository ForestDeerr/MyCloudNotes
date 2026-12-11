import {
  ref,
  remove,
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

export async function deleteMessage(db, id) {
  try {
    await remove(ref(db, `messages/${id}`));
  } catch (error) {
    console.error("Error deleting message:", error);
    alert("Не удалось удалить сообщение");
  }
}
