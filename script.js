let contacts = [];

// Add Contact
function addContact() {
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (name === "" || phone === "") {
    alert("Please enter both name and phone!");
    return;
  }

  const contact = { name, phone };
  contacts.push(contact);
  displayContacts();
  
  document.getElementById('name').value = "";
  document.getElementById('phone').value = "";
}

// Display Contacts
function displayContacts() {
  const list = document.getElementById('contact-list');
  list.innerHTML = "";

  contacts.forEach((contact, index) => {
    list.innerHTML += `
      <div class="contact">
        <span>${contact.name} - ${contact.phone}</span>
        <span>
          <button onclick="editContact(${index})">Edit</button>
          <button onclick="deleteContact(${index})">Delete</button>
        </span>
      </div>
    `;
  });
}

// Edit Contact
function editContact(index) {
  const newName = prompt("Enter new name:", contacts[index].name);
  const newPhone = prompt("Enter new phone:", contacts[index].phone);

  if (newName && newPhone) {
    contacts[index].name = newName;
    contacts[index].phone = newPhone;
    displayContacts();
  }
}

// Delete Contact
function deleteContact(index) {
  contacts.splice(index, 1);
  displayContacts();
}

// Search Contact
function searchContact() {
  const query = document.getElementById('search').value.toLowerCase();
  const filtered = contacts.filter(c => 
    c.name.toLowerCase().includes(query) || c.phone.includes(query)
  );

  const list = document.getElementById('contact-list');
  list.innerHTML = "";

  filtered.forEach((contact, index) => {
    list.innerHTML += `
      <div class="contact">
        <span>${contact.name} - ${contact.phone}</span>
      </div>
    `;
  });
}
