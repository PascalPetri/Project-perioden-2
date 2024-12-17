// Voorbeeldtransacties
const transactions = [
    { type: 'inkomend', date: '2024-11-01', amount: 150 },
    { type: 'uitgaand', date: '2024-11-03', amount: -50 },
    { type: 'inkomend', date: '2024-11-05', amount: 200 },
    { type: 'uitgaand', date: '2024-11-10', amount: -30 }
];

// Functie om de transacties weer te geven
function displayTransactions(filteredTransactions) {
    const container = document.getElementById('transactionsContainer');
    container.innerHTML = ''; // Maak de container leeg voordat je nieuwe transacties toevoegt

    filteredTransactions.forEach(transaction => {
        const transactionDiv = document.createElement('div');
        transactionDiv.classList.add('transaction');
        transactionDiv.innerHTML = `
            <p class="transaction-type">${transaction.type === 'inkomend' ? 'Inkomend' : 'Uitgaand'}</p>
            <p class="transaction-date">Datum: ${transaction.date}</p>
            <p class="transaction-amount">Bedrag: €${transaction.amount.toFixed(2)}</p>
        `;
        container.appendChild(transactionDiv);
    });
}

// Functie om de transacties te filteren
function filterTransactions() {
    const filterType = document.getElementById('filterType').value;
    const filterDate = document.getElementById('filterDate').value;

    // Filter de transacties op type
    let filteredTransactions = transactions;
    if (filterType !== 'all') {
        filteredTransactions = filteredTransactions.filter(transaction => transaction.type === filterType);
    }

    // Filter op datum
    if (filterDate) {
        filteredTransactions = filteredTransactions.filter(transaction => transaction.date === filterDate);
    }

    // Toon de gefilterde transacties
    displayTransactions(filteredTransactions);
}

// Toon alle transacties bij het laden van de pagina
window.onload = function() {
    displayTransactions(transactions);
}