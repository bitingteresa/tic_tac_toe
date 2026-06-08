import { gameState } from "./state.js";
import {
    renderActivePlayer,
    renderCellBtn,
    renderDisableCells,
    renderDisableInputs,
    renderMarkedCellBtn,
    renderScores,
    renderWinner,
    renderWinStyles,
} from "./DOM/render.js";
import { board } from "./DOM/refs.js";
import {
    checkWin,
    getPlayer,
    getScores,
    updateDrawScoreState,
    updatePlayerScoreState,
    updateTurnState
} from "./utils.js";

export const createCellButton = (idx) => {
    const btn = renderCellBtn(idx);

    btn.addEventListener('click', () => {
        const currentTurn = gameState.isFirstPlayer;
        const { marker, name } = getPlayer(currentTurn);
        gameState.board[idx] = marker.type;

        const win = checkWin();

        renderMarkedCellBtn(btn, marker);

        if (win) {
            handleWin(currentTurn, win, name);
        } else if (gameState.board.includes(null)) {
            handleNextTurn(currentTurn);
        } else {
            handleDraw();
        }
    });

    return btn;
};

export const handleDraw = () => {
    updateDrawScoreState();
    renderScores(getScores());
    renderWinner('It\'s a Draw!');
    renderDisableInputs('all');
};

export const handleNextTurn = (currentTurn) => {
    updateTurnState(currentTurn);
    renderActivePlayer(gameState.isFirstPlayer);
};

export const handleWin = (currentTurn, win, name) => {
    updatePlayerScoreState(currentTurn);
    renderDisableCells();
    renderWinStyles(win);
    renderScores(getScores());
    renderWinner(`${name} Wins!`);
    renderDisableInputs('all');
};

export const renderBoard = () => {
    board.replaceChildren();

    gameState.board.forEach((_, idx) => {
        board.appendChild(createCellButton(idx));
    });
};