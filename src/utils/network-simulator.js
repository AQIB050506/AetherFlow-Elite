// Telecom Network Condition Simulator
class NetworkSimulator {
    constructor() {
        this.conditions = {
            latency: { min: 50, max: 300, current: 100 },
            packetLoss: { rate: 0.05, current: 0 },
            bandwidth: { min: 100, max: 1000, current: 500 }, // kbps
            jitter: { min: 10, max: 100, current: 30 },
            reliability: 0.98
        };
        
        this.sensorHealth = {
            'north_camera': 0.95,
            'south_camera': 0.98,
            'east_radar': 0.92,
            'west_induction': 0.99
        };
        
        this.networkEvents = [];
    }

    async simulateNetworkCall(data, endpoint) {
        // Simulate network latency
        const latency = this.getCurrentLatency();
        await this.delay(latency);
        
        // Simulate packet loss
        if (Math.random() < this.conditions.packetLoss.rate) {
            this.logNetworkEvent('packet_loss', { endpoint, data });
            throw new Error('Network packet lost');
        }
        
        // Simulate bandwidth constraints
        if (this.conditions.bandwidth.current < 200) {
            await this.delay(100); // Additional delay for low bandwidth
        }
        
        // Simulate sensor failures
        if (this.shouldSensorFail(endpoint)) {
            this.logNetworkEvent('sensor_failure', { endpoint });
            return this.getFallbackData(endpoint);
        }
        
        this.logNetworkEvent('success', { endpoint, latency });
        return data;
    }

