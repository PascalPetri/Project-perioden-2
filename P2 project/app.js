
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

