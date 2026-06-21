// Game objects container
export const gameObjects = {
    platforms: [],
    camels: [],
    camps: [],
    enemies: [],
    coins: [],
    treasureChests: []
}

// Helper to get world container
function getWorldContainer() {
    return document.getElementById('world')
}

// Spawn an item from a treasure chest
export function spawnItemOnBox(block, type) {
    const world = getWorldContainer()
    if (!world) return

    if (type === 'coin') {
        const coinEl = document.createElement('div')
        coinEl.className = 'coin'
        coinEl.style.left = (block.x + 10) + 'px'
        coinEl.style.top = (block.y - 20) + 'px'
        world.appendChild(coinEl)

        const coin = {
            x: block.x + 10,
            y: block.y - 20,
            width: 20,
            height: 20,
            collected: false,
            canCollect: false,
            element: coinEl
        }
        gameObjects.coins.push(coin)

        // Enable collection after a delay
        setTimeout(() => {
            coin.canCollect = true
        }, 500)

        // Float up animation
        let frames = 0
        function floatUp() {
            frames++
            coin.y -= 1
            coinEl.style.top = coin.y + 'px'
            if (frames < 100) {
                requestAnimationFrame(floatUp)
            } else {
                coinEl.remove()
                coin.collected = true
            }
        }
        floatUp()
    }

    if (type === 'fruit') {
        const fruitEl = document.createElement('div')
        fruitEl.className = 'fruit'
        fruitEl.style.left = (block.x + 5) + 'px'
        fruitEl.style.top = (block.y - 25) + 'px'
        world.appendChild(fruitEl)

        const fruit = {
            x: block.x + 5,
            y: block.y - 25,
            width: 30,
            height: 30,
            velocityY: 0,
            element: fruitEl,
            isFruit: true,
            collected: false
        }
        gameObjects.enemies.push(fruit)

        // Simple fruit movement (falls down)
        function fall() {
            fruit.velocityY += 0.5
            fruit.y += fruit.velocityY
            fruitEl.style.top = fruit.y + 'px'

            // Check collision with platforms
            let onPlatform = false
            for (const platform of gameObjects.platforms) {
                if (fruit.x < platform.x + platform.width &&
                    fruit.x + fruit.width > platform.x &&
                    fruit.y + fruit.height >= platform.y &&
                    fruit.y + fruit.height <= platform.y + 10) {
                    onPlatform = true
                    fruit.y = platform.y - fruit.height
                    fruit.velocityY = 0
                    break
                }
            }

            if (!onPlatform) {
                requestAnimationFrame(fall)
            }
        }
        fall()
    }
}

import { levels } from './levels.js'

// Load level objects
export function loadLevel(levelIndex) {
    const level = levels[levelIndex]
    if (!level) return

    const world = getWorldContainer()
    if (!world) return

    // Clear existing objects
    clearLevelObjects(gameObjects)

    // Set background (on game-area, not world)
    const gameArea = document.getElementById('game-area')
    if (gameArea && level.background) {
        gameArea.style.backgroundImage = `url('${level.background}')`
    }

    // Create platforms
    level.platforms.forEach((p, i) => {
        const el = document.createElement('div')
        el.className = `platform ${p.type}`
        el.style.left = p.x + 'px'
        el.style.top = p.y + 'px'
        el.style.width = p.width + 'px'
        el.style.height = p.height + 'px'
        world.appendChild(el)
        gameObjects.platforms.push({ ...p, element: el, id: 'platform-' + i })
    })

    // Create enemies
    level.enemies.forEach((e, i) => {
        const el = document.createElement('div')
        el.className = `enemy ${e.type}`
        el.style.left = e.x + 'px'
        el.style.top = e.y + 'px'
        world.appendChild(el)
        gameObjects.enemies.push({
            x: e.x, y: e.y, width: 35, height: 35,
            direction: -1, speed: 1, alive: true, element: el,
            id: 'enemy-' + i
        })
    })

    // Create coins
    level.coins.forEach((c, i) => {
        const el = document.createElement('div')
        el.className = 'coin'
        el.style.left = c.x + 'px'
        el.style.top = c.y + 'px'
        world.appendChild(el)
        gameObjects.coins.push({
            x: c.x, y: c.y, width: 20, height: 20,
            collected: false, canCollect: true, element: el,
            id: 'coin-' + i
        })
    })

    // Create treasure chests
    level.treasureChests.forEach((b, i) => {
        const el = document.createElement('div')
        el.className = 'treasure-chest'
        el.style.left = b.x + 'px'
        el.style.top = b.y + 'px'
        world.appendChild(el)
        gameObjects.treasureChests.push({
            x: b.x, y: b.y, width: 40, height: 40,
            type: b.type, hit: false, element: el,
            id: 'block-' + i
        })
    })

    // Create camps
    if (level.camps) {
        level.camps.forEach((c, i) => {
            const el = document.createElement('div')
            el.className = 'camp'
            el.style.left = c.x + 'px'
            el.style.top = c.y + 'px'
            world.appendChild(el)
            gameObjects.camps.push({
                x: c.x, y: c.y, width: 60, height: 70,
                isFinalCamp: c.isFinalCamp || false, element: el,
                id: 'camp-' + i
            })
        })
    }

    // Create camels
    if (level.camels) {
        level.camels.forEach((p, i) => {
            const el = document.createElement('div')
            el.className = 'camel'
            el.style.position = 'absolute'
            el.style.left = p.x + 'px'
            el.style.top = p.y + 'px'
            
            // Use camp image for final camel if specified
            if (p.useCampImage) {
                el.style.width = '140px'
                el.style.height = '160px'
                el.style.backgroundImage = "url('assets/camp.png')"
                el.style.backgroundPosition = 'center bottom'
            } else {
                el.style.width = '80px'
                el.style.height = '100px'
                el.style.backgroundImage = "url('assets/camal.png')"
            }
            
            el.style.backgroundSize = 'contain'
            el.style.backgroundRepeat = 'no-repeat'
            el.style.backgroundPosition = 'center'
            el.style.imageRendering = 'pixelated'
            world.appendChild(el)
            gameObjects.camels.push({
                x: p.x, y: p.y, 
                width: p.useCampImage ? 80 : 80, 
                height: p.useCampImage ? 90 : 100,
                isFinalCamel: p.isFinalCamel || false, 
                useCampImage: p.useCampImage || false,
                element: el,
                id: 'camel-' + i
            })
        })
    }
}

function clearLevelObjects(gameObjects) {
    Object.values(gameObjects).flat().forEach(obj => {
        if (obj.element && obj.element.parentNode) {
            obj.element.remove()
        }
    })
    gameObjects.platforms = []
    gameObjects.camels = []
    gameObjects.camps = []
    gameObjects.enemies = []
    gameObjects.coins = []
    gameObjects.treasureChests = []
}