    getCurrentLatency() {
        // Dynamic latency based on network conditions
        const baseLatency = this.conditions.latency.current;
        const jitter = (Math.random() - 0.5) * this.conditions.jitter.current * 2;
        return Math.max(10, baseLatency + jitter);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    shouldSensorFail(endpoint) {
        const health = this.sensorHealth[endpoint] || 0.95;
        return Math.random() > health;
    }

    getFallbackData(endpoint) {
        // Provide fallback data when sensors fail
        const fallbacks = {
            'north_camera': { vehicleCount: 0, averageSpeed: 0, confidence: 0.1 },
            'south_camera': { vehicleCount: 0, averageSpeed: 0, confidence: 0.1 },
            'east_radar': { vehicleCount: 0, averageSpeed: 0, confidence: 0.1 },
            'west_induction': { vehicleCount: 0, averageSpeed: 0, confidence: 0.1 }
        };
        
        return fallbacks[endpoint] || { vehicleCount: 0, averageSpeed: 0, confidence: 0.1 };
    }

    updateNetworkConditions(trafficLoad) {
        // Dynamic network conditions based on traffic
        this.conditions.latency.current = this.conditions.latency.min + 
            (trafficLoad * (this.conditions.latency.max - this.conditions.latency.min));
        
        this.conditions.packetLoss.current = Math.min(0.2, trafficLoad * 0.15);
        this.conditions.bandwidth.current = this.conditions.bandwidth.max - 
            (trafficLoad * (this.conditions.bandwidth.max - this.conditions.bandwidth.min));
    }

    logNetworkEvent(type, details) {
        const event = {
            timestamp: Date.now(),
            type: type,
            details: details,
            conditions: { ...this.conditions }
        };
        
        this.networkEvents.unshift(event);
        
        // Keep only last 100 events
        if (this.networkEvents.length > 100) {
            this.networkEvents.pop();
        }
    }

    simulateNetworkPartition(duration) {
        // Simulate network partition (complete outage)
        console.log(`🔌 Network partition simulated for ${duration}ms`);
        
        this.conditions.latency.current = 5000; // Very high latency
        this.conditions.packetLoss.rate = 0.8; // High packet loss
        this.conditions.reliability = 0.1; // Low reliability
        
        setTimeout(() => {
            this.restoreNetwork();
        }, duration);
    }

    restoreNetwork() {
        // Restore normal network conditions
        this.conditions.latency.current = 100;
        this.conditions.packetLoss.rate = 0.05;
        this.conditions.bandwidth.current = 500;
        this.conditions.reliability = 0.98;
        
        console.log('🔌 Network conditions restored');
    }

    getNetworkStatistics() {
        const recentEvents = this.networkEvents.slice(0, 20);
        const successRate = recentEvents.filter(e => e.type === 'success').length / recentEvents.length;
        
        return {
            currentConditions: this.conditions,
            recentEvents: recentEvents,
            successRate: isNaN(successRate) ? 1 : successRate,
            sensorHealth: this.sensorHealth,
            recommendations: this.generateNetworkRecommendations()
        };
    }

    generateNetworkRecommendations() {
        const recommendations = [];
        
        if (this.conditions.latency.current > 200) {
            recommendations.push("Consider edge computing for latency-sensitive operations");
        }
        
        if (this.conditions.packetLoss.rate > 0.1) {
            recommendations.push("Implement packet retransmission and error correction");
        }
        
        Object.entries(this.sensorHealth).forEach(([sensor, health]) => {
            if (health < 0.9) {
                recommendations.push(`Schedule maintenance for ${sensor} (health: ${health})`);
            }
        });
        
        return recommendations.length > 0 ? recommendations : ["Network conditions optimal"];
    }

    // IoT Sensor Network Simulation
    simulateIoTSensorNetwork(intersections) {
        const sensorData = [];
        
        intersections.forEach(intersection => {
            const sensors = this.createSensorsForIntersection(intersection);
            sensorData.push(...sensors);
        });
        
        return sensorData;
    }

    createSensorsForIntersection(intersection) {
        const sensorTypes = [
            { type: 'camera', accuracy: 0.95, features: ['vehicle_count', 'speed_detection'] },
            { type: 'radar', accuracy: 0.98, range: 200 },
            { type: 'induction_loop', accuracy: 0.99, embedded: true },
            { type: 'acoustic', accuracy: 0.85, features: ['emergency_detection'] }
        ];
        
        return sensorTypes.map(sensorType => ({
            intersectionId: intersection.id,
            sensorId: `${intersection.id}_${sensorType.type}`,
            type: sensorType.type,
            data: this.generateSensorData(sensorType),
            health: this.sensorHealth[`${intersection.id}_${sensorType.type}`] || 0.95,
            lastMaintenance: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000, // Random within 30 days
            battery: 70 + Math.random() * 30
        }));
    }

    generateSensorData(sensorType) {
        const baseData = {
            vehicleCount: Math.floor(Math.random() * 20),
            averageSpeed: 30 + Math.random() * 40,
            timestamp: Date.now(),
            confidence: sensorType.accuracy * (0.9 + Math.random() * 0.1) // Slight variation
        };
        
        // Sensor-specific data
        switch(sensorType.type) {
            case 'camera':
                baseData.imageQuality = 0.8 + Math.random() * 0.2;
                baseData.vehicleTypes = this.detectVehicleTypes();
                break;
            case 'radar':
                baseData.range = sensorType.range;
                baseData.weatherResistance = 0.95;
                break;
            case 'induction_loop':
                baseData.activationCount = Math.floor(Math.random() * 1000);
                baseData.sensitivity = 0.98;
                break;
            case 'acoustic':
                baseData.emergencyDetected = Math.random() < 0.02;
                baseData.noiseLevel = 30 + Math.random() * 70;
                break;
        }
        
        return baseData;
    }

    detectVehicleTypes() {
        const types = ['car', 'truck', 'motorcycle', 'bus', 'emergency'];
        const detected = [];
        
        types.forEach(type => {
            if (Math.random() < 0.3) {
                detected.push(type);
            }
        });
        
        return detected.length > 0 ? detected : ['car'];
    }
}

// 5G Network Simulator
class FiveGNetworkSimulator extends NetworkSimulator {
    constructor() {
        super();
        this.conditions.latency = { min: 10, max: 50, current: 20 }; // Lower latency
        this.conditions.bandwidth = { min: 500, max: 2000, current: 1000 }; // Higher bandwidth
        this.conditions.reliability = 0.999; // Higher reliability
        
        this.networkSlices = {
            'emergency': { priority: 10, latency: 10, reliability: 0.9999 },
            'traffic_control': { priority: 8, latency: 20, reliability: 0.999 },
            'analytics': { priority: 5, latency: 50, reliability: 0.99 }
        };
    }

    async simulateNetworkCall(data, endpoint, slice = 'traffic_control') {
        const sliceConfig = this.networkSlices[slice] || this.networkSlices.traffic_control;
        
        // Apply slice-specific conditions
        const latency = sliceConfig.latency + (Math.random() - 0.5) * 10;
        await this.delay(latency);
        
        // Enhanced reliability for high-priority slices
        const effectivePacketLoss = sliceConfig.priority >= 8 ? 
            this.conditions.packetLoss.rate * 0.1 : this.conditions.packetLoss.rate;
            
        if (Math.random() < effectivePacketLoss) {
            this.logNetworkEvent('packet_loss', { endpoint, slice, data });
            throw new Error('5G Network packet lost');
        }
        
        this.logNetworkEvent('success', { endpoint, slice, latency });
        return data;
    }

    setupNetworkSlice(sliceName, config) {
        this.networkSlices[sliceName] = config;
        console.log(`🔧 5G Network slice configured: ${sliceName}`, config);
    }
}

// Export network simulators
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        NetworkSimulator,
        FiveGNetworkSimulator
    };
}