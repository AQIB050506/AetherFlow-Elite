// AetherFlow Elite - Core Simulation Engine
class AetherFlowEngine {
    constructor() {
        this.canvas = document.getElementById('trafficCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.initializeEngine();
        this.setupEventListeners();
    }

    initializeEngine() {
        this.state = {
            // Simulation state
            running: true,
            mode: 'adaptive', // 'adaptive' or 'fixed'
            scenario: 'rush-hour',
            city: 'new-york',
            visualization: '2d',
            timeScale: 1,
            
            // Traffic state
            intersections: [],
            vehicles: [],
            emergencyVehicles: [],
            trafficLights: {},
            
            // Statistics
            metrics: {
                totalVehicles: 0,
                avgWaitTime: 0,
                efficiency: 0,
                co2Reduced: 0,
                fuelSaved: 0
            },
            
            // AI and Blockchain
            predictions: [],
            ledger: [],
            lastOptimization: Date.now()
        };

        this.components = {
            ai: new PredictiveAI(),
            blockchain: new TrafficLedger(),
            emergency: new EmergencyPriority(),
            visualizer: new AdvancedVisualizer(this.canvas),
            analytics: new PerformanceMetrics()
        };

        this.initializeCity();
        this.startGameLoop();
    }

    initializeCity() {
        const cityConfig = this.getCityConfig(this.state.city);
        
        // Create intersections based on city layout
        this.state.intersections = cityConfig.intersections.map(config => 
            new Intersection(config)
        );

        // Initialize traffic lights
        this.state.intersections.forEach(intersection => {
            this.state.trafficLights[intersection.id] = {
                currentGreen: 'north',
                timer: 30,
                mode: this.state.mode
            };
        });

        this.components.visualizer.initializeScene(this.state.intersections);
    }

    getCityConfig(city) {
        const configs = {
            'new-york': {
                intersections: [
                    { id: 'ny1', x: 400, y: 300, roads: ['north', 'south', 'east', 'west'] },
                    { id: 'ny2', x: 600, y: 300, roads: ['north', 'south', 'east', 'west'] }
                ],
                trafficPattern: 'aggressive'
            },
            'london': {
                intersections: [
                    { id: 'ld1', x: 400, y: 300, roads: ['north', 'south', 'east', 'west'] }
                ],
                trafficPattern: 'moderate'
            },
            'bangalore': {
                intersections: [
                    { id: 'bg1', x: 400, y: 300, roads: ['north', 'south', 'east', 'west'] }
                ],
                trafficPattern: 'chaotic'
            }
        };
        return configs[city] || configs['new-york'];
    }

    startGameLoop() {
        const gameLoop = () => {
            if (this.state.running) {
                this.update();
                this.render();
            }
            requestAnimationFrame(gameLoop);
        };
        gameLoop();
    }

    update() {
        this.updateTraffic();
        this.updateAI();
        this.updateEmergencyVehicles();
        this.updateMetrics();
    }

    updateTraffic() {
        // Spawn new vehicles based on scenario
        this.spawnVehicles();
        
        // Update existing vehicles
        this.state.vehicles.forEach(vehicle => {
            this.updateVehicle(vehicle);
        });

        // Update traffic lights
        this.updateTrafficLights();

        // Remove vehicles that have exited
        this.state.vehicles = this.state.vehicles.filter(vehicle => 
            !vehicle.exited
        );
    }

    spawnVehicles() {
        const spawnRates = this.getSpawnRates();
        const roads = ['north', 'south', 'east', 'west'];

        roads.forEach(road => {
            if (Math.random() < spawnRates[road]) {
                this.createVehicle(road);
            }
        });

        // Occasionally spawn emergency vehicles
        if (Math.random() < 0.002) { // 0.2% chance per frame
            this.createEmergencyVehicle();
        }
    }

    getSpawnRates() {
        const scenarios = {
            'rush-hour': { north: 0.08, south: 0.07, east: 0.02, west: 0.01 },
            'emergency': { north: 0.12, south: 0.03, east: 0.02, west: 0.01 },
            'balanced': { north: 0.05, south: 0.05, east: 0.05, west: 0.05 },
            'event': { north: 0.15, south: 0.10, east: 0.08, west: 0.07 }
        };
        return scenarios[this.state.scenario] || scenarios.rush-hour;
    }

    createVehicle(road) {
        const vehicle = {
            id: `vehicle_${Date.now()}_${Math.random()}`,
            type: 'regular',
            road: road,
            position: 0,
            speed: 0,
            maxSpeed: 2 + Math.random(),
            waiting: true,
            waitTime: 0,
            color: this.getRandomColor(),
            exited: false,
            co2Emission: 0.12 // kg per minute
        };

        this.state.vehicles.push(vehicle);
        this.state.metrics.totalVehicles++;
    }

    createEmergencyVehicle() {
        const roads = ['north', 'south', 'east', 'west'];
        const road = roads[Math.floor(Math.random() * roads.length)];
        
        const emergencyVehicle = {
            id: `emergency_${Date.now()}`,
            type: 'ambulance',
            road: road,
            position: 0,
            speed: 0,
            maxSpeed: 4,
            waiting: false,
            priority: 10,
            color: '#ff3838',
            exited: false,
            flash: true
        };

        this.state.emergencyVehicles.push(emergencyVehicle);
        this.components.emergency.handleEmergencyVehicle(emergencyVehicle);
    }

    updateVehicle(vehicle) {
        const intersection = this.getVehicleIntersection(vehicle);
        const lightState = this.getTrafficLightState(intersection, vehicle.road);

        if (vehicle.type === 'ambulance' && this.components.emergency.hasPriority(vehicle)) {
            // Emergency vehicles get special treatment
            vehicle.waiting = false;
            vehicle.speed = vehicle.maxSpeed;
        } else if (lightState === 'green' && this.isRoadClear(vehicle)) {
            vehicle.waiting = false;
            vehicle.speed = vehicle.maxSpeed;
        } else {
            vehicle.waiting = true;
            vehicle.speed = 0;
            vehicle.waitTime += this.state.timeScale;
        }

        vehicle.position += vehicle.speed * this.state.timeScale;

        // Check if vehicle has exited
        if (vehicle.position > 200) { // Arbitrary exit threshold
            vehicle.exited = true;
            this.recordVehicleExit(vehicle);
        }
    }

    updateTrafficLights() {
        this.state.intersections.forEach(intersection => {
            const light = this.state.trafficLights[intersection.id];
            light.timer -= this.state.timeScale;

            if (light.timer <= 0) {
                this.optimizeIntersection(intersection);
            }
        });
    }

    optimizeIntersection(intersection) {
        const vehicleCounts = this.getVehicleCounts(intersection);
        
        if (this.state.mode === 'adaptive') {
            const optimization = this.components.ai.optimizeIntersection(
                intersection, 
                vehicleCounts,
                this.state.metrics
            );
            
            this.applyOptimization(intersection, optimization);
            this.recordBlockchainDecision(optimization);
        } else {
            // Fixed timing fallback
            this.applyFixedTiming(intersection);
        }
    }

    applyOptimization(intersection, optimization) {
        const light = this.state.trafficLights[intersection.id];
        light.currentGreen = optimization.greenRoad;
        light.timer = optimization.greenTime;
        
        // Add AI prediction to UI
        this.state.predictions.unshift({
            timestamp: new Date(),
            intersection: intersection.id,
            prediction: optimization.prediction,
            confidence: optimization.confidence
        });

        // Keep only recent predictions
        if (this.state.predictions.length > 5) {
            this.state.predictions.pop();
        }
    }

    updateAI() {
        // Update AI predictions every 5 seconds
        if (Date.now() - this.state.lastOptimization > 5000) {
            this.state.lastOptimization = Date.now();
            
            const cityPrediction = this.components.ai.predictCityTraffic(
                this.state.intersections,
                this.state.metrics
            );
            
            this.updateAIPredictions(cityPrediction);
        }
    }

    updateEmergencyVehicles() {
        this.state.emergencyVehicles.forEach(vehicle => {
            this.updateVehicle(vehicle);
        });

        this.state.emergencyVehicles = this.state.emergencyVehicles.filter(
            vehicle => !vehicle.exited
        );
    }

    updateMetrics() {
        const analytics = this.components.analytics.calculateMetrics(
            this.state.vehicles,
            this.state.emergencyVehicles,
            this.state.metrics
        );
        
        this.state.metrics = { ...this.state.metrics, ...analytics };
        this.updateUI();
    }

    render() {
        this.components.visualizer.render(
            this.state.vehicles,
            this.state.emergencyVehicles,
            this.state.trafficLights,
            this.state.intersections,
            this.state.visualization
        );
    }

    // Public API methods
    start() {
        this.state.running = true;
        this.updateSimStatus();
    }

    stop() {
        this.state.running = false;
        this.updateSimStatus();
    }

    reset() {
        this.state.vehicles = [];
        this.state.emergencyVehicles = [];
        this.state.metrics = {
            totalVehicles: 0,
            avgWaitTime: 0,
            efficiency: 0,
            co2Reduced: 0,
            fuelSaved: 0
        };
        this.state.predictions = [];
        this.state.ledger = [];
        this.initializeCity();
        this.state.running = true;
        this.updateSimStatus();
    }

    switchMode(mode) {
        this.state.mode = mode;
        this.state.intersections.forEach(intersection => {
            this.optimizeIntersection(intersection);
        });
    }

    switchScenario(scenario) {
        this.state.scenario = scenario;
        this.state.vehicles = [];
        this.state.emergencyVehicles = [];
    }

    switchVisualization(viewType) {
        this.state.visualization = viewType;
        this.components.visualizer.setView(viewType);
    }

    setTimeScale(scale) {
        this.state.timeScale = Math.max(0.25, Math.min(4, scale || 1));
        const lbl = document.getElementById('timeScaleLabel');
        if (lbl) lbl.textContent = `${this.state.timeScale.toFixed(2)}x`;
    }

    triggerEmergency() {
        this.createEmergencyVehicle();
    }

    // Utility methods
    getRandomColor() {
        const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6', '#1abc9c'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    getVehicleCounts(intersection) {
        const counts = { north: 0, south: 0, east: 0, west: 0 };
        this.state.vehicles.forEach(vehicle => {
            if (this.getVehicleIntersection(vehicle) === intersection) {
                counts[vehicle.road]++;
            }
        });
        return counts;
    }

    getVehicleIntersection(vehicle) {
        // Simple implementation - in real version, track which intersection vehicle is at
        return this.state.intersections[0];
    }

    getTrafficLightState(intersection, road) {
        const light = this.state.trafficLights[intersection.id];
        return light.currentGreen === road ? 'green' : 'red';
    }

    isRoadClear(vehicle) {
        // Check if road ahead is clear
        return true; // Simplified
    }

    recordVehicleExit(vehicle) {
        const exitRecord = {
            vehicleId: vehicle.id,
            type: vehicle.type,
            totalWait: vehicle.waitTime,
            exitTime: Date.now()
        };
        // Could be stored in blockchain
    }

    recordBlockchainDecision(decision) {
        const ledgerEntry = this.components.blockchain.recordDecision(decision);
        this.state.ledger.unshift(ledgerEntry);
        
        if (this.state.ledger.length > 10) {
            this.state.ledger.pop();
        }
    }

    updateAIPredictions(prediction) {
        // Update AI predictions display
    }

    updateUI() {
        // Update DOM elements with current metrics
        const elements = {
            vehicleCount: this.state.metrics.totalVehicles,
            avgWaitTime: `${Math.round(this.state.metrics.avgWaitTime)}s`,
            efficiency: `${Math.round(this.state.metrics.efficiency)}%`,
            co2Reduced: `${Math.round(this.state.metrics.co2Reduced)}kg`
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) element.textContent = value;
        });

