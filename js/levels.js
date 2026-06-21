// Level data

export const levels = [
    // Level 1
    {
        background: 'assets/background.jpg',
        platforms: [
            { x: 0, y: 360, width: 400, height: 40, type: 'ground' },
            { x: 500, y: 360, width: 300, height: 40, type: 'ground' },
            { x: 200, y: 220, width: 90, height: 40, type: 'floating' },
            { x: 300, y: 150, width: 90, height: 40, type: 'floating' },
            { x: 600, y: 210, width: 90, height: 40, type: 'floating' }
        ],
        enemies: [
            { x: 250, y: 325, type: 'brown' },
            { x: 550, y: 325, type: 'brown' }
        ],
        coins: [
            { x: 235, y: 180 },
            { x: 335, y: 110 },
            { x: 635, y: 170 },
            { x: 100, y: 280 },
            { x: 400, y: 300 },
            { x: 550, y: 280 },
            { x: 700, y: 250 },
            { x: 250, y: 80 },
            { x: 500, y: 100 }
        ],
        treasureChests: [
            { x: 350, y: 130, type: 'fruit' }
        ],
        camels: [
            { x: 720, y: 300 }
        ]
    },
    // Level 2
    {
        background: 'assets/background.jpg',
        platforms: [
            { x: 0, y: 360, width: 200, height: 40, type: 'ground' },
            { x: 300, y: 360, width: 200, height: 40, type: 'ground' },
            { x: 600, y: 360, width: 200, height: 40, type: 'ground' },
            { x: 160, y: 250, width: 90, height: 40, type: 'floating' },
            { x: 260, y: 180, width: 90, height: 40, type: 'floating' },
            { x: 350, y: 260, width: 90, height: 40, type: 'floating' },
            { x: 550, y: 280, width: 90, height: 40, type: 'floating' }
        ],
        enemies: [
            { x: 350, y: 320, type: 'purple' },
            { x: 650, y: 320, type: 'purple' },
            { x: 570, y: 264, type: 'purple' }
        ],
        coins: [
            { x: 195, y: 210 },
            { x: 295, y: 140 },
            { x: 385, y: 220 },
            { x: 585, y: 240 },
            { x: 80, y: 180 },
            { x: 220, y: 90 },
            { x: 450, y: 160 },
            { x: 680, y: 180 },
            { x: 350, y: 80 }
        ],
        treasureChests: [
            { x: 290, y: 160, type: 'coin' },
            { x: 400, y: 240, type: 'fruit' }
        ],
        camels: [
            { x: 700, y: 300 }
        ]
    },
    // Level 3 - FINAL BOSS LEVEL
    {
        background: 'assets/level3_background.png',
        isFinalLevel: true,
        platforms: [
            { x: 0, y: 360, width: 150, height: 40, type: 'ground' },
            { x: 200, y: 360, width: 100, height: 40, type: 'ground' },
            { x: 350, y: 360, width: 80, height: 40, type: 'ground' },
            { x: 480, y: 360, width: 100, height: 40, type: 'ground' },
            { x: 650, y: 360, width: 150, height: 40, type: 'ground' },
            { x: 80, y: 230, width: 80, height: 40, type: 'floating' },
            { x: 180, y: 150, width: 80, height: 40, type: 'floating' },
            { x: 280, y: 90, width: 80, height: 40, type: 'floating' },
            { x: 380, y: 150, width: 80, height: 40, type: 'floating' },
            { x: 480, y: 90, width: 80, height: 40, type: 'floating' },
            { x: 580, y: 170, width: 80, height: 40, type: 'floating' },
            { x: 680, y: 110, width: 80, height: 40, type: 'floating' },
            { x: 120, y: 80, width: 80, height: 40, type: 'floating' },
            { x: 620, y: 80, width: 80, height: 40, type: 'floating' }
        ],
        enemies: [
            { x: 220, y: 325, type: 'purple' },
            { x: 380, y: 325, type: 'brown' },
            { x: 500, y: 325, type: 'purple' },
            { x: 680, y: 325, type: 'brown' },
            { x: 200, y: 125, type: 'purple' },
            { x: 400, y: 125, type: 'brown' },
            { x: 600, y: 145, type: 'purple' }
        ],
        coins: [
            { x: 100, y: 170, useMushroomSprite: true },
            { x: 200, y: 90, useMushroomSprite: false },
            { x: 300, y: 30, useMushroomSprite: true },
            { x: 400, y: 90, useMushroomSprite: false },
            { x: 500, y: 30, useMushroomSprite: true },
            { x: 600, y: 110, useMushroomSprite: false },
            { x: 700, y: 50, useMushroomSprite: true },
            { x: 135, y: 40, useMushroomSprite: true },
            { x: 30, y: 320, useMushroomSprite: true },
            { x: 120, y: 320, useMushroomSprite: false },
            { x: 260, y: 320, useMushroomSprite: true },
            { x: 420, y: 320, useMushroomSprite: false },
            { x: 560, y: 320, useMushroomSprite: true },
            { x: 720, y: 250, useMushroomSprite: false }
        ],
        treasureChests: [
            { x: 100, y: 210, type: 'fruit' },
            { x: 300, y: 70, type: 'fruit' },
            { x: 500, y: 70, type: 'coin' },
            { x: 700, y: 90, type: 'fruit' },
            { x: 620, y: 50, type: 'coin' }
        ],
        camels: [
    { x: 660, y: 270, isFinalCamel: true, useCampImage: true }
]
    }
]

