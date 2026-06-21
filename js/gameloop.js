// Game loop
import { gameState, pauseState } from './constants.js'
import { update } from './update.js'
import { performanceMonitor } from './fps.js'

export function gameLoop(time) {
    if (!gameState.gameRunning || pauseState.isPaused) return
    
    // Measure performance
    performanceMonitor.measure(time)
    performanceMonitor.updateDisplay()
    
    update()
    requestAnimationFrame(gameLoop)
}
