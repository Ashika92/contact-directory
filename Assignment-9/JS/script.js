let contacts = [];
let editIndex = -1; // New variable to track which contact is being edited

// Fetch contacts from local JSON file
async function fetchContacts() {
  try {
    const res = await fetch("../data/contacts.json");
    if (!res.ok) throw new Error("Failed to load contacts");
    contacts = await res.json();
    displayContacts(contacts);
  } catch (error) {
    showMessage(error.message);
  }
}

// Display contacts
function displayContacts(list) {
  const contactList = document.getElementById("contactList");
  contactList.innerHTML = "";

  if (list.length === 0) {
    contactList.innerHTML = "<li>No contacts found.</li>";
    return;
  }

  list.forEach((contact, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${contact.name} - ${contact.phone}</span>
      <div>
        <button class="edit-btn" onclick="editContact(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteContact(${index})">Delete</button>
      </div>
    `;
    contactList.appendChild(li);
  });
}

// Add or Update contact
document.getElementById("addBtn").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    showMessage("Please fill in both fields!");
    return;
  }

  // If we are editing an existing contact
  if (editIndex !== -1) {
    contacts[editIndex] = { name, phone };
    editIndex = -1;
    document.getElementById("addBtn").textContent = "Add Contact";
    showMessage("Contact updated successfully!", "green");
  } else {
    // Otherwise, add a new contact
    contacts.push({ name, phone });
    showMessage("Contact added successfully!", "green");
  }

  displayContacts(contacts);
  clearInputs();
});

// Edit contact (fill inputs with selected contact)
function editContact(index)  {
  const contact = contacts[index];
  document.getElementById("name").value = contact.name;
  document.getElementById("phone").value = contact.phone;
  document.getElementById("addBtn").textContent = "Update";
  editIndex = index;
}

// Delete contact
function deleteContact(index) {
  contacts.splice(index, 1);
  displayContacts(contacts);
  showMessage("Contact deleted successfully!", "green");
}

// Search contact
document.getElementById("search").addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(keyword) ||
      c.phone.includes(keyword)
  );
  displayContacts(filtered);
});

// Utility functions
function showMessage(msg, color = "red") {
  const message = document.getElementById("message");
  message.style.color = color;
  message.textContent = msg;
  setTimeout(() => (message.textContent = ""), 2000);
}

function clearInputs() {
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

// Initialize app
fetchContacts();
