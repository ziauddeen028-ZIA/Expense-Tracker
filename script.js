let balanceAmnt = document.getElementById("balance");
let incomeAmnt = document.getElementById("inc-amnt");
let expenseAmnt = document.getElementById("exp-amnt");
let description = document.getElementById("desc");
let amount = document.getElementById("amount");
let form = document.getElementById("form");
let transList = document.getElementById("trans");

/*let dummyData = [
    { id: 1, description: "Flower", amount: -20 },
    { id: 2, description: "Salary", amount: 35000 },
    { id: 3, description: "Pen", amount: -10 },
    { id: 4, description: "Shoes", amount: 120 },
    { id: 5, description: "Coffee", amount: -5 },
    { id: 6, description: "Laptop", amount: 950 }

];

let transaction = dummyData;
*/

let localStorageTrans = JSON.parse(localStorage.getItem("Transactions"));

let transaction = localStorage.getItem("Transactions") !== null ? localStorageTrans : [];


function loadTransactionData(transaction) {
    let sign = transaction.amount < 0 ? "-" : "+";
    //console.log(sign);
    let list = document.createElement("li");
    if (transaction.amount < 0) {
        list.setAttribute("class", "exp");
    } else {
        list.setAttribute("class", "inc");
    }
    list.innerHTML = `${transaction.description} <span>${sign} ${Math.abs(transaction.amount)}  </span><button class="btn-del">x</button>
    <button class="btn-del" onclick="removeList(${transaction.id})">x</button>
    `
    transList.append(list);
}

function updateAmount() {
    let amounts = transaction.map((t) => t.amount);
    let total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    balanceAmnt.innerHTML = ` ₹ ${total}`;

    let income = amounts
        .filter((item) => item > 0)
        .reduce((acc, item) => (acc += item), 0).toFixed(2);
    incomeAmnt.innerHTML = ` ₹ ${income}`;

    let expense = amounts
        .filter((item) => item < 0)
        .reduce((acc, item) => (acc += item), 0).toFixed(2);
    expenseAmnt.innerHTML = ` ₹ ${Math.abs(expense)}`;


}

function removeList(id) {
    if (confirm("Are you sure to delete transaction?")) {
        transaction = transaction.filter((t) => t.id != id);
        config();
        updateLocalStorage();

    } else {
        return;
    }
}

function addTransaction(e) {
    e.preventDefault();
    if (description.value.trim() == "" || amount.value.trim() == "") {
        alert("Please Enter Description & Amount....!");
    }
    else {
        let transactionItem = {
            id: uniqueId(),
            description: description.value.trim(),
            amount: +amount.value.trim()
        }

        transaction.push(transactionItem);
        loadTransactionData(transactionItem);

        updateAmount();
        description.value = "";
        amount.value = "";
        updateLocalStorage();
    }
}


form.addEventListener("submit", addTransaction);

transaction.forEach(loadTransactionData);


function config() {
    transList.innerHTML = "";
    transaction.forEach(loadTransactionData);
    updateAmount();

}


window.addEventListener("load", function () {
    config();
});

function updateLocalStorage() {
    localStorage.setItem("Transactions", JSON.stringify(transaction));
}

function uniqueId(){
    return Math.floor(Math.random()*1000);
}