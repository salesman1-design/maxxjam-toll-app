function calculateToll() {
    var class1Trips = document.getElementById("class1").value;
    var class2Trips = document.getElementById("class2").value;
    var class3Trips = document.getElementById("class3").value;

    if (class1Trips === "" && class2Trips === "" && class3Trips === "") {
        document.getElementById("errorMessage").innerHTML =
            "Information must be entered for at least one class.";
        return;
    } else {
        document.getElementById("errorMessage").innerHTML = "";
    }

    class1Trips = class1Trips === "" ? 0 : parseInt(class1Trips);
    class2Trips = class2Trips === "" ? 0 : parseInt(class2Trips);
    class3Trips = class3Trips === "" ? 0 : parseInt(class3Trips);

    var rateClass1 = 200;
    var rateClass2 = 350;
    var rateClass3 = 600;

    var totalClass1 = class1Trips * rateClass1;
    var totalClass2 = class2Trips * rateClass2;
    var totalClass3 = class3Trips * rateClass3;

    var grossTotal = totalClass1 + totalClass2 + totalClass3;
    var tax = grossTotal * 0.15;
    var netRevenue = grossTotal + tax;

    document.getElementById("resultClass1").innerHTML =
        "Class 1 Total: $" + totalClass1.toFixed(2);

    document.getElementById("resultClass2").innerHTML =
        "Class 2 Total: $" + totalClass2.toFixed(2);

    document.getElementById("resultClass3").innerHTML =
        "Class 3 Total: $" + totalClass3.toFixed(2);

    document.getElementById("grossTotal").innerHTML =
        "Gross Total: $" + grossTotal.toFixed(2);

    document.getElementById("taxAmount").innerHTML =
        "Tax (15% GCT): $" + tax.toFixed(2);

    document.getElementById("netRevenue").innerHTML =
        "Net Revenue: $" + netRevenue.toFixed(2);
}

function clearFields() {
    document.getElementById("class1").value = "";
    document.getElementById("class2").value = "";
    document.getElementById("class3").value = "";

    document.getElementById("resultClass1").innerHTML = "";
    document.getElementById("resultClass2").innerHTML = "";
    document.getElementById("resultClass3").innerHTML = "";
    document.getElementById("grossTotal").innerHTML = "";
    document.getElementById("taxAmount").innerHTML = "";
    document.getElementById("netRevenue").innerHTML = "";
    document.getElementById("errorMessage").innerHTML = "";
}