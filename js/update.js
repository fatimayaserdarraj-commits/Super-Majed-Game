// Game update logic
import { player } from './player.js'
import { gameObjects } from './objects.js'
import { checkCollision, updateElementPosition } from './utils.js'
import { spawnItemOnBox } from './objects.js'
import { loseLife, nextLevel, showVictoryScreen } from './ui.js'
import { GRAVITY, MOVE_SPEED, JUMP_FORCE, gameState } from './constants.js'

export function update() {
    // Handle left and right
    if (gameState.keys['ArrowLeft'] || gameState.keys['KeyA']) {
        player.velocityX = -MOVE_SPEED
        player.direction = -1
    } else if (gameState.keys['ArrowRight'] || gameState.keys['KeyD']) {
        player.velocityX = MOVE_SPEED
        player.direction = 1
    } else {
        player.velocityX *= 0.8
    }

    // Handle jumping
    if (gameState.keys['Space'] && player.grounded) {
        player.velocityY = JUMP_FORCE
        player.grounded = false
    }

    // Apply gravity
    if (!player.grounded) {
        player.velocityY += GRAVITY
    }

    // Update player position
    player.x += player.velocityX
    player.y += player.velocityY

    // Platform collision
    player.grounded = false
    for (const platform of gameObjects.platforms) {
        if (checkCollision(player, platform)) {
            if (player.velocityY >= 0 && player.y + player.height <= platform.y + platform.height ) {
                player.y = platform.y - player.height
                player.velocityY = 0
                player.grounded = true
                player.element.classList.remove('run', 'jump')
            }
        }
    }

    // Camel collision
    for (const camel of gameObjects.camels) {
        if (checkCollision(player, camel)) {
            if (player.velocityY >= 0 && player.y + player.height <= camel.y + camel.height) {
                player.y = camel.y - player.height
                player.velocityY = 0
                player.grounded = true
                player.element.classList.remove('run', 'jump')
            }
        }
    }

    // Camp collision (for final level)
    for (const camp of gameObjects.camps) {
        if (checkCollision(player, camp)) {
            if (player.velocityY >= 0 && player.y + player.height <= camp.y + camp.height) {
                player.y = camp.y - player.height
                player.velocityY = 0
                player.grounded = true
                player.element.classList.remove('run', 'jump')
            }
        }
    }

    // Enemy movement and collision
    for (const enemy of gameObjects.enemies) {
        if (!enemy.alive && !enemy.isFruit) continue
        if (enemy.isFruit && enemy.collected) continue

        // Skip movement for collected fruits
        if (enemy.isFruit && enemy.collected) continue

        enemy.x += enemy.speed * enemy.direction

        // Check platform edges for enemy
        let onPlatform = false
        for (const platform of gameObjects.platforms) {
            if (enemy.x + enemy.width > platform.x &&
                enemy.x < platform.x + platform.width &&
                enemy.y + enemy.height >= platform.y - 5 &&
                enemy.y + enemy.height <= platform.y + 5) {
                onPlatform = true
                break
            }
        }

        if (!onPlatform || enemy.x <= 0 || enemy.x >= 800) {
            enemy.direction *= -1
        }

        // Flip enemy based on direction
        if (enemy.direction === -1) {
            enemy.element.style.transform = 'scaleX(1)'
        } else {
            enemy.element.style.transform = 'scaleX(-1)'
        }

        updateElementPosition(enemy.element, enemy.x, enemy.y)

        // Player-enemy collision
        if (checkCollision(player, enemy)) {
            // Handle fruit collection (different from regular enemies)
            if (enemy.isFruit) {
                enemy.collected = true
                enemy.element.remove()
                player.big = true
                player.bigTimer = 600
                player.element.classList.add('big')
                player.width = 40
                player.height = 70
                gameState.score += 100
                continue
            }

            if (player.velocityY > 0 && player.y < enemy.y) {
                // Jump on enemy
                enemy.alive = false
                enemy.element.remove()
                player.velocityY = JUMP_FORCE * 0.7
                gameState.score += 100
            } else {
                // Hit by enemy
                if (player.big) {
                    player.big = false
                    player.bigTimer = 0
                    player.element.classList.remove('big')
                    player.width = 30
                    player.height = 60
                } else if (player.grounded) {
                    loseLife()
                }
            }
        }
    }

    // Coin collection
    for (const coin of gameObjects.coins) {
        if (!coin.collected && coin.canCollect && checkCollision(player, coin)) {
            coin.collected = true
            coin.element.remove()
            gameState.score += 50
        }
    }

    // Treasure chests
    for (const block of gameObjects.treasureChests) {
        if (!block.hit && checkCollision(player, block) && player.velocityY < 0) {
            block.hit = true
            block.element.classList.add('hit')
            spawnItemOnBox(block, block.type)

            if (block.type === 'fruit') {
                player.big = true
                player.bigTimer = 600
                player.element.classList.add('big')
                player.width = 40
                player.height = 70
                gameState.score += 100
            } else if (block.type === 'coin') {
                gameState.score += 50
            }
        }
    }

    // Camel interaction (next level or victory)
    for (const camel of gameObjects.camels) {
        if (player.grounded && player.x + player.width > camel.x - 30 &&
            player.x < camel.x + camel.width + 30 &&
            player.y + player.height >= camel.y - 20 &&
            gameState.keys['ArrowDown']) {
            if (camel.isFinalCamel) {
                showVictoryScreen()
            } else {
                nextLevel()
            }
        }
    }

    // Camp interaction (victory for final level)
    for (const camp of gameObjects.camps) {
        if (player.grounded && player.x + player.width > camp.x &&
            player.x < camp.x + camp.width &&
            Math.abs(player.y + player.height - camp.y) < 5 &&
            gameState.keys['ArrowDown']) {
            if (camp.isFinalCamp) {
                showVictoryScreen()
            }
        }
    }

    // Fall death
    if (player.y > 400) {
        loseLife()
    }

    // Update UI
    updateElementPosition(player.element, player.x, player.y)
    document.getElementById('score').textContent = gameState.score
    document.getElementById('level').textContent = gameState.level
    document.getElementById('lives').textContent = gameState.lives

    // Flip player based on direction
    if (player.direction === -1) {
        player.element.style.transform = 'scaleX(-1)'
    } else {
        player.element.style.transform = 'scaleX(1)'
    }

    // Update majed animation classes based on state
    // Only show jump if player is actually in air with significant velocity
    const inAir = !player.grounded && Math.abs(player.velocityY) > 0.5
    
    if (inAir) {
        // In air (jumping or falling) - show jump animation
        player.element.classList.remove('run')
        player.element.classList.add('jump')
    } else if (gameState.keys['ArrowLeft'] || gameState.keys['ArrowRight'] || 
               gameState.keys['KeyA'] || gameState.keys['KeyD']) {
        // Moving horizontally - show run animation
        player.element.classList.remove('jump')
        player.element.classList.add('run')
    } else {
        // Standing still - show default player (stand)
        player.element.classList.remove('run', 'jump')
    }
}


