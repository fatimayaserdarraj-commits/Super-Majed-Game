// Utility functions

export function updateElementPosition(element, x, y) {
    element.style.left = x + 'px'
    element.style.top = y + 'px'
}

export function createElement(type, className, styles = {}) {
    const element = document.createElement('div')
    element.className = className
    Object.assign(element.style, styles)
    return element
}

export function clearLevelObjects(gameObjects) {
    Object.values(gameObjects).flat().forEach(obj => {
        if (obj.element && obj.element.parentNode) {
            obj.element.remove()
        }
    })
}

// Collision detection
export function checkCollision(a, b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y
}
