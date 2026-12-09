
function calculateEMI() {

    // Get input values
    let amount = Number(document.getElementById("amount").value);
    let rate = Number(document.getElementById("rate").value);
    let tenure = Number(document.getElementById("tenure").value);

    let error = document.getElementById("error");
    let result = document.getElementById("result");

    error.innerText = "";
    result.style.display = "none";

    // Validate inputs
    if (
        amount <= 0 ||
        document.getElementById("amount").value === "" ||
        rate < 0 ||
        document.getElementById("rate").value === "" ||
        tenure <= 0 ||
        document.getElementById("tenure").value === ""
    ) {
        error.innerText = "Please enter valid details.";
        return;
    }

    // Monthly interest rate
    let monthlyRate = rate / (12 * 100);

    // Convert years into months
    let months = tenure * 12;

    // Calculate EMI
    let emi;

    if (monthlyRate === 0) {
        emi = amount / months;
    } else {
        emi = (
            amount * monthlyRate *
            Math.pow(1 + monthlyRate, months)
        ) / (
            Math.pow(1 + monthlyRate, months) - 1
        );
    }

    // Calculate total payment and interest
    let totalPayment = emi * months;
    let totalInterest = totalPayment - amount;

    // Display results
    document.getElementById("emi").innerText =
        "₹" + emi.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });

    document.getElementById("totalPayment").innerText =
        "Total Payment: ₹" +
        totalPayment.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });

    document.getElementById("totalInterest").innerText =
        "Total Interest: ₹" +
        totalInterest.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });

    result.style.display = "block";
}
