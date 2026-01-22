 function ck() {
            let pounds = parseFloat(document.getElementById('ek').value);
            let resultElement = document.getElementById('result');
            if (isNaN(pounds)) {
                resultElement.innerText = "Please enter a valid number!";
                return;
            }
            let kg = Math.round(pounds * 0.45 * 100) / 100;
            resultElement.innerText = `${pounds} pounds = ${kg} kilograms`;
        }