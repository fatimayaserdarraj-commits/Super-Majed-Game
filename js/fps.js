// Performance Monitoring System
export const performanceMonitor = {
    // FPS tracking
    frameCount: 0,
    lastTime: performance.now(),
    currentFPS: 60,
    averageFPS: 60,
    minFPS: 60,
    maxFPS: 60,
    
    // Frame time tracking
    frameTime: 0,
    lastFrameTime: performance.now(),
    
    // History for averaging
    fpsHistory: [],
    maxHistoryLength: 60,
    
    // Performance thresholds
    targetFPS: 60,
    frameBudget: 1000 / 60, // ~16.67ms per frame
    
    // Initialize monitoring
    init() {
        this.lastTime = performance.now()
        this.lastFrameTime = performance.now()
        this.fpsHistory = []
        this.frameCount = 0
    },
    
    // Measure frame performance
    measure(currentTime) {
        // Calculate delta time
        const delta = currentTime - this.lastTime
        
        // Update frame time
        this.frameTime = currentTime - this.lastFrameTime
        this.lastFrameTime = currentTime
        
        // Increment frame count
        this.frameCount++
        
        // Update FPS every second (1000ms)
        if (delta >= 1000) {
            this.currentFPS = Math.round((this.frameCount * 1000) / delta)
            
            // Update history for averaging
            this.fpsHistory.push(this.currentFPS)
            if (this.fpsHistory.length > this.maxHistoryLength) {
                this.fpsHistory.shift()
            }
            
            // Calculate average FPS
            const sum = this.fpsHistory.reduce((a, b) => a + b, 0)
            this.averageFPS = Math.round(sum / this.fpsHistory.length)
            
            // Track min and max FPS
            this.minFPS = Math.min(...this.fpsHistory)
            this.maxFPS = Math.max(...this.fpsHistory)
            
            // Reset counter
            this.frameCount = 0
            this.lastTime = currentTime
            
            // Log performance metrics
            this.logPerformance()
        }
        
        return this.frameTime
    },
    
    // Get formatted frame time
    getFrameTimeMs() {
        return this.frameTime.toFixed(2) + 'ms'
    },
    
    // Check if frame drop occurred
    hasFrameDrop() {
        return this.frameTime > this.frameBudget
    },
    
    // Log performance to console
    logPerformance() {
        const status = this.currentFPS >= 55 ? '✓' : (this.currentFPS >= 30 ? '⚠' : '✗')
        console.log(
            `%c[PERF] FPS: ${this.currentFPS} | ` +
            `AVG: ${this.averageFPS} | ` +
            `MIN: ${this.minFPS} | ` +
            `FRAME: ${this.getFrameTime()} ${status}`,
            this.currentFPS >= 55 ? 'color: #44ff44' : (this.currentFPS >= 30 ? 'color: #ffff44' : 'color: #ff4444')
        )
        
        // Warn about frame drops
        if (this.hasFrameDrop()) {
            console.warn(`[PERF] Frame drop detected: ${this.getFrameTimeMs()} (budget: ${this.frameBudget.toFixed(2)}ms)`)
        }
    },
    
    // Get formatted frame time string
    getFrameTime() {
        const ms = this.frameTime.toFixed(2)
        const color = this.frameTime <= this.frameBudget ? '#44ff44' : 
                      (this.frameTime <= this.frameBudget * 1.5 ? '#ffff44' : '#ff4444')
        return `%c${ms}ms`
    },
    
    // Update display elements
    updateDisplay() {
        const fpsElement = document.getElementById('perf-fps')
        const avgFpsElement = document.getElementById('perf-avg-fps')
        const minFpsElement = document.getElementById('perf-min-fps')
        const frameTimeElement = document.getElementById('perf-frame-time')
        
        if (fpsElement) {
            fpsElement.textContent = this.currentFPS
            fpsElement.className = this.currentFPS >= 55 ? '' : 
                                   (this.currentFPS >= 30 ? 'warning' : 'critical')
        }
        
        if (avgFpsElement) {
            avgFpsElement.textContent = this.averageFPS
        }
        
        if (minFpsElement) {
            minFpsElement.textContent = this.minFPS
        }
        
        if (frameTimeElement) {
            frameTimeElement.textContent = this.getFrameTimeMs()
            // Color code frame time
            if (this.frameTime <= this.frameBudget) {
                frameTimeElement.style.color = '#44ff44'
            } else if (this.frameTime <= this.frameBudget * 1.5) {
                frameTimeElement.style.color = '#ffff44'
            } else {
                frameTimeElement.style.color = '#ff6644'
            }
        }
    },
    
    // Reset performance stats
    reset() {
        this.frameCount = 0
        this.lastTime = performance.now()
        this.lastFrameTime = performance.now()
        this.fpsHistory = []
        this.currentFPS = 60
        this.averageFPS = 60
        this.minFPS = 60
        this.maxFPS = 60
    }
}
