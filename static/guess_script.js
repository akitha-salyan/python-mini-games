document.addEventListener('DOMContentLoaded', () => {
    const guessInput = document.getElementById('guess-input');
    const guessButton = document.getElementById('guess-button');
    const message = document.getElementById('message');

    guessButton.addEventListener('click', () => {
        const guess = guessInput.value;
        fetch('/guess', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ guess: guess })
        })
        .then(response => response.json())
        .then(data => {
            message.textContent = data.message;
        });
    });
});