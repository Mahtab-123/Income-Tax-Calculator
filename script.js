const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const income = document.getElementById("income");
    let amount = Number(income.value);
    let totalTax = 0;

    if (!amount || amount < 0) {
        alert("Enter valid income");
        return;
    }

    if (amount <= 1200000) {
        totalTax = 0;
    } 
    else if (amount <= 1600000) {
        totalTax = (amount - 1200000) * 0.15;
    } 
    else if (amount <= 2000000) {
        totalTax = (400000 * 0.15) + (amount - 1600000) * 0.20;
    } 
    else if (amount <= 2400000) {
        totalTax = (400000 * 0.15) + (400000 * 0.20) + (amount - 2000000) * 0.25;
    } 
    else {
        totalTax = (400000 * 0.15) + (400000 * 0.20) + (400000 * 0.25) + (amount - 2400000) * 0.30;
    }

    document.querySelector("h2").textContent = `Total Tax: ₹${totalTax.toFixed(2)}`;
    form.reset();
});