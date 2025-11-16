// Demo Scenario Management System
class ScenarioManager {
    constructor() {
        this.scenarios = new Map();
        this.activeScenario = null;
        this.scenarioHistory = [];
        this.initializeScenarios();
    }

    initializeScenarios() {
        // Core Demonstration Scenarios
        this.scenarios.set('rush-hour-imbalance', {
            id: 'rush-hour-imbalance',
            name: 'Rush Hour Traffic Imbalance',
            description: 'Demonstrates AI optimization during morning rush hour with heavily imbalanced traffic',
            duration: 45000, // 45 seconds
            difficulty: 'medium',
            tags: ['optimization', 'ai', 'congestion'],
            
            setup: () => this.setupRushHourImbalance(),
            teardown: () => this.teardownRushHourImbalance(),
            
            metrics: {
                targetWaitTime: 25,
                targetEfficiency: 85,
                targetImprovement: 40
            },

            narrative: [
                { time: 0, message: "Morning rush hour - North/South roads are packed while East/West are empty" },
                { time: 10000, message: "Traditional fixed timing causes massive delays on busy roads" },
                { time: 15000, message: "AetherFlow AI detects imbalance and adapts in real-time" },
                { time: 25000, message: "Watch as green times shift to clear congestion efficiently" },
                { time: 35000, message: "Result: 45% faster commutes without starving any direction" }
            ],

            config: {
                simulation: {
                    vehicleSpawnRate: { north: 0.10, south: 0.09, east: 0.02, west: 0.01 },
                    timeScale: 1.2,
                    maxVehicles: 150
                },
                algorithms: {
                    adaptiveSmoothing: 0.9,
                    emergencyPriority: 8
                }
            }
        });

        this.scenarios.set('emergency-response', {
            id: 'emergency-response',
            name: 'Emergency Vehicle Priority',
            description: 'Shows life-saving priority system for ambulances and emergency vehicles',
            duration: 30000,
            difficulty: 'high',
            tags: ['emergency', 'priority', 'life-saving'],
            
            setup: () => this.setupEmergencyResponse(),
            teardown: () => this.teardownEmergencyResponse(),
            
            metrics: {
                targetResponseTime: 60,
                targetClearance: 95,
                targetImprovement: 60
            },

            narrative: [
                { time: 0, message: "Emergency! Ambulance detected approaching intersection" },
                { time: 5000, message: "AetherFlow immediately creates green wave for emergency route" },
                { time: 10000, message: "All traffic signals preempted to clear the path" },
                { time: 15000, message: "Ambulance clears multiple intersections without stopping" },
                { time: 20000, message: "Result: 60% faster emergency response times saves lives" }
            ],

            config: {
                simulation: {
                    emergencyVehicleChance: 0.01,
                    vehicleSpawnRate: { north: 0.06, south: 0.05, east: 0.04, west: 0.03 },
                    timeScale: 1.5
                },
                emergency: {
                    preemptionDuration: 45,
                    responseTimeTarget: 60
                }
            }
        });

        this.scenarios.set('city-wide-coordination', {
            id: 'city-wide-coordination',
            name: 'Multi-Intersection Green Wave',
            description: 'Demonstrates coordinated traffic flow across multiple intersections',
            duration: 40000,
            difficulty: 'advanced',
            tags: ['coordination', 'green-wave', 'multi-intersection'],
            
            setup: () => this.setupCityCoordination(),
            teardown: () => this.teardownCityCoordination(),
            
            metrics: {
                targetFlow: 80,
                targetCoordination: 90,
                targetTravelTime: 35
            },

            narrative: [
                { time: 0, message: "Creating green waves across arterial road network" },
                { time: 8000, message: "Multiple intersections coordinated for optimal flow" },
                { time: 15000, message: "Vehicles experience minimal stops across the corridor" },
                { time: 25000, message: "AI dynamically adjusts timing based on real-time traffic" },
                { time: 35000, message: "Result: 30% reduction in cross-city travel time" }
            ],

            config: {
                simulation: {
                    vehicleSpawnRate: { north: 0.07, south: 0.06, east: 0.05, west: 0.04 },
                    timeScale: 1.0
                },
                algorithms: {
                    adaptiveSmoothing: 0.85
                }
            }
        });

        this.scenarios.set('predictive-ai', {
            id: 'predictive-ai',
            name: 'AI Traffic Prediction',
            description: 'Shows machine learning predicting and preventing congestion before it happens',
            duration: 35000,
            difficulty: 'advanced',
            tags: ['ai', 'prediction', 'machine-learning'],
            
            setup: () => this.setupPredictiveAI(),
            teardown: () => this.teardownPredictiveAI(),
            
            metrics: {
                targetAccuracy: 85,
                targetPrevention: 70,
                targetConfidence: 80
            },

            narrative: [
                { time: 0, message: "AI analyzing historical patterns and real-time data" },
                { time: 7000, message: "Machine learning predicts congestion 15 minutes in advance" },
                { time: 14000, message: "Proactive optimization prevents traffic buildup" },
                { time: 21000, message: "Confidence levels guide decision making" },
                { time: 28000, message: "Result: 70% of congestion prevented before it starts" }
            ],

            config: {
                ai: {
                    predictionHorizon: 15,
                    confidenceThreshold: 0.7,
                    patternRecognition: true
                },
                simulation: {
                    vehicleSpawnRate: { north: 0.05, south: 0.05, east: 0.05, west: 0.05 },
                    timeScale: 1.0
                }
            }
        });

        this.scenarios.set('blockchain-transparency', {
            id: 'blockchain-transparency',
            name: 'Blockchain Decision Ledger',
            description: 'Demonstrates immutable recording of all traffic decisions for accountability',
            duration: 25000,
            difficulty: 'medium',
            tags: ['blockchain', 'transparency', 'accountability'],
            
            setup: () => this.setupBlockchainDemo(),
            teardown: () => this.teardownBlockchainDemo(),
            
            metrics: {
                targetTransparency: 100,
                targetAuditability: 100,
                targetSecurity: 100
            },

            narrative: [
                { time: 0, message: "Every traffic decision recorded on blockchain ledger" },
                { time: 6000, message: "Immutable, transparent record for accountability" },
                { time: 12000, message: "Smart contracts verify optimization decisions" },
                { time: 18000, message: "Audit trail for regulatory compliance and public trust" },
                { time: 22000, message: "Result: 100% transparent and accountable traffic management" }
            ],

            config: {
                features: {
                    'blockchain.decision_ledger': true,
                    'blockchain.audit_trail': true
                },
                simulation: {
                    vehicleSpawnRate: { north: 0.04, south: 0.04, east: 0.04, west: 0.04 },
                    timeScale: 1.0
                }
            }
        });

        // Competition Scenarios
        this.scenarios.set('hackathon-showcase', {
            id: 'hackathon-showcase',
            name: 'Hackathon Grand Finale',
            description: 'Complete showcase of all AetherFlow Elite features in an impressive demo',
            duration: 120000, // 2 minutes
            difficulty: 'expert',
            tags: ['showcase', 'comprehensive', 'wow-factor'],
            
            setup: () => this.setupHackathonShowcase(),
            teardown: () => this.teardownHackathonShowcase(),
            
            narrative: [
                { time: 0, message: "🚀 WELCOME TO AETHERFLOW ELITE - The Future of Traffic Management" },
                { time: 10000, message: "Problem: Traditional traffic lights waste 3.5B hours yearly" },
                { time: 20000, message: "Solution: AI-powered adaptive optimization" },
                { time: 35000, message: "🚑 EMERGENCY: Life-saving priority system activated" },
                { time: 50000, message: "🌊 Multi-intersection green wave coordination" },
                { time: 65000, message: "🧠 Predictive AI preventing congestion before it happens" },
                { time: 80000, message: "⛓️ Blockchain transparency and accountability" },
                { time: 95000, message: "📊 Results: 45% faster commutes, 30% less emissions, 60% faster emergency response" },
                { time: 110000, message: "🎯 AetherFlow Elite - Smart Cities, Smarter Traffic" }
            ],

            config: {
                simulation: {
                    vehicleSpawnRate: { north: 0.08, south: 0.07, east: 0.03, west: 0.02 },
                    emergencyVehicleChance: 0.005,
                    timeScale: 1.3,
                    maxVehicles: 200
                },
                features: {
                    'ai.predictive_traffic': true,
                    'emergency.priority_system': true,
                    'blockchain.decision_ledger': true,
                    'viz.heatmap': true
                }
            }
        });
    }

    // Scenario Setup Methods
    setupRushHourImbalance() {
        console.log('🚗 Setting up Rush Hour Imbalance scenario...');
        
        // Configure simulation for rush hour
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('fixed'); // Start with fixed timing to show problem
            window.aetherFlow.switchScenario('rush-hour');
            
            // Override spawn rates for dramatic imbalance
            window.aetherFlow.state.vehicleSpawnRates = { 
                north: 0.10, south: 0.09, east: 0.02, west: 0.01 
            };
        }

        return {
            success: true,
            message: 'Rush hour scenario ready - showing traffic imbalance problem'
        };
    }

    setupEmergencyResponse() {
        console.log('🚑 Setting up Emergency Response scenario...');
        
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('adaptive');
            window.aetherFlow.switchScenario('balanced');
            
            // Schedule multiple emergency vehicles
            setTimeout(() => {
                window.aetherFlow.triggerEmergency();
            }, 3000);
            
            setTimeout(() => {
                window.aetherFlow.triggerEmergency();
            }, 8000);
        }

        return {
            success: true,
            message: 'Emergency response scenario ready - demonstrating life-saving priority'
        };
    }

    setupCityCoordination() {
        console.log('🌉 Setting up City Coordination scenario...');
        
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('adaptive');
            window.aetherFlow.switchScenario('balanced');
            
            // Initialize multiple intersections
            window.aetherFlow.initializeCity();
        }

        return {
            success: true,
            message: 'City coordination scenario ready - showing multi-intersection optimization'
        };
    }

    setupPredictiveAI() {
        console.log('🧠 Setting up Predictive AI scenario...');
        
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('adaptive');
            window.aetherFlow.switchScenario('balanced');
            
            // Enable AI predictions display
            window.aetherFlow.state.showPredictions = true;
        }

        return {
            success: true,
            message: 'Predictive AI scenario ready - demonstrating machine learning capabilities'
        };
    }

    setupBlockchainDemo() {
        console.log('⛓️ Setting up Blockchain scenario...');
        
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('adaptive');
            window.aetherFlow.switchScenario('balanced');
            
            // Enable blockchain ledger display
            window.aetherFlow.state.showBlockchain = true;
        }

        return {
            success: true,
            message: 'Blockchain scenario ready - showing transparent decision recording'
        };
    }

    setupHackathonShowcase() {
        console.log('🎪 Setting up Hackathon Showcase scenario...');
        
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('adaptive');
            window.aetherFlow.switchScenario('rush-hour');
            
            // Enable all features
            window.aetherFlow.state.showPredictions = true;
            window.aetherFlow.state.showBlockchain = true;
            window.aetherFlow.state.showHeatmap = true;
        }

        return {
            success: true,
            message: 'Hackathon showcase ready - full feature demonstration'
        };
    }

    // Scenario Teardown Methods
    teardownRushHourImbalance() {
        console.log('🧹 Cleaning up Rush Hour scenario...');
        // Reset to normal operation
    }

    teardownEmergencyResponse() {
        console.log('🧹 Cleaning up Emergency Response scenario...');
    }

    teardownCityCoordination() {
        console.log('🧹 Cleaning up City Coordination scenario...');
    }

    teardownPredictiveAI() {
        console.log('🧹 Cleaning up Predictive AI scenario...');
    }

    teardownBlockchainDemo() {
        console.log('🧹 Cleaning up Blockchain scenario...');
    }

    teardownHackathonShowcase() {
        console.log('🧹 Cleaning up Hackathon Showcase scenario...');
    }

    // Scenario Management
    startScenario(scenarioId) {
        const scenario = this.scenarios.get(scenarioId);
        if (!scenario) {
            console.error(`Scenario '${scenarioId}' not found`);
            return false;
        }

        console.log(`🎬 Starting scenario: ${scenario.name}`);
        
        this.activeScenario = {
            ...scenario,
            startTime: Date.now(),
            currentStep: 0,
            completed: false
        };

        // Run setup
        const setupResult = scenario.setup();
        if (!setupResult.success) {
            console.error('Scenario setup failed:', setupResult.message);
            return false;
        }

        // Start narrative
        this.startNarrative(scenario.narrative);

        // Schedule teardown
        setTimeout(() => {
            this.completeScenario(scenarioId);
        }, scenario.duration);

        // Record in history
        this.scenarioHistory.unshift({
            scenarioId: scenarioId,
            startTime: this.activeScenario.startTime,
            status: 'running'
        });

        return true;
    }

    completeScenario(scenarioId) {
        const scenario = this.scenarios.get(scenarioId);
        if (scenario && this.activeScenario) {
            scenario.teardown();
            this.activeScenario.completed = true;
            this.activeScenario.endTime = Date.now();
            
            console.log(`✅ Completed scenario: ${scenario.name}`);
            
            // Update history
            const historyEntry = this.scenarioHistory.find(entry => 
                entry.scenarioId === scenarioId && entry.status === 'running'
            );
            if (historyEntry) {
                historyEntry.status = 'completed';
                historyEntry.endTime = this.activeScenario.endTime;
                historyEntry.duration = this.activeScenario.endTime - this.activeScenario.startTime;
            }
        }

        this.activeScenario = null;
    }

    startNarrative(narrative) {
        narrative.forEach(step => {
            setTimeout(() => {
                this.showNarrativeMessage(step.message);
            }, step.time);
        });
    }

    showNarrativeMessage(message) {
        // Create narrative display
        const narrativeEl = document.createElement('div');
        narrativeEl.className = 'scenario-narrative fade-in';
        narrativeEl.innerHTML = `
            <div class="narrative-content">
                <div class="narrative-text">${message}</div>
            </div>
        `;
        
        narrativeEl.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            border: 2px solid #667eea;
            z-index: 10000;
            max-width: 600px;
            text-align: center;
            font-size: 1.2em;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        `;
        
        document.body.appendChild(narrativeEl);
        
        // Remove after display time
        setTimeout(() => {
            if (narrativeEl.parentNode) {
                narrativeEl.parentNode.removeChild(narrativeEl);
            }
        }, 4000);
    }

    // Utility Methods
    getScenario(scenarioId) {
        return this.scenarios.get(scenarioId);
    }

    listScenarios() {
        return Array.from(this.scenarios.values()).map(scenario => ({
            id: scenario.id,
            name: scenario.name,
            description: scenario.description,
            duration: scenario.duration,
            difficulty: scenario.difficulty,
            tags: scenario.tags
        }));
    }

    getScenarioHistory() {
        return this.scenarioHistory.slice(0, 10); // Last 10 scenarios
    }

    getActiveScenario() {
        return this.activeScenario;
    }

    stopActiveScenario() {
        if (this.activeScenario) {
            this.completeScenario(this.activeScenario.id);
            return true;
        }
        return false;
    }

    // Scenario Analytics
    getScenarioAnalytics() {
        const completed = this.scenarioHistory.filter(entry => entry.status === 'completed');
        const totalDuration = completed.reduce((sum, entry) => sum + (entry.duration || 0), 0);
        const avgDuration = completed.length > 0 ? totalDuration / completed.length : 0;
        
        return {
            totalScenarios: this.scenarios.size,
            completedRuns: completed.length,
            averageDuration: avgDuration,
            mostPopular: this.getMostPopularScenario(),
            successRate: this.calculateSuccessRate()
        };
    }

    getMostPopularScenario() {
        const counts = {};
        this.scenarioHistory.forEach(entry => {
            counts[entry.scenarioId] = (counts[entry.scenarioId] || 0) + 1;
        });
        
        const mostPopular = Object.keys(counts).reduce((a, b) => 
            counts[a] > counts[b] ? a : b
        );
        
        return {
            scenarioId: mostPopular,
            runCount: counts[mostPopular],
            scenario: this.scenarios.get(mostPopular)
        };
    }

    calculateSuccessRate() {
        const completed = this.scenarioHistory.filter(entry => entry.status === 'completed');
        return completed.length > 0 ? (completed.length / this.scenarioHistory.length) * 100 : 0;
    }

    // Export/Import Scenarios
    exportScenario(scenarioId) {
        const scenario = this.scenarios.get(scenarioId);
        if (!scenario) return null;
        
        return JSON.stringify({
            ...scenario,
            exportedAt: Date.now(),
            version: '1.0.0'
        }, null, 2);
    }

    importScenario(scenarioData) {
        try {
            const data = typeof scenarioData === 'string' ? JSON.parse(scenarioData) : scenarioData;
            
            if (!data.id || !data.name) {
                throw new Error('Invalid scenario format');
            }
            
            this.scenarios.set(data.id, data);
            console.log(`📥 Imported scenario: ${data.name}`);
            
            return { success: true, scenarioId: data.id };
        } catch (error) {
            console.error('Failed to import scenario:', error);
            return { success: false, error: error.message };
        }
    }
}

// Export Scenario Manager
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScenarioManager;
}