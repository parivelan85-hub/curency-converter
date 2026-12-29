async function convertCurrency() {

    const amount = document.getElementById("amount").value;

    const fromCurrency =
        document.getElementById("fromCurrency").value;

    const toCurrency =
        document.getElementById("toCurrency").value;

    const result =
        document.getElementById("result");


    if (amount === "" || amount <= 0) {

        result.innerHTML =
            "Please enter a valid amount.";

        return;
    }


    result.innerHTML = "Loading...";


    try {

        const response = await fetch(
            `https://open.er-api.com/v6/latest/${fromCurrency}`
        );


        const data = await response.json();


        const rate =
            data.rates[toCurrency];


        const convertedAmount =
            amount * rate;


        result.innerHTML =
            `${amount} ${fromCurrency} = 
             ${convertedAmount.toFixed(2)} ${toCurrency}`;

    }

    catch (error) {

        result.innerHTML =
            "Unable to get exchange rate.";

        console.error(error);
    }
}