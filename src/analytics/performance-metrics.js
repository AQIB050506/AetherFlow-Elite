// Performance Metrics and Analytics
class PerformanceMetrics {
    constructor() {
        this.historicalData = [];
        this.baselineMetrics = this.initializeBaseline();
        this.realTimeStats = {
            startTime: Date.now(),
            vehiclesProcessed: 0,
            totalWaitTime: 0,
            co2Reduced: 0,
            fuelSaved: 0
        };
    }

    calculateMetrics(vehicles, emergencyVehicles, currentMetrics) {
        const now = Date.now();
        const sessionDuration = (now - this.realTimeStats.startTime) / 1000; // seconds

        const metrics = {
            // Basic counts
            totalVehicles: vehicles.length + emergencyVehicles.length,
            emergencyVehicles: emergencyVehicles.length,
            
            // Wait time analysis
            avgWaitTime: this.calculateAverageWaitTime(vehicles),
            maxWaitTime: this.calculateMaxWaitTime(vehicles),
            totalWaitTime: this.calculateTotalWaitTime(vehicles),
            
            // Efficiency metrics
            efficiency: this.calculateEfficiency(vehicles, sessionDuration),
            throughput: this.calculateThroughput(vehicles, sessionDuration),
            
            // Environmental impact
            co2Reduced: this.calculateCO2Reduction(vehicles),
            fuelSaved: this.calculateFuelSavings(vehicles),
            
            // Emergency response
            emergencyResponseTime: this.calculateEmergencyResponse(emergencyVehicles),
            
            // System performance
            optimizationRate: this.calculateOptimizationRate(),
            successRate: this.calculateSuccessRate(vehicles)
        };

        // Update real-time stats
        this.updateRealTimeStats(metrics);
        
        // Store historical data point
        this.storeHistoricalData(metrics);

        return metrics;
    }

    calculateAverageWaitTime(vehicles) {
        if (vehicles.length === 0) return 0;
        
        const totalWait = vehicles.reduce((sum, vehicle) => 
            sum + vehicle.waitTime, 0
        );
        
        return totalWait / vehicles.length;
    }

    calculateMaxWaitTime(vehicles) {
        if (vehicles.length === 0) return 0;
        
        return Math.max(...vehicles.map(vehicle => vehicle.waitTime));
    }

    calculateTotalWaitTime(vehicles) {
        return vehicles.reduce((sum, vehicle) => sum + vehicle.waitTime, 0);
    }

    calculateEfficiency(vehicles, sessionDuration) {
        if (sessionDuration === 0) return 0;
        
        const totalVehicleSeconds = vehicles.length * sessionDuration;
        const totalWaitSeconds = this.calculateTotalWaitTime(vehicles);
        
        if (totalVehicleSeconds === 0) return 100;
        
        const efficiency = Math.max(0, 100 - (totalWaitSeconds / totalVehicleSeconds * 100));
        return Math.min(100, efficiency);
    }

    calculateThroughput(vehicles, sessionDuration) {
        if (sessionDuration === 0) return 0;
        return vehicles.length / (sessionDuration / 60); // vehicles per minute
    }

    calculateCO2Reduction(vehicles) {
        // Calculate CO2 reduction compared to baseline
        const baselineEmission = vehicles.length * 0.15; // kg per vehicle in baseline
        const optimizedEmission = this.calculateTotalWaitTime(vehicles) * 0.001; // kg per second of waiting
        
        return Math.max(0, baselineEmission - optimizedEmission);
    }

    calculateFuelSavings(vehicles) {
        // Calculate fuel savings from reduced idling
        const idlingTime = this.calculateTotalWaitTime(vehicles);
        const fuelSaved = idlingTime * 0.0002; // liters per second of idling
        return fuelSaved;
    }

    calculateEmergencyResponse(emergencyVehicles) {
        if (emergencyVehicles.length === 0) return 0;
        
        const totalTime = emergencyVehicles.reduce((sum, vehicle) => 
            sum + vehicle.waitTime, 0
        );
        
        return totalTime / emergencyVehicles.length;
    }

    calculateOptimizationRate() {
        // Calculate how often optimization is being applied
        const recentData = this.historicalData.slice(-10);
        if (recentData.length === 0) return 0;
        
        const optimizations = recentData.filter(data => 
            data.efficiency > this.baselineMetrics.efficiency
        ).length;
        
        return (optimizations / recentData.length) * 100;
    }

    calculateSuccessRate(vehicles) {
        if (vehicles.length === 0) return 100;
        
        const successfulTrips = vehicles.filter(vehicle => 
            vehicle.waitTime < 60 // Less than 60 seconds wait
        ).length;
        
        return (successfulTrips / vehicles.length) * 100;
    }

    updateRealTimeStats(metrics) {
        this.realTimeStats.vehiclesProcessed += metrics.totalVehicles;
        this.realTimeStats.totalWaitTime += metrics.totalWaitTime;
        this.realTimeStats.co2Reduced += metrics.co2Reduced;
        this.realTimeStats.fuelSaved += metrics.fuelSaved;
    }

    storeHistoricalData(metrics) {
        const dataPoint = {
            timestamp: Date.now(),
            ...metrics
        };

        this.historicalData.push(dataPoint);
        
        // Keep only last hour of data (assuming 1 point per second)
        const oneHourAgo = Date.now() - (60 * 60 * 1000);
        this.historicalData = this.historicalData.filter(
            data => data.timestamp > oneHourAgo
        );
    }

    initializeBaseline() {
        return {
            avgWaitTime: 45,
            efficiency: 65,
            co2Reduction: 0,
            fuelSavings: 0,
            successRate: 75
        };
    }

    // Comparison and reporting methods
    compareWithBaseline(currentMetrics) {
        const improvements = {};
        
        Object.keys(currentMetrics).forEach(key => {
            if (this.baselineMetrics[key] !== undefined) {
                const improvement = currentMetrics[key] - this.baselineMetrics[key];
                const percentage = (improvement / this.baselineMetrics[key]) * 100;
                
                improvements[key] = {
                    current: currentMetrics[key],
                    baseline: this.baselineMetrics[key],
                    improvement: improvement,
                    percentage: percentage
                };
            }
        });

        return improvements;
    }

    generatePerformanceReport(timeframe = 15 * 60 * 1000) {
        const now = Date.now();
        const relevantData = this.historicalData.filter(
            data => now - data.timestamp <= timeframe
        );

        if (relevantData.length === 0) {
            return this.generateEmptyReport();
        }

        const averages = this.calculateAverages(relevantData);
        const improvements = this.compareWithBaseline(averages);
        
        return {
            reportTimestamp: new Date().toISOString(),
            timeframe: timeframe,
            dataPoints: relevantData.length,
            summary: averages,
            improvements: improvements,
            recommendations: this.generateRecommendations(improvements),
            realTimeStats: this.realTimeStats
        };
    }

    calculateAverages(data) {
        const sums = {};
        const counts = {};

        data.forEach(point => {
            Object.keys(point).forEach(key => {
                if (key !== 'timestamp' && typeof point[key] === 'number') {
                    sums[key] = (sums[key] || 0) + point[key];
                    counts[key] = (counts[key] || 0) + 1;
                }
            });
        });

        const averages = {};
        Object.keys(sums).forEach(key => {
            averages[key] = sums[key] / counts[key];
        });

        return averages;
    }

    generateRecommendations(improvements) {
        const recommendations = [];

        if (improvements.avgWaitTime && improvements.avgWaitTime.percentage > -10) {
            recommendations.push("Consider fine-tuning AI parameters for better wait time reduction");
        }

        if (improvements.efficiency && improvements.efficiency.current < 80) {
            recommendations.push("System efficiency below target. Review traffic patterns.");
        }

        if (improvements.successRate && improvements.successRate.current < 85) {
            recommendations.push("Success rate could be improved. Check sensor accuracy.");
        }

        return recommendations.length > 0 ? recommendations : ["All systems performing optimally"];
    }

    generateEmptyReport() {
        return {
            reportTimestamp: new Date().toISOString(),
            timeframe: 0,
            dataPoints: 0,
            summary: "No data available",
            improvements: {},
            recommendations: ["Collect more data for analysis"],
            realTimeStats: this.realTimeStats
        };
    }

    // Data export methods
    exportData(format = 'json') {
        switch (format) {
            case 'json':
                return JSON.stringify(this.historicalData, null, 2);
            case 'csv':
                return this.convertToCSV();
            default:
                return this.historicalData;
        }
    }

    convertToCSV() {
        if (this.historicalData.length === 0) return '';
        
        const headers = Object.keys(this.historicalData[0]).join(',');
        const rows = this.historicalData.map(point => 
            Object.values(point).join(',')
        );
        
        return [headers, ...rows].join('\n');
    }

    resetStats() {
        this.realTimeStats = {
            startTime: Date.now(),
            vehiclesProcessed: 0,
            totalWaitTime: 0,
            co2Reduced: 0,
            fuelSaved: 0
        };
        
        this.historicalData = [];
    }
}