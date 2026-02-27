const input = document.querySelector(".input");
const button = document.querySelector(".button");
const list = document.querySelector(".task-display");

button.addEventListener("click", function () {

    const value = input.value.trim();

    if (value === "") {
        alert("Please enter something");
        return;
    }

    const li = document.createElement("li");
    li.textContent = value;

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";

    delBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        li.remove();
    });

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    li.appendChild(delBtn);
    list.appendChild(li);
    input.value = "";
});