document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Voorkom herladen van de pagina

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('error');

    // Controleer of de gebruikersnaam of wachtwoord meer dan 20 tekens bevat
    if (username.length > 20 || password.length > 20) {
        errorElement.style.display = 'block';
        errorElement.innerText = 'Te veel tekens. Gebruikersnaam en wachtwoord mogen niet meer dan 20 tekens bevatten.';
    } else {
        // Simpele validatie voor meerdere gebruikers
        if ((username === 'admin' && password === '1234') ||
            (username === 'Gebruiker2' && password === 'abcd') ||
            (username === 'Gebruiker3' && password === '12345')) {
            alert('Inloggen succesvol!');
            // Redirect naar dashboard of andere pagina
            window.location.href = 'index.html'; // Pas aan indien nodig
        } else {
            errorElement.style.display = 'block'; // Toon foutmelding
            errorElement.innerText = 'Ongeldige gebruikersnaam of wachtwoord.';
        }
    }
});

// Reset de foutmelding bij een pagina-refresh
window.addEventListener('load', function() {
    const errorElement = document.getElementById('error');
    const usernameField = document.getElementById('username');
    const passwordField = document.getElementById('password');
    
    // Verberg foutmelding bij laden van de pagina
    errorElement.style.display = 'none';
    
    // Leeg de velden
    usernameField.value = '';
    passwordField.value = '';
});