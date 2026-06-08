export const gameState = {
    isFirstPlayer: true,
    board: Array(9).fill(null),
    players: {
        one: {
            name: 'PLAYER 1',
            marker: {
                type: 'X',
                img: {
                    src: './images/pigeon.png',
                    alt: 'pigeon for X marker',
                },
            },
            score: 0,
        },
        two: {
            name: 'PLAYER 2',
            marker: {
                type: 'O',
                img: {
                    src: './images/taco.png',
                    alt: 'taco for O marker',
                },
            },
            score: 0,
        },
    },
    draws: 0,
};