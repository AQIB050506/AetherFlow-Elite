// Emergency Vehicle Priority System
class EmergencyPriority {
    constructor() {
        this.activeEmergencies = new Map();
        this.emergencyRoutes = new Map();
        this.priorityLevels = {
            ambulance: 10,
            firetruck: 9,
            police: 8,
            hazmat: 10,
            presidential: 10,
            public_transit: 6,
            carpool: 5,
            regular: 1
        };
        
        this.emergencyLog = [];
    }

    handleEmergencyVehicle(vehicle) {
        console.log(`🚑 EMERGENCY: ${vehicle.type} detected on ${vehicle.road} road`);
        
        const emergencyId = this.generateEmergencyId();
        const route = this.calculateEmergencyRoute(vehicle);
        
        this.activeEmergencies.set(emergencyId, {
            id: emergencyId,
            vehicle: vehicle,
            route: route,
            startTime: Date.now(),
            status: 'active',
            clearedIntersections: new Set()
        });

        this.emergencyRoutes.set(emergencyId, route);
        
        // Preempt traffic signals along the route
        this.preemptRoute(route, vehicle);
        
        // Log the emergency
        this.logEmergency(emergencyId, 'activated', vehicle);
        
        return emergencyId;
    }

    calculateEmergencyRoute(vehicle) {
        // Calculate optimal route for emergency vehicle
        // In real implementation, this would use map data
        const intersections = [
            { id: 'ny1', position: { x: 400, y: 300 }, roads: ['north', 'south', 'east', 'west'] },
            { id: 'ny2', position: { x: 600, y: 300 }, roads: ['north', 'south', 'east', 'west'] },
            { id: 'ny3', position: { x: 800, y: 300 }, roads: ['north', 'south', 'east', 'west'] }
        ];

        // Simple route calculation based on vehicle's starting road
        const route = {
            vehicleId: vehicle.id,
            start: vehicle.road,
            destination: this.getRandomDestination(),
            intersections: intersections,
            estimatedTime: this.calculateETA(intersections, vehicle.maxSpeed),
            priority: this.priorityLevels[vehicle.type] || 8
        };

        return route;
    }

    preemptRoute(route, vehicle) {
        console.log(`🟢 Creating green wave for ${vehicle.type}...`);
        
        route.intersections.forEach((intersection, index) => {
            setTimeout(() => {
                this.preemptIntersection(intersection.id, vehicle, route);
                
                // Mark as cleared
                const emergency = this.activeEmergencies.get(route.vehicleId);
                if (emergency) {
                    emergency.clearedIntersections.add(intersection.id);
                }
            }, index * 2000); // Staggered preemption
        });

        // Schedule emergency completion
        setTimeout(() => {
            this.completeEmergency(route.vehicleId);
        }, route.intersections.length * 2500);
    }

    preemptIntersection(intersectionId, vehicle, route) {
        // Simulate intersection preemption
        const preemption = {
            intersectionId: intersectionId,
            vehicleId: vehicle.id,
            vehicleType: vehicle.type,
            timestamp: Date.now(),
            action: 'green_wave',
            direction: this.getVehicleDirection(vehicle, intersectionId),
            duration: 30, // seconds of green
            priority: route.priority
        };

        // Update traffic light state
        this.updateTrafficLightState(intersectionId, preemption);
        
        // Visual feedback
        this.showPreemptionVisual(intersectionId, vehicle);
        
        // Log preemption
        this.logEmergency(route.vehicleId, 'intersection_cleared', preemption);
        
        console.log(`🟢 Preempted ${intersectionId} for ${vehicle.type}`);
    }

    updateTrafficLightState(intersectionId, preemption) {
        // This would interface with the actual traffic light control system
        const event = new CustomEvent('emergencyPreemption', {
            detail: {
                intersectionId: intersectionId,
                direction: preemption.direction,
                duration: preemption.duration,
                vehicleType: preemption.vehicleType
            }
        });
        
        window.dispatchEvent(event);
    }

    showPreemptionVisual(intersectionId, vehicle) {
        // Create visual effect for emergency preemption
        const visualEffect = {
            type: 'emergency_flash',
            intersectionId: intersectionId,
            color: '#ff3838',
            duration: 5000,
            vehicle: vehicle
        };

        // Dispatch event for visualization
        const event = new CustomEvent('emergencyVisual', { detail: visualEffect });
        window.dispatchEvent(event);
    }

    hasPriority(vehicle) {
        return this.priorityLevels[vehicle.type] > 5;
    }

    getVehiclePriority(vehicle) {
        return this.priorityLevels[vehicle.type] || 1;
    }

    completeEmergency(emergencyId) {
        const emergency = this.activeEmergencies.get(emergencyId);
        if (emergency) {
            emergency.status = 'completed';
            emergency.endTime = Date.now();
            emergency.totalTime = emergency.endTime - emergency.startTime;
            
            this.logEmergency(emergencyId, 'completed', emergency);
            this.activeEmergencies.delete(emergencyId);
            this.emergencyRoutes.delete(emergencyId);
            
            console.log(`✅ Emergency ${emergencyId} completed in ${emergency.totalTime}ms`);
            
            // Show completion notification
            this.showCompletionNotification(emergency);
        }
    }

    // Utility methods
    generateEmergencyId() {
        return `emergency_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    }

    getRandomDestination() {
        const destinations = ['Hospital', 'Fire Station', 'Police Station', 'Emergency Scene'];
        return destinations[Math.floor(Math.random() * destinations.length)];
    }

    calculateETA(intersections, speed) {
        // Simplified ETA calculation
        const baseTime = intersections.length * 15; // 15 seconds per intersection
        const speedFactor = 40 / speed; // Normalize to 40 km/h
        return Math.round(baseTime * speedFactor);
    }

    getVehicleDirection(vehicle, intersectionId) {
        // Determine vehicle direction at intersection
        // Simplified logic
        const directions = {
            'north': 'southbound',
            'south': 'northbound', 
            'east': 'westbound',
            'west': 'eastbound'
        };
        return directions[vehicle.road] || 'southbound';
    }

    logEmergency(emergencyId, action, data) {
        const logEntry = {
            emergencyId: emergencyId,
            action: action,
            timestamp: Date.now(),
            data: data
        };
        
        this.emergencyLog.unshift(logEntry);
        
        // Keep only last 100 entries
        if (this.emergencyLog.length > 100) {
            this.emergencyLog.pop();
        }
    }

    showCompletionNotification(emergency) {
        const notification = {
            type: 'success',
            title: 'Emergency Route Cleared',
            message: `${emergency.vehicle.type} completed route in ${emergency.totalTime}ms`,
            duration: 5000
        };

        const event = new CustomEvent('showNotification', { detail: notification });
        window.dispatchEvent(event);
    }

    // Analytics and reporting
    getEmergencyStats() {
        const active = this.activeEmergencies.size;
        const completed = this.emergencyLog.filter(log => log.action === 'completed').length;
        const avgResponseTime = this.calculateAverageResponseTime();
        
        return {
            activeEmergencies: active,
            completedEmergencies: completed,
            averageResponseTime: avgResponseTime,
            successRate: this.calculateSuccessRate(),
            recentEmergencies: this.emergencyLog.slice(0, 5)
        };
    }

    calculateAverageResponseTime() {
        const completed = this.emergencyLog.filter(log => log.action === 'completed');
        if (completed.length === 0) return 0;
        
        const totalTime = completed.reduce((sum, log) => {
            return sum + (log.data.totalTime || 0);
        }, 0);
        
        return totalTime / completed.length;
    }

    calculateSuccessRate() {
        const total = this.emergencyLog.filter(log => log.action === 'activated').length;
        const completed = this.emergencyLog.filter(log => log.action === 'completed').length;
        
        return total > 0 ? (completed / total) * 100 : 100;
    }

    generateEmergencyReport(timeframe = 24 * 60 * 60 * 1000) {
        const now = Date.now();
        const recentLogs = this.emergencyLog.filter(log => 
            now - log.timestamp <= timeframe
        );

        const stats = this.getEmergencyStats();
        
        return {
            reportTimestamp: new Date().toISOString(),
            timeframe: timeframe,
            summary: stats,
            emergencies: recentLogs,
            recommendations: this.generateEmergencyRecommendations(recentLogs)
        };
    }

    generateEmergencyRecommendations(emergencies) {
        const recommendations = [];
        const responseTimes = emergencies
            .filter(e => e.action === 'completed')
            .map(e => e.data.totalTime);

        if (responseTimes.length > 0) {
            const avgTime = responseTimes.reduce((a, b) => a + b) / responseTimes.length;
            if (avgTime > 120000) { // 2 minutes
                recommendations.push("Consider optimizing emergency routes for faster response");
            }
        }

        return recommendations.length > 0 ? recommendations : ["Emergency response systems operating optimally"];
    }
}