// Game constants
export const GRAVITY = 0.5
export const JUMP_FORCE = -12
export const MOVE_SPEED = 2.5
export const ENEMY_SPEED = 1
export const SCREEN_WIDTH = 800
export const SCREEN_HEIGHT = 400

// Game state
export const gameState = {
    score: 0,
    level: 1,
    lives: 3,
    gameRunning: false,
    keys: {},
    time: 0,
    timerInterval: null
}

// Pause state
export const pauseState = {
    isPaused: false,
    pausedAt: 0,
    totalPausedTime: 0
}

