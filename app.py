from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

# --- Main Menu ---
@app.route('/')
def menu():
    """Renders the main menu page."""
    return render_template('menu.html')

# --- Tic-Tac-Toe ---
@app.route('/tictactoe')
def tictactoe_game():
    """Renders the Tic-Tac-Toe game page."""
    return render_template('tictactoe.html')

# --- Number Guessing Game ---
secret_number = random.randint(1, 100)

@app.route('/guess', methods=['GET', 'POST'])
def guess():
    """Handles the Number Guessing Game logic."""
    if request.method == 'GET':
        global secret_number
        secret_number = random.randint(1, 100)
        return render_template('guess.html')

    if request.method == 'POST':
        data = request.get_json()
        try:
            player_guess = int(data['guess'])
            if player_guess < secret_number:
                return jsonify({'message': 'Too low! Try a higher number.'})
            elif player_guess > secret_number:
                return jsonify({'message': 'Too high! Try a lower number.'})
            else:
                # Let's add a little celebration message
                new_secret_number = random.randint(1, 100)
                secret_number = new_secret_number
                return jsonify({'message': f'🎉 You got it! 🎉 A new game has started.'})
        except (ValueError, TypeError):
            return jsonify({'message': 'Please enter a valid number.'}), 400

if __name__ == '__main__':
    app.run(debug=True)