// Main entry point
import './input.js'
import { gameState } from './constants.js'
import { player } from './player.js'
import { loadLevel } from './objects.js'
import { gameLoop } from './gameloop.js'
import { startTimer } from './timer.js'
import { performanceMonitor } from './fps.js'
import { togglePause, continueGame } from './pause.js'

// Home screen functions
export function showHomeScreen() {
    document.getElementById('home-screen')?.classList.remove('hidden')
    document.querySelector('.game-container')?.classList.remove('active')
    document.getElementById('game-over')?.classList.remove('active')
    document.getElementById('pause-menu')?.classList.remove('active')
    document.getElementById('performance-monitor')?.classList.remove('active')
    gameState.gameRunning = false
}

export function hideHomeScreen() {
    document.getElementById('home-screen')?.classList.add('hidden')
}

export function startGame() {
    hideHomeScreen()
    document.querySelector('.game-container')?.classList.add('active')
    document.getElementById('game-over')?.classList.remove('active')
    
    // Remove victory message if exists
    const victoryMsg = document.querySelector('.victory-message')
    if (victoryMsg) victoryMsg.remove()
    
    resetGame()
    initGame()
}

function resetGame() {
    gameState.score = 0
    gameState.level = 1
    gameState.lives = 3
    gameState.gameRunning = true
    gameState.keys = {}
    gameState.time = 0

    player.big = false
    player.bigTimer = 0
    player.width = 30
    player.height = 60
    player.element.className = ''

    document.getElementById('score').textContent = '0'
    document.getElementById('level').textContent = '1'
    document.getElementById('lives').textContent = '3'
    document.getElementById('timer').textContent = '0:00'
}

function initGame() {
    loadLevel(0)
    resetPlayerPosition()
    startTimer()
    performanceMonitor.init()
    document.getElementById('performance-monitor')?.classList.add('active')
    gameState.gameRunning = true
    requestAnimationFrame(gameLoop)
}

function resetPlayerPosition() {
    player.x = 30
    player.y = SCREEN_HEIGHT - player.height
    player.velocityX = 0
    player.velocityY = 0
    player.grounded = false
    updateElementPosition(player.element, player.x, player.y)
}

import { updateElementPosition } from './utils.js'
import { pauseState, SCREEN_HEIGHT } from './constants.js'

// Export restartGame for use in pause.js
export function restartGame() {
    resetGame()
    initGame()
}

// Event listeners
document.getElementById('start-button')?.addEventListener('click', startGame)
document.getElementById('restart-button')?.addEventListener('click', startGame)
document.getElementById('home-button')?.addEventListener('click', showHomeScreen)
document.getElementById('continue-btn')?.addEventListener('click', continueGame)
document.getElementById('pause-restart-btn')?.addEventListener('click', () => {
    // Hide pause menu first
    const pauseMenu = document.getElementById('pause-menu')
    pauseMenu?.classList.remove('active')
    pauseState.isPaused = false
    pauseState.totalPausedTime = 0
    
    // Restart the game
    restartGame()
})

// About modal
document.getElementById('about-button')?.addEventListener('click', () => {
    document.getElementById('about-modal')?.classList.add('active')
})
document.getElementById('close-about')?.addEventListener('click', () => {
    document.getElementById('about-modal')?.classList.remove('active')
})
document.getElementById('about-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        e.currentTarget.classList.remove('active')
    }
})

// Show home screen on load
showHomeScreen()

