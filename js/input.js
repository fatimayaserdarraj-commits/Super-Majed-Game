// Input handling
import { gameState } from './constants.js'
import { togglePause } from './pause.js'

document.addEventListener('keydown', e => {
    gameState.keys[e.code] = true

    if (e.code === 'Escape') {
        e.preventDefault()
        togglePause()
    }

    if (e.code === 'Space') {
        e.preventDefault()
    }
})

document.addEventListener('keyup', e => {
    gameState.keys[e.code] = false
})

