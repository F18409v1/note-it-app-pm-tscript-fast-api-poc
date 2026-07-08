interface Note {
  id: number;
  title: string;
  message: string;
}

const apiUrl = "http://127.0.0.1:8000";

async function loadNotes(): Promise<void> {
  const response = await fetch(`${apiUrl}/notes`);

  if (!response.ok) {
    throw new Error("Failed to load notes");
  }

  const notes: Note[] = await response.json();
  renderNotes(notes);
}

function renderNotes(notes: Note[]): void {
  const notesList = document.getElementById("notesList");

  if (!notesList) {
    return;
  }

  notesList.innerHTML = "";

  notes.forEach((note) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${note.title}</strong>: ${note.message}`;
    notesList.appendChild(li);
  });
}

async function createNote(title: string, message: string): Promise<void> {
  const response = await fetch(`${apiUrl}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, message }),
  });

  if (!response.ok) {
    throw new Error("Failed to create note");
  }

  const form = document.getElementById("noteForm") as HTMLFormElement | null;
  if (form) {
    form.reset();
  }

  await loadNotes();
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("noteForm") as HTMLFormElement | null;

  if (!form) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const titleInput = document.getElementById("title") as HTMLInputElement | null;
    const messageInput = document.getElementById("message") as HTMLTextAreaElement | null;

    if (!titleInput || !messageInput) {
      return;
    }

    const title = titleInput.value.trim();
    const message = messageInput.value.trim();

    if (!title || !message) {
      alert("Please enter both fields");
      return;
    }

    await createNote(title, message);
  });

  void loadNotes();
});