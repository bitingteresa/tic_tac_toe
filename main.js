import {
    clearScoresBtn,
    newGameBtn,
    playerOneInput,
    playerTwoInput,
} from "./DOM/refs.js";
import { playerListeners } from "./DOM/playerListeners.js";
import {
    renderActivePlayer,
    renderEnableInputs,
    renderScores,
    renderWinner,
} from "./DOM/render.js";
import { renderBoard } from "./gameController.js";
import { gameState } from "./state.js";
import {
    getScores,
    resetBoardState,
    resetScoresState,
} from "./utils.js";

const newGame = () => {
    resetBoardState();

    renderActivePlayer(gameState.isFirstPlayer);
    renderBoard();
    renderEnableInputs('all');
    renderWinner('');
};

clearScoresBtn.addEventListener('click', () => {
    resetScoresState();
    newGame();
    renderScores(getScores());
});

newGameBtn.addEventListener('click', newGame);

playerListeners('one', playerOneInput, 'Player 1');
playerListeners('two', playerTwoInput, 'Player 2');
renderBoard();