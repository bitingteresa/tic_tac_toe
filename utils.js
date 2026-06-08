import { gameState } from "./state.js";

const WIN_CONDITIONS = [
    { cells: [0, 1, 2], winClass: 'win-row', },
    { cells: [3, 4, 5], winClass: 'win-row', },
    { cells: [6, 7, 8], winClass: 'win-row', },
    { cells: [0, 3, 6], winClass: 'win-col', },
    { cells: [1, 4, 7], winClass: 'win-col', },
    { cells: [2, 5, 8], winClass: 'win-col', },
    { cells: [0, 4, 8], winClass: 'win-dia-l', },
    { cells: [2, 4, 6], winClass: 'win-dia-r', },
];

export const checkWin = () => {
    return WIN_CONDITIONS.find(({ cells: [a, b, c] }) => {
        // null check first
        return gameState.board[a] &&
            gameState.board[a] === gameState.board[b] &&
            gameState.board[b] === gameState.board[c];
    });
};

export const getPlayer = (isFirstPlayer) => {
    return isFirstPlayer ? gameState.players.one : gameState.players.two;
};

export const getScores = () => {
    return {
        oneScore: gameState.players.one.score,
        twoScore: gameState.players.two.score,
        draws: gameState.draws,
    };
};

export const resetBoardState = () => {
    gameState.isFirstPlayer = true;
    gameState.board = Array(9).fill(null);
};

export const resetScoresState = () => {
    gameState.players.one.score = 0;
    gameState.players.two.score = 0;
    gameState.draws = 0;
};

export const updateDrawScoreState = () => {
    gameState.draws += 1;
};

export const updatePlayerScoreState = (isFirstPlayer) => {
    const playerKey = isFirstPlayer ? 'one' : 'two';

    gameState.players[playerKey].score += 1;
};

export const updateTurnState = (currentTurn) => {
    gameState.isFirstPlayer = !currentTurn;
};