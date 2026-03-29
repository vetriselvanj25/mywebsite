// Typing Effect
const text = "Welcome to My Innovation Space 🚀";
let i = 0;

function typingEffect() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 50);
    }
}
typingEffect();

// Store updates
let updates = JSON.parse(localStorage.getItem("updates")) || [];

function displayUpdates() {
    const list = document.getElementById("updateList");
    list.innerHTML = "";

    updates.forEach((update, index) => {
        const div = document.createElement("div");
        div.innerHTML = `
      ${update}
      <br>
      <button onclick="deleteUpdate(${index})">Delete</button>
    `;
        list.appendChild(div);
    });
}

function addUpdate() {
    const input = document.getElementById("updateInput");
    if (input.value.trim() !== "") {
        updates.push(input.value);
        localStorage.setItem("updates", JSON.stringify(updates));
        input.value = "";
        displayUpdates();
    }
}

function deleteUpdate(index) {
    updates.splice(index, 1);
    localStorage.setItem("updates", JSON.stringify(updates));
    displayUpdates();
}

displayUpdates();