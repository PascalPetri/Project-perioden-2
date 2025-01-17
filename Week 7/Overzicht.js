// Initialize variables
let totalInvestment = 0;
let cryptoBalances = {
    bitcoin: 0,
    ethereum: 0,
    litecoin: 0
};

// Function to update the total investment displayed
function updateInvestment(amount) {
    totalInvestment += amount;
    document.getElementById('totalInvestment').innerText = `Totaal Geïnvesteerd: €${totalInvestment.toFixed(2)}`;
}

// Function to update the crypto balances displayed
function updateCryptoAmount(crypto, amount) {
    cryptoBalances[crypto] += amount;
    document.getElementById(`${crypto}Amount`).innerText = `Aantal: ${cryptoBalances[crypto].toFixed(4)}`;
}

// Fetch the latest prices from CoinGecko API
function fetchCryptoPrices() {
    const url = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,litecoin&vs_currencies=eur';

    fetch(url)
        .then(response => response.json()) // Parse the JSON response
        .then(data => {
            // Extract the prices for Bitcoin, Ethereum, and Litecoin in EUR
            const bitcoinPrice = data.bitcoin.eur;
            const ethereumPrice = data.ethereum.eur;
            const litecoinPrice = data.litecoin.eur;

            // Update the displayed prices
            document.getElementById('bitcoinPrice').innerText = `€${bitcoinPrice.toFixed(2)}`;
            document.getElementById('ethereumPrice').innerText = `€${ethereumPrice.toFixed(2)}`;
            document.getElementById('litecoinPrice').innerText = `€${litecoinPrice.toFixed(2)}`;
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            alert('Er is een fout opgetreden bij het ophalen van de cryptocurrency-prijzen');
        });
}

// Buy function
function buyCrypto() {
    const cryptoSelect = document.getElementById('cryptoSelect').value;
    const cryptoAmount = parseFloat(document.getElementById('cryptoAmount').value);

    if (isNaN(cryptoAmount) || cryptoAmount <= 0) {
        alert('Voer een geldig bedrag in');
        return;
    }

    // Get the current price of the selected cryptocurrency
    let cryptoPrice;
    switch (cryptoSelect) {
        case 'bitcoin':
            cryptoPrice = parseFloat(document.getElementById('bitcoinPrice').innerText.replace('€', ''));
            break;
        case 'ethereum':
            cryptoPrice = parseFloat(document.getElementById('ethereumPrice').innerText.replace('€', ''));
            break;
        case 'litecoin':
            cryptoPrice = parseFloat(document.getElementById('litecoinPrice').innerText.replace('€', ''));
            break;
        default:
            alert('Selecteer een cryptovaluta');
            return;
    }

    const investmentValue = cryptoAmount * cryptoPrice;
    updateInvestment(investmentValue);
    updateCryptoAmount(cryptoSelect, cryptoAmount);

    document.getElementById('investmentInfo').innerText = `Je hebt €${investmentValue.toFixed(2)} geïnvesteerd in ${cryptoAmount.toFixed(4)} ${cryptoSelect.charAt(0).toUpperCase() + cryptoSelect.slice(1)}.`;
}

// Sell function
function sellCrypto() {
    const cryptoSelect = document.getElementById('cryptoSelect').value;
    const cryptoAmount = parseFloat(document.getElementById('cryptoAmount').value);

    if (isNaN(cryptoAmount) || cryptoAmount <= 0) {
        alert('Voer een geldig bedrag in');
        return;
    }

    // Check if the user has enough crypto to sell
    if (cryptoBalances[cryptoSelect] < cryptoAmount) {
        alert('Je hebt niet genoeg van deze cryptovaluta om te verkopen');
        return;
    }

    // Get the current price of the selected cryptocurrency
    let cryptoPrice;
    switch (cryptoSelect) {
        case 'bitcoin':
            cryptoPrice = parseFloat(document.getElementById('bitcoinPrice').innerText.replace('€', ''));
            break;
        case 'ethereum':
            cryptoPrice = parseFloat(document.getElementById('ethereumPrice').innerText.replace('€', ''));
            break;
        case 'litecoin':
            cryptoPrice = parseFloat(document.getElementById('litecoinPrice').innerText.replace('€', ''));
            break;
        default:
            alert('Selecteer een cryptovaluta');
            return;
    }

    const investmentValue = cryptoAmount * cryptoPrice;
    updateInvestment(-investmentValue);
    updateCryptoAmount(cryptoSelect, -cryptoAmount);

    document.getElementById('investmentInfo').innerText = `Je hebt €${investmentValue.toFixed(2)} verkocht, wat overeenkomt met ${cryptoAmount.toFixed(4)} ${cryptoSelect.charAt(0).toUpperCase() + cryptoSelect.slice(1)}.`;
}

// Fetch prices when the page loads
window.onload = fetchCryptoPrices;
