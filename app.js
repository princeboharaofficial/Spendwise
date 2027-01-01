// 1. Find the date input (its id in your HTML is "date")
const dateInput = document.getElementById("date");

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth() + 1;   // months start at 0, so add 1
const day = today.getDate();
dateInput.value = '${year}-${month}-${day}';
