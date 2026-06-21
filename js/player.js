// Player object
import { SCREEN_HEIGHT } from './constants.js'

export const player = {
    element: document.getElementById('majed'),
    x: 30,
    y: SCREEN_HEIGHT - 60, //340
    width: 30,
    height: 60,
    velocityX: 0,
    velocityY: 0,
    grounded: true,
    big: false,
    bigTimer: 0,
    direction: 1 // 1 = facing right, -1 = facing left
}

export function resetPlayer() {
    player.x = 30
    player.y = SCREEN_HEIGHT - player.height //340
    player.velocityX = 0
    player.velocityY = 0
    player.grounded = false
    player.big = false
    player.bigTimer = 0
    player.width = 30
    player.height = 60
    player.element.className = ''
    player.direction = 1
}

