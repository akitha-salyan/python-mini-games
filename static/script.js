document.addEventListener('DOMContentLoaded', function () {

    const cells = document.querySelectorAll('.cell');
    const statusText = document.getElementById('status');
    const restartButton = document.getElementById('restart-button');

    let currentPlayer = 'X';
    let gameActive = true;

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    cells.forEach(cell => {
        cell.addEventListener('click', function () {

            if (cell.textContent !== "" || !gameActive) {
                return;
            }

            cell.textContent = currentPlayer;

            checkWinner();

            if (gameActive) {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                statusText.textContent = `Player ${currentPlayer}'s Turn`;
            }
        });
    });

    function checkWinner() {
        for (let condition of winningConditions) {

            let a = cells[condition[0]].textContent;
            let b = cells[condition[1]].textContent;
            let c = cells[condition[2]].textContent;

            if (a === "" || b === "" || c === "") {
                continue;
            }

            if (a === b && b === c) {
                statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
                gameActive = false;
                return;
            }
        }

        // Check Draw
        let draw = true;
        cells.forEach(cell => {
            if (cell.textContent === "") {
                draw = false;
            }
        });

        if (draw) {
            statusText.textContent = "It's a Draw!";
            gameActive = false;
        }
    }

    restartButton.addEventListener('click', function () {
        cells.forEach(cell => cell.textContent = "");
        currentPlayer = 'X';
        gameActive = true;
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    });

});
