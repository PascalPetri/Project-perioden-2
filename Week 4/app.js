
function createNewRekening() {
    // Prompt de gebruiker voor een nieuwe rekeningnaam
    var rekeningNaam = prompt("Voer de naam in voor je nieuwe rekening:");

    // Controleer of de invoer geldig is
    if (rekeningNaam && rekeningNaam.trim() !== "") {
        // Genereer een willekeurig rekeningnummer
        var randomAccountNumber = 'Bankrekeningnummer: NL' + Math.floor(Math.random() * 10000000000000000);
        
        // Genereer een willekeurig saldo (tussen $1000 en $10000)
        var randomSaldo = '$' + (Math.floor(Math.random() * 9000) + 1000);
        
        // Maak een nieuw div-element voor de nieuwe rekening
        var nieuweRekening = document.createElement('div');
        nieuweRekening.classList.add('rekening-item'); 
        
        // Maak een <h2> element met rekeningnaam en een pijl
        var heading = document.createElement('h2');
        heading.classList.add('heading');
        heading.innerHTML = `${rekeningNaam}`;
        
        // Maak een <span> element voor de pijl
        var arrow = document.createElement('span');
        arrow.classList.add('arrow');
        arrow.textContent = '>';
        
        // Voeg de pijl toe aan de heading
        heading.appendChild(arrow);

        // Stel de rest van de rekeningdetails in
        var accountNumber = document.createElement('p');
        accountNumber.classList.add('rekeningNummer');
        accountNumber.textContent = randomAccountNumber;
        
        var saldo = document.createElement('p');
        saldo.classList.add('saldo');
        saldo.textContent = randomSaldo;

        // Voeg alles toe aan de nieuwe rekening
        nieuweRekening.appendChild(heading);
        nieuweRekening.appendChild(accountNumber);
        nieuweRekening.appendChild(saldo);

        // Maak een nieuwe <hr> element aan
        var hr = document.createElement('hr');
        
        // Voeg de nieuwe rekening en <hr> toe aan de rekeninglijstcontainer
        document.getElementById('rekeningLijst').appendChild(nieuweRekening);
        document.getElementById('rekeningLijst').appendChild(hr);
    } else {
        // Waarschuw als de invoer ongeldig is
        alert("Je moet een naam voor de rekening invoeren.");
    }
}

document.getElementById('overboekenButton').addEventListener('click', function() {
    // Stuur de gebruiker naar een andere pagina
    window.location.href = 'Overboek.html'; // Pas de URL hier aan
});

document.getElementById('transferForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Voorkomt dat het formulier standaard wordt verzonden

    // Haal de waarden van de invoervelden op
    const fromWallet = document.getElementById('fromWallet').value;
    const toWallet = document.getElementById('toWallet').value;
    const amount = parseFloat(document.getElementById('amount').value);

    // Hier kan je verdere logica toevoegen, zoals het controleren van het beschikbare saldo
    const walletBalances = {
        'Wallet1': 1500,
        'Wallet2': 1000,
        'Wallet3': 0,
        'Wallet4': 0
    };

    // Controleer of het bedrag groter is dan 0 en of het van de juiste wallet komt
    if (amount > 0 && walletBalances[fromWallet] >= amount) {
        // Verminder het saldo van de 'Van Rekening' en verhoog het saldo van de 'Naar Rekening'
        walletBalances[fromWallet] -= amount;
        walletBalances[toWallet] += amount;

        // Toon succesbericht
        const successMessage = document.getElementById('successMessage');
        successMessage.textContent = `Overboeking van $${amount} van ${fromWallet} naar ${toWallet} is geslaagd!`;
        successMessage.style.color = 'green';
        successMessage.style.display = 'block';

        // Optioneel: Reset het formulier
        document.getElementById('transferForm').reset();
    } else if (amount <= 0) {
        // Toon foutbericht voor ongeldige bedrag
        const successMessage = document.getElementById('successMessage');
        successMessage.textContent = 'Voer een geldig bedrag in.';
        successMessage.style.color = 'red';
        successMessage.style.display = 'block';
    } else if (walletBalances[fromWallet] < amount) {
        // Toon foutbericht voor onvoldoende saldo
        const successMessage = document.getElementById('successMessage');
        successMessage.textContent = 'Onvoldoende saldo op de rekening.';
        successMessage.style.color = 'red';
        successMessage.style.display = 'block';
    }
});

