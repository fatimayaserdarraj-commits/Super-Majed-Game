
// Pause Menu Functions
import { gameState, pauseState } from './constants.js'
import { gameLoop } from './gameloop.js'
import { restartGame } from './main.js'
import { performanceMonitor } from './fps.js'

export function togglePause() {
    pauseState.isPaused = !pauseState.isPaused
    
    const pauseMenu = document.getElementById('pause-menu')
    
    if (pauseState.isPaused) {
        // Pause the game
        pauseState.pausedAt = performance.now()
        pauseMenu?.classList.add('active')
        updatePauseStats()
        
        // Log pause event
        console.log('[PAUSE] Game paused, isPaused:', pauseState.isPaused)
    } else {
        // Resume the game
        const resumeTime = performance.now()
        pauseState.totalPausedTime += (resumeTime - pauseState.pausedAt)
        pauseMenu?.classList.remove('active')
        
        // Log resume event
        console.log('[PAUSE] Game resumed, isPaused:', pauseState.isPaused)
        
        // Restart game loop immediately
        requestAnimationFrame(gameLoop)
    }
}

export function updatePauseStats() {
    const pauseLevel = document.getElementById('pause-level')
    const pauseScore = document.getElementById('pause-score')
    const pauseTimer = document.getElementById('pause-timer')
    
    if (pauseLevel) pauseLevel.textContent = gameState.level
    if (pauseScore) pauseScore.textContent = gameState.score
    if (pauseTimer) pauseTimer.textContent = document.getElementById('timer')?.textContent || '0:00'
}

export function continueGame() {
    togglePause()
}

export function restartFromPause() {
    // Hide pause menu first
    const pauseMenu = document.getElementById('pause-menu')
    pauseMenu?.classList.remove('active')
    pauseState.isPaused = false
    pauseState.totalPausedTime = 0
    
    // Reset performance monitor
    performanceMonitor.reset()
    
    // Restart the game
    restartGame()
}
