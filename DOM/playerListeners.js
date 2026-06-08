import { gameState } from "../state.js";

export const playerListeners = (playerKey, input, defaultName) => {
    input.addEventListener('input', () => {
        input.style.height = 'auto';
        input.style.height = input.scrollHeight + 'px';
    });

    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            input.blur();
        }
    });

    input.addEventListener('blur', (event) => {
        const newName = event.target.value || defaultName;

        gameState.players[playerKey].name = newName;
        input.value = newName;
    });
};