        // Update AI predictions
        this.updateAIDisplay();
        
        // Update blockchain ledger
        this.updateLedgerDisplay();
    }

    updateAIDisplay() {
        const container = document.getElementById('aiPredictions');
        if (!container) return;

        container.innerHTML = this.state.predictions.map(pred => `
            <div class="prediction-item">
                <strong>${pred.intersection}</strong>: ${pred.prediction}
                <br><small>Confidence: ${Math.round(pred.confidence * 100)}%</small>
            </div>
        `).join('');
    }

    updateLedgerDisplay() {
        const container = document.getElementById('ledgerEntries');
        if (!container) return;

        container.innerHTML = this.state.ledger.map(entry => `
            <div class="ledger-entry">
                <strong>${entry.intersection}</strong>: ${entry.action}
                <br><small>${new Date(entry.timestamp).toLocaleTimeString()}</small>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Mode toggle
        const modeBtn = document.getElementById('toggleMode');
        if (modeBtn) {
            modeBtn.addEventListener('click', () => {
                const newMode = this.state.mode === 'adaptive' ? 'fixed' : 'adaptive';
                this.switchMode(newMode);
                modeBtn.textContent = `Switch to ${newMode === 'adaptive' ? 'Fixed' : 'Adaptive'} Timing`;
            });
        }

        // Emergency button
        const emergencyBtn = document.getElementById('emergencyBtn');
        if (emergencyBtn) {
            emergencyBtn.addEventListener('click', () => {
                this.triggerEmergency();
            });
        }

        // Scenario selector
        const scenarioSelect = document.getElementById('scenarioSelector');
        if (scenarioSelect) {
            scenarioSelect.addEventListener('change', (e) => {
                this.switchScenario(e.target.value);
            });
        }

        // City selector
        const citySelect = document.getElementById('citySelector');
        if (citySelect) {
            citySelect.addEventListener('change', (e) => {
                this.state.city = e.target.value;
                this.initializeCity();
            });
        }

        // Start/Pause/Reset controls
        const startBtn = document.getElementById('startBtn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.start());
        }
        const pauseBtn = document.getElementById('pauseBtn');
        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => this.stop());
        }
        const resetBtn = document.getElementById('resetBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.reset());
        }

        // Initialize status indicator once
        this.updateSimStatus();
    }

    updateSimStatus() {
        const el = document.getElementById('simStatus');
        if (!el) return;
        if (this.state.running) {
            el.textContent = 'Running';
            el.classList.remove('paused');
            el.classList.add('running');
        } else {
            el.textContent = 'Paused';
            el.classList.remove('running');
            el.classList.add('paused');
        }
    }
}

// Supporting Classes
class Intersection {
    constructor(config) {
        this.id = config.id;
        this.x = config.x;
        this.y = config.y;
        this.roads = config.roads;
    }
}

// Initialize when script loads
if (typeof window !== 'undefined') {
    window.AetherFlowEngine = AetherFlowEngine;
}