let contacts = [];
function isValidPhone(phone) {

    return /^[0-9]{10}$/.test(phone);
}

function isValidEmail(email) {
    
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchContacts() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();  

        contacts = data; // store API data
        displayContacts(contacts);

    } catch (error) {
        console.error("Error fetching:", error);
    }
}

function displayContacts(contacts) {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    contacts.forEach(contact => {
        const li = document.createElement("li");

        const text = document.createElement("span");
text.textContent = `${contact.name} - ${contact.phone} - ${contact.email}`;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
            deleteContact(contact.id);
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => {
    editContact(contact.id, contact.name, contact.phone, contact.email);
});

        li.appendChild(text);
        li.appendChild(delBtn);
        li.appendChild(editBtn);

        list.appendChild(li);
    });
}
async function addContact() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

if (!name || !phone || !email) {
    return alert("All fields are required");
}

if (!isValidPhone(phone)) {
    return alert("Phone must be 10 digits");
}

if (!isValidEmail(email)) {
    return alert("Enter a valid email");
}   
 const newContact = {
    id: Date.now(),
    name,
    phone,
    email
};

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newContact)
        });

        // UI update
        contacts.push(newContact);
        displayContacts(contacts);

    } catch (error) {
        console.error("Error adding:", error);
    }
}

async function deleteContact(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        // UI update
        contacts = contacts.filter(c => c.id !== id);
        displayContacts(contacts);

    } catch (error) {
        console.error("Error deleting:", error);
    }
}

async function editContact(id, oldName, oldPhone, oldEmail) {
    const newName = prompt("Enter new name:", oldName);
    const newPhone = prompt("Enter new phone:", oldPhone);
    const newEmail = prompt("Enter new email:", oldEmail);

if (!newName || !newPhone || !newEmail) {
    return alert("All fields are required");
}

if (!isValidPhone(newPhone)) {
    return alert("Phone must be 10 digits");
}

if (!isValidEmail(newEmail)) {
    return alert("Enter a valid email");
}
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: newName,
                phone: newPhone,
                email: newEmail
            })
        });

        contacts = contacts.map(c =>
            c.id === id ? { ...c, name: newName, phone: newPhone, email: newEmail } : c
        );

        displayContacts(contacts);

    } catch (error) {
        console.error("Error updating:", error);
    }
}

fetchContacts();