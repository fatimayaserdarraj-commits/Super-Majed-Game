// UI functions
import { gameState, pauseState } from './constants.js'
import { player } from './player.js'
import { loadLevel } from './objects.js'
import { updateElementPosition } from './utils.js'
import { gameLoop } from './gameloop.js'
import { stopTimer } from './timer.js'

export function loseLife() {
    gameState.lives -= 1
    document.getElementById('lives').textContent = gameState.lives

    if (gameState.lives <= 0) {
        showGameOver(false)
    } else {
        resetPlayerPosition()
    }
}

export function nextLevel() {
    gameState.level += 1
    document.getElementById('level').textContent = gameState.level
    if (gameState.level > 3) {
        showVictoryScreen()
    } else {
        loadLevel(gameState.level - 1)
        resetPlayerPosition()
    }
}

export function showVictoryScreen() {
    gameState.gameRunning = false
    stopTimer()

    const gameOverElement = document.getElementById('game-over')
    const gameOverTitle = document.getElementById('game-over-title')

    gameOverTitle.innerHTML = '🎮 ★ YOU WIN! ★ 🎮'
    document.getElementById('final-score').textContent = gameState.score

    // Add victory message
    const victoryMessage = document.createElement('div')
    victoryMessage.className = 'victory-message'
    victoryMessage.innerHTML = `
        <p style="font-size: 12px; color: #8888aa; margin-bottom: 15px;">CONGRATULATIONS! YOU COMPLETED ALL LEVELS!</p>
        <p style="font-size: 10px; color: #6a6a8a; margin-bottom: 10px;">Final Score: ${gameState.score}</p>
        <p style="font-size: 10px; color: #6a6a8a;">Time: ${document.getElementById('timer')?.textContent || '0:00'}</p>
    `

    const existingMsg = gameOverElement.querySelector('.victory-message')
    if (existingMsg) existingMsg.remove()

    gameOverTitle.parentNode.insertBefore(victoryMessage, gameOverTitle.nextSibling)
    gameOverElement.classList.add('active')
}

export function showGameOver(won) {
    gameState.gameRunning = false
    stopTimer()

    document.getElementById('pause-menu')?.classList.remove('active')
    pauseState.isPaused = false

    const gameOverElement = document.getElementById('game-over')
    const gameOverTitle = document.getElementById('game-over-title')

    if (won) {
        gameOverTitle.textContent = '★ CONGRATULATIONS! ★'
        gameOverTitle.className = 'game-over-win'
    } else {
        gameOverTitle.textContent = 'GAME OVER'
        gameOverTitle.className = 'game-over-lose'
    }

    const victoryMsg = gameOverElement.querySelector('.victory-message')
    if (victoryMsg) victoryMsg.remove()

    document.getElementById('final-score').textContent = gameState.score
    gameOverElement.classList.add('active')
}

function resetPlayerPosition() {
    player.x = 50
    player.y = 300
    player.velocityX = 0
    player.velocityY = 0
    player.big = false
    player.bigTimer = 0
    player.element.classList.remove('big')
    player.width = 30
    player.height = 60
    updateElementPosition(player.element, player.x, player.y)
}

