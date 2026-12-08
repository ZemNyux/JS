// Проект JS9: простий додаток "Заметки" на чистому JavaScript
// Демонструє роботу з DOM-подіями та localStorage

const STORAGE_KEY = "js9_notes";

const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const notesList = document.getElementById("notesList");
const statusEl = document.getElementById("status");

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = loadNotes();
  notesList.innerHTML = "";
  if (notes.length === 0) {
    notesList.innerHTML = "<li><i>Заметок поки немає</i></li>";
    return;
  }
  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.textContent = note;
    const del = document.createElement("button");
    del.textContent = "x";
    del.style.marginLeft = "8px";
    del.addEventListener("click", () => {
      const current = loadNotes();
      current.splice(index, 1);
      saveNotes(current);
      renderNotes();
    });
    li.appendChild(del);
    notesList.appendChild(li);
  });
}

saveBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (!text) {
    statusEl.textContent = "Введіть текст заметки!";
    statusEl.style.color = "#ef4444";
    return;
  }
  const notes = loadNotes();
  notes.push(text);
  saveNotes(notes);
  noteInput.value = "";
  statusEl.textContent = "Заметку збережено \u2713";
  statusEl.style.color = "#10b981";
  renderNotes();
});

clearBtn.addEventListener("click", () => {
  saveNotes([]);
  renderNotes();
  statusEl.textContent = "Усі заметки видалено";
  statusEl.style.color = "#f59e0b";
});

renderNotes();
