
function calculateEMI() {

    
    let amount = Number(document.getElementById("amount").value);
    let rate = Number(document.getElementById("rate").value);
    let tenure = Number(document.getElementById("tenure").value);

    let error = document.getElementById("error");
    let result = document.getElementById("result");

    error.innerText = "";
    result.style.display = "none";

    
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

    
    let monthlyRate = rate / (12 * 100);

    // Convert years into months
    let months = tenure * 12;

    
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

    
    let totalPayment = emi * months;
    let totalInterest = totalPayment - amount;

    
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
