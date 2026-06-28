


let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const optionDrop = document.getElementById("category");
const list = document.getElementById("list")
expenses.forEach(object => {
    let expense = document.createElement("li");
    expense.textContent = object.name + " | " + object.amount + " | " + object.category;
    list.appendChild(expense);
});
document.getElementById("btn").addEventListener("click", () => {
    let object = {
        name: nameInput.value,
        amount: amountInput.value,
        category: optionDrop.value
    };
    alert(object.name + " | " + object.amount + " | " + object.category);
    expenses.push(object);
    nameInput.value = "";
    amountInput.value = "";
    optionDrop.value = "Food";
    let expense = document.createElement("li");
    expense.textContent = object.name + " | " + object.amount + " | " + object.category;
    list.appendChild(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));
})