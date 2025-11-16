// Green Wave Coordination System
class GreenWaveCreator {
    constructor() {
        this.coordinatedIntersections = new Map();
        this.greenWaves = new Map();
        this.waveConfigs = {
            default: { speed: 40, cycleLength: 120, coordination: 'progressive' },
            emergency: { speed: 60, cycleLength: 90, coordination: 'synchronous' },
            rush_hour: { speed: 30, cycleLength: 150, coordination: 'adaptive' }
        };
    }

    createGreenWave(intersections, mainDirection, config = 'default') {
        const waveConfig = this.waveConfigs[config] || this.waveConfigs.default;
        const waveId = `wave_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
        
        // Calculate optimal offsets for progressive signal timing
        const coordinatedPlan = this.calculateProgressiveTiming(intersections, mainDirection, waveConfig);
        
        const greenWave = {
            id: waveId,
            intersections: intersections,
            mainDirection: mainDirection,
            config: waveConfig,
            plan: coordinatedPlan,
            startTime: Date.now(),
            status: 'active',
            effectiveness: 0
        };
        
        this.greenWaves.set(waveId, greenWave);
        this.applyCoordination(intersections, coordinatedPlan);
        
        console.log(`🌊 Green Wave ${waveId} created for ${mainDirection} direction`);
        return waveId;
    }

    calculateProgressiveTiming(intersections, direction, config) {
        const plan = {};
        const distances = this.calculateIntersectionDistances(intersections);
        
        intersections.forEach((intersection, index) => {
            const travelTime = this.calculateTravelTime(distances, index, config.speed);
            const offset = (index * config.cycleLength) / intersections.length;
            
            plan[intersection.id] = {
                offset: offset,
                greenDuration: this.calculateGreenDuration(intersection, direction),
                cycleLength: config.cycleLength,
                coordination: config.coordination,
                wavePosition: index,
                expectedArrival: travelTime
            };
        });
        
        return plan;
    }

    calculateIntersectionDistances(intersections) {
        const distances = [];
        
        for (let i = 0; i < intersections.length - 1; i++) {
            const current = intersections[i];
            const next = intersections[i + 1];
            const distance = Math.sqrt(
                Math.pow(next.x - current.x, 2) + Math.pow(next.y - current.y, 2)
            );
            distances.push(distance);
        }
        
        return distances;
    }

    calculateTravelTime(distances, fromIndex, speed) {
        // Calculate travel time from start to given intersection
        let totalDistance = 0;
        for (let i = 0; i < fromIndex && i < distances.length; i++) {
            totalDistance += distances[i];
        }
        
        // Convert to time (distance in meters, speed in km/h)
        const timeHours = totalDistance / 1000 / speed;
        return timeHours * 3600 * 1000; // Convert to milliseconds
    }

    calculateGreenDuration(intersection, direction) {
        // Base duration with adjustment for intersection importance
        const baseDuration = 30;
        const importanceFactor = this.getIntersectionImportance(intersection);
        
        return baseDuration * importanceFactor;
    }

    getIntersectionImportance(intersection) {
        // Determine intersection importance based on traffic volume
        // In real implementation, use historical data
        return 1.0 + (Math.random() * 0.5); // 1.0 to 1.5
    }

    applyCoordination(intersections, plan) {
        intersections.forEach(intersection => {
            const intersectionPlan = plan[intersection.id];
            if (intersectionPlan) {
                this.coordinatedIntersections.set(intersection.id, {
                    ...intersectionPlan,
                    lastUpdate: Date.now(),
                    waveId: plan.waveId
                });
                
                // Apply the coordination to traffic lights
                this.updateTrafficLightCoordination(intersection.id, intersectionPlan);
            }
        });
    }

    updateTrafficLightCoordination(intersectionId, plan) {
        // This would interface with actual traffic light controllers
        const coordinationEvent = new CustomEvent('trafficLightCoordination', {
            detail: {
                intersectionId: intersectionId,
                plan: plan,
                timestamp: Date.now()
            }
        });
        
        window.dispatchEvent(coordinationEvent);
        
        console.log(`🟢 Coordinated ${intersectionId}: offset=${plan.offset}s, duration=${plan.greenDuration}s`);
    }

    // Adaptive coordination based on real-time traffic
    adaptGreenWave(waveId, realTimeTraffic) {
        const wave = this.greenWaves.get(waveId);
        if (!wave) return;
        
        const newPlan = this.recalculateWaveTiming(wave, realTimeTraffic);
        wave.plan = newPlan;
        wave.lastAdaptation = Date.now();
        
        this.applyCoordination(wave.intersections, newPlan);
        
        console.log(`🔧 Green Wave ${waveId} adapted to current traffic conditions`);
    }

    recalculateWaveTiming(wave, realTimeTraffic) {
        const newPlan = { ...wave.plan };
        const avgSpeed = this.calculateAverageSpeed(realTimeTraffic);
        
        // Adjust wave speed based on current traffic conditions
        const adaptedSpeed = Math.max(20, Math.min(80, avgSpeed * 1.2));
        
        wave.intersections.forEach(intersection => {
            if (newPlan[intersection.id]) {
                // Adjust timing based on current speed
                const travelTime = this.calculateTravelTime(
                    this.calculateIntersectionDistances(wave.intersections),
                    newPlan[intersection.id].wavePosition,
                    adaptedSpeed
                );
                
                newPlan[intersection.id].expectedArrival = travelTime;
                newPlan[intersection.id].effectiveSpeed = adaptedSpeed;
            }
        });
        
        return newPlan;
    }

    calculateAverageSpeed(trafficData) {
        const speeds = trafficData.map(data => data.averageSpeed || 40);
        return speeds.reduce((a, b) => a + b, 0) / speeds.length;
    }

    // Multi-arterial coordination
    createMultiArterialCoordination(arterials) {
        const coordinationPlan = {};
        
        arterials.forEach(arterial => {
            const waveId = this.createGreenWave(
                arterial.intersections, 
                arterial.direction, 
                arterial.config
            );
            
            coordinationPlan[arterial.name] = {
                waveId: waveId,
                priority: arterial.priority || 5,
                conflicts: this.identifyConflicts(arterial, arterials)
            };
        });
        
        this.resolveConflicts(coordinationPlan);
        return coordinationPlan;
    }

    identifyConflicts(currentArterial, allArterials) {
        const conflicts = [];
        
        allArterials.forEach(arterial => {
            if (arterial.name !== currentArterial.name) {
                // Check if arterials intersect
                const intersecting = this.doArterialsIntersect(currentArterial, arterial);
                if (intersecting) {
                    conflicts.push({
                        arterial: arterial.name,
                        intersection: intersecting,
                        severity: this.calculateConflictSeverity(currentArterial, arterial)
                    });
                }
            }
        });
        
        return conflicts;
    }

    doArterialsIntersect(arterial1, arterial2) {
        // Simplified intersection detection
        // In real implementation, use geographic data
        return arterial1.intersections.find(i1 => 
            arterial2.intersections.find(i2 => i1.id === i2.id)
        );
    }

    calculateConflictSeverity(arterial1, arterial2) {
        // Calculate conflict severity based on traffic volumes and geometry
        const volume1 = this.estimateTrafficVolume(arterial1);
        const volume2 = this.estimateTrafficVolume(arterial2);
        
        return (volume1 + volume2) / 100; // Simplified metric
    }

    estimateTrafficVolume(arterial) {
        // Estimate traffic volume for arterial
        return arterial.intersections.length * 50; // Simplified
    }

    resolveConflicts(coordinationPlan) {
        // Resolve conflicts between different green waves
        Object.values(coordinationPlan).forEach(plan => {
            plan.conflicts.forEach(conflict => {
                this.adjustForConflict(plan, conflict, coordinationPlan);
            });
        });
    }

    adjustForConflict(plan, conflict, allPlans) {
        const conflictingPlan = allPlans[conflict.arterial];
        
        if (plan.priority > conflictingPlan.priority) {
            // This arterial has higher priority
            console.log(`🔄 Resolving conflict: ${plan.waveId} has priority over ${conflictingPlan.waveId}`);
        } else if (plan.priority < conflictingPlan.priority) {
            // Other arterial has higher priority
            console.log(`🔄 Adjusting ${plan.waveId} for higher priority arterial ${conflictingPlan.waveId}`);
        } else {
            // Equal priority - find compromise
            console.log(`🔄 Finding compromise between ${plan.waveId} and ${conflictingPlan.waveId}`);
        }
    }

    // Monitoring and optimization
    monitorWaveEffectiveness(waveId) {
        const wave = this.greenWaves.get(waveId);
        if (!wave) return null;
        
        const effectiveness = this.calculateWaveEffectiveness(wave);
        wave.effectiveness = effectiveness;
        wave.lastEvaluation = Date.now();
        
        return {
            waveId: waveId,
            effectiveness: effectiveness,
            status: effectiveness > 0.7 ? 'high' : effectiveness > 0.5 ? 'medium' : 'low',
            recommendations: this.generateWaveRecommendations(wave, effectiveness)
        };
    }

    calculateWaveEffectiveness(wave) {
        // Calculate how effective the green wave is
        // In real implementation, use vehicle progression data
        const baseEffectiveness = 0.8;
        const trafficFactor = Math.random() * 0.3; // Simulated variation
        const timeFactor = this.calculateTimeFactor(wave);
        
        return Math.min(1, baseEffectiveness + trafficFactor + timeFactor);
    }

    calculateTimeFactor(wave) {
        // Effectiveness decreases over time as traffic patterns change
        const hoursActive = (Date.now() - wave.startTime) / (1000 * 60 * 60);
        return Math.max(0, 0.1 - (hoursActive * 0.01));
    }

    generateWaveRecommendations(wave, effectiveness) {
        const recommendations = [];
        
        if (effectiveness < 0.6) {
            recommendations.push("Consider recalibrating wave timing for current traffic patterns");
        }
        
        if (effectiveness < 0.4) {
            recommendations.push("Wave may need complete reconfiguration");
        }
        
        if (wave.config.coordination === 'progressive' && effectiveness < 0.7) {
            recommendations.push("Try adaptive coordination mode");
        }
        
        return recommendations.length > 0 ? recommendations : ["Wave operating effectively"];
    }

    getSystemStatistics() {
        const activeWaves = Array.from(this.greenWaves.values()).filter(wave => 
            wave.status === 'active'
        );
        
        const avgEffectiveness = activeWaves.length > 0 ? 
            activeWaves.reduce((sum, wave) => sum + (wave.effectiveness || 0), 0) / activeWaves.length : 0;
        
        return {
            totalWaves: this.greenWaves.size,
            activeWaves: activeWaves.length,
            averageEffectiveness: avgEffectiveness,
            coordinatedIntersections: this.coordinatedIntersections.size,
            recentAdaptations: activeWaves.filter(wave => 
                wave.lastAdaptation && (Date.now() - wave.lastAdaptation < 300000) // 5 minutes
            ).length
        };
    }
}

// Export Green Wave system
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GreenWaveCreator;
}