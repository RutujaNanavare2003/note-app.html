let notes = JSON.parse(localStorage.getItem("notes")) || [];
let timer;

// Save notes
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Add Note
function addNote() {
  let title = document.getElementById("title").value;
  let desc = document.getElementById("desc").value;

  if (title === "" || desc === "") {
    alert("Please fill all fields");
    return;
  }

  let note = {
    id: Date.now(),
    title: title,
    desc: desc
  };

  notes.unshift(note); // latest first
  saveNotes();
  displayNotes();

  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
}

// Highlight search
function highlight(text, query) {
  if (!query) return text;
  let regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

// Display Notes
function displayNotes(search = "") {
  let notesDiv = document.getElementById("notes");
  notesDiv.innerHTML = "";

  notes
    .filter(note => {
      let q = search.toLowerCase();
      return (
        note.title.toLowerCase().includes(q) ||
        note.desc.toLowerCase().includes(q)
      );
    })
    .forEach(note => {
      notesDiv.innerHTML += `
        <div class="note">
          <h3>${highlight(note.title, search)}</h3>
          <p>${highlight(note.desc, search)}</p>
        </div>
      `;
    });
}

// Debounce search
function debounceSearch() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    let search = document.getElementById("search").value;
    displayNotes(search);
  }, 300);
}

// Load on start
displayNotes();