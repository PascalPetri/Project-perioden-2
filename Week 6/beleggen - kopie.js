let balance = 1000; // Start saldo
let portfolio = {
    techcorp: 0,
    apple: 0,
    bitcoin: 0,
    ethereum: 0,
};

const productOptions = {
    aandelen: ["TechCorp (TCO)", "Apple (AAPL)", "Microsoft (MSFT)", "Tesla (TSLA)", "Amazon (AMZN)"],
    crypto: ["Bitcoin (BTC)", "Ethereum (ETH)", "Dogecoin (DOGE)", "Solana (SOL)", "Litecoin (LTC)"]
};


const fromWallet = document.getElementById("fromWallet");
const toWallet = document.getElementById("toWallet");
const saldoElement = document.getElementById("saldo");
const priceElement = document.getElementById("price");
const inPossessionElement = document.getElementById("inPossession");
const investmentInfoElement = document.getElementById("investmentInfo");

// Functie om opties te updaten
function updateProductOptions() {
    const selectedCategory = fromWallet.value;
    toWallet.innerHTML = "";
    productOptions[selectedCategory].forEach(product => {
        const option = document.createElement("option");
        option.value = product.toLowerCase();
        option.textContent = product;
        toWallet.appendChild(option);
    });
    updatePrice();
}

// Functie om een willekeurige prijs te genereren binnen een bereik
function getRandomPrice(min, max) {
    return (Math.random() * (max - min) + min).toFixed(2);
}

// Functie om de prijs te updaten
function updatePrice() {
    const minPrice = 100; // Minimale prijs
    const maxPrice = 500; // Maximale prijs
    const randomPrice = parseFloat(getRandomPrice(minPrice, maxPrice)); // Willekeurige prijs
    priceElement.textContent = `Huidige prijs: €${randomPrice.toFixed(2)}`;
    const selectedProduct = toWallet.value;
    inPossessionElement.textContent = `In bezit: ${portfolio[selectedProduct] || 0} eenheden`;
}

// Stel een interval in om de prijs elke 10 seconden te updaten
setInterval(updatePrice, 10000);

// Functie om saldo en portfolio bij te werken
function updateBalanceAndPortfolio(action) {
    const amount = parseFloat(document.getElementById("amount").value);
    const selectedProduct = toWallet.value;
    const priceText = priceElement.textContent.replace("Huidige prijs: €", ""); // Extract de prijs
    const price = parseFloat(priceText);

    if (isNaN(amount) || amount <= 0) {
        alert("Voer een geldig aantal in.");
        return;
    }

    if (action === "buy") {
        if (balance >= price * amount) {
            balance -= price * amount;
            portfolio[selectedProduct] = (portfolio[selectedProduct] || 0) + amount;
            investmentInfoElement.textContent = `Je hebt €${(price * amount).toFixed(2)} geïnvesteerd in ${selectedProduct.charAt(0).toUpperCase() + selectedProduct.slice(1)}.`;
            investmentInfoElement.style.color = "red"; // Tekst in rood voor investeren
        } else {
            alert("Onvoldoende saldo!");
        }
    } else if (action === "sell") {
        if ((portfolio[selectedProduct] || 0) >= amount) {
            balance += price * amount;
            portfolio[selectedProduct] -= amount;
            investmentInfoElement.textContent = `Je hebt €${(price * amount).toFixed(2)} verdiend met de verkoop van ${selectedProduct.charAt(0).toUpperCase() + selectedProduct.slice(1)}.`;
            investmentInfoElement.style.color = "green"; // Tekst in groen voor winst
        } else {
            alert("Onvoldoende eenheden om te verkopen!");
        }
    }

    // Werk saldo en bezit bij
    saldoElement.textContent = `Beschikbaar saldo: €${balance.toFixed(2)}`;
    inPossessionElement.textContent = `In bezit: ${portfolio[selectedProduct] || 0} eenheden`;
}

// Event listeners
fromWallet.addEventListener("change", updateProductOptions);
toWallet.addEventListener("change", updatePrice);

// Initialiseer opties bij het laden van de pagina
updateProductOptions();
