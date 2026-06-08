import {
    drawsScore,
    playerOne,
    playerOneInput,
    playerOneScore,
    playerTwo,
    playerTwoInput,
    playerTwoScore,
    winnersText,
} from "./refs.js";


export const renderActivePlayer = (isFirstPlayer) => {
    playerOne.classList.toggle('active', isFirstPlayer);
    playerTwo.classList.toggle('active', !isFirstPlayer);
};

export const renderCellBtn = (idx) => {
    const btn = document.createElement('button');

    btn.type = 'button';
    btn.id = `cell-${idx}-btn`;
    btn.classList.add('cell-btn');

    return btn;
};

export const renderDisableCells = () => {
    document.querySelectorAll('.cell-btn:not([disabled])').forEach(button => {
        button.disabled = true;
    });
};

export const renderDisableInputs = (playerKey) => {
    if (playerKey === 'all') {
        playerOneInput.disabled = true;
        playerTwoInput.disabled = true;
    }
};

export const renderEnableInputs = () => {
    playerOneInput.disabled = false;
    playerTwoInput.disabled = false;
};

export const renderMarkedCellBtn = (btn, marker) => {
    const img = document.createElement('img');
    img.src = marker.img.src;
    img.alt = marker.img.alt;

    btn.appendChild(img);
    btn.disabled = true;
};

export const renderScores = ({ oneScore, twoScore, draws }) => {
    playerOneScore.textContent = oneScore;
    playerTwoScore.textContent = twoScore;
    drawsScore.textContent = draws;
};

export const renderWinner = (str) => {
    winnersText.textContent = str;
};

export const renderWinStyles = ({ cells, winClass }) => {
    cells.forEach((id) => {
        document.getElementById(`cell-${id}-btn`).classList.add(winClass);
    });
};
