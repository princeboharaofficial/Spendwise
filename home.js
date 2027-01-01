const expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function formatMoney(paisa) {
  return "Rs. " + (paisa / 100).toLocaleString("en-IN");
}

function formatDate(dateText) {
  const [year, month, day] = dateText.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  let suffix = "th";
  if (day % 10 === 1 && day !== 11) suffix = "st";
  else if (day % 10 === 2 && day !== 12) suffix = "nd";
  else if (day % 10 === 3 && day !== 13) suffix = "rd";

  return `${day}${suffix} ${months[month - 1]}, ${String(year).slice(-2)}`;
}

// ----- This month's total -----
const now = new Date();
const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

let monthTotal = 0;
for (const expense of expenses) {
  if (expense.date.startsWith(thisMonth)) {
    monthTotal = monthTotal + expense.amount;
  }
}

document.getElementById("month-total").textContent = formatMoney(monthTotal);
document.getElementById("month-summary").textContent =
  `Income: Rs. 0 · Balance: ${formatMoney(0 - monthTotal)}`;

// ----- Recent purchases list -----
const list = document.getElementById("recent-list");

if (expenses.length > 0) {
  document.getElementById("empty-message").hidden = true;
}

for (const expense of expenses) {
  const item = document.createElement("li");
  item.textContent = `${expense.name} - ${formatMoney(expense.amount)} - ${formatDate(expense.date)}`;
  list.append(item);
}