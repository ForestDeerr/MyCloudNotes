import {
  ref,
  update,
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

export async function editMessage(db, id, text) {
  try {
    await update(ref(db, `messages/${id}`), {
      text,
      updatedAt: Date.now(),
    });

    return true;
  } catch (error) {
    console.error("Error updating message:", error);
    alert("Не удалось сохранить изменения");

    return false;
  }
}
