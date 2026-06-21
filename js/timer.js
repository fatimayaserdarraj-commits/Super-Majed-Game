//timer functions

import { gameState, pauseState } from './constants.js'

export function startTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval)
    }
    gameState.time = 0
    gameState.timerInterval = setInterval(() => {
        if (gameState.gameRunning && !pauseState.isPaused) {
            gameState.time++
            updateTimerDisplay()
        }
    }, 1000)
}

export function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval)
        gameState.timerInterval = null
    }
}

export function updateTimerDisplay() {
    const minutes = Math.floor(gameState.time / 60)
    const seconds = gameState.time % 60
    const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`
    const timerEl = document.getElementById('timer')
    if (timerEl) timerEl.textContent = timeString
}