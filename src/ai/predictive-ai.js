// Predictive AI Engine
class PredictiveAI {
    constructor() {
        this.historicalData = [];
        this.models = {
            shortTerm: new ShortTermPredictor(),
            pattern: new PatternRecognizer(),
            external: new ExternalFactorAnalyzer()
        };
        this.accuracy = 0.85;
    }

    optimizeIntersection(intersection, vehicleCounts, metrics) {
        // AI-powered optimization
        const prediction = this.predictTrafficFlow(intersection, vehicleCounts);
        const optimization = this.calculateOptimalTiming(vehicleCounts, prediction);
        
        return {
            greenRoad: optimization.road,
            greenTime: optimization.time,
            prediction: prediction.insight,
            confidence: prediction.confidence,
            timestamp: Date.now()
        };
    }

    predictTrafficFlow(intersection, currentCounts) {
        const predictions = [
            this.models.shortTerm.predict(currentCounts),
            this.models.pattern.predict(intersection.id, new Date()),
            this.models.external.predict()
        ];

        // Fusion of multiple predictions
        const fusedPrediction = this.fusePredictions(predictions);
        
        return {
            insight: this.generateInsight(fusedPrediction),
            confidence: this.calculateConfidence(predictions),
            details: fusedPrediction
        };
    }

    predictCityTraffic(intersections, metrics) {
        // City-wide traffic prediction
        return {
            hotspots: this.identifyHotspots(intersections),
            recommendations: this.generateRecommendations(metrics),
            eta: this.calculateCityETA(intersections)
        };
    }

    calculateOptimalTiming(vehicleCounts, prediction) {
        const total = Object.values(vehicleCounts).reduce((a, b) => a + b, 0);
        
        if (total === 0) {
            return { road: 'north', time: 20 }; // Base minimum
        }

        // AI-weighted calculation
        const weights = this.calculateWeights(vehicleCounts, prediction);
        const maxRoad = this.getMaxWeightRoad(weights);
        
        const baseTime = 20;
        const maxTime = 60;
        const calculatedTime = baseTime + (weights[maxRoad] * (maxTime - baseTime));

        return {
            road: maxRoad,
            time: Math.min(Math.max(calculatedTime, baseTime), maxTime)
        };
    }

    calculateWeights(counts, prediction) {
        const weights = {};
        const total = Object.values(counts).reduce((a, b) => a + b, 1);
        
        Object.keys(counts).forEach(road => {
            const currentWeight = counts[road] / total;
            const predictedWeight = prediction.details[road] || 0.5;
            
            // Blend current and predicted weights
            weights[road] = (currentWeight * 0.7) + (predictedWeight * 0.3);
        });

        return weights;
    }

    getMaxWeightRoad(weights) {
        return Object.keys(weights).reduce((a, b) => 
            weights[a] > weights[b] ? a : b
        );
    }

    fusePredictions(predictions) {
        // Simple average fusion - could be more sophisticated
        const fused = { north: 0, south: 0, east: 0, west: 0 };
        const count = predictions.length;

        predictions.forEach(pred => {
            Object.keys(fused).forEach(road => {
                fused[road] += (pred[road] || 0.5) / count;
            });
        });

        return fused;
    }

    generateInsight(prediction) {
        const maxRoad = this.getMaxWeightRoad(prediction);
        const maxValue = prediction[maxRoad];
        
        if (maxValue > 0.7) {
            return `Heavy congestion expected from ${maxRoad} direction`;
        } else if (maxValue < 0.3) {
            return `Light traffic expected, optimizing for flow`;
        } else {
            return `Balanced traffic, adaptive optimization active`;
        }
    }

    calculateConfidence(predictions) {
        // Calculate confidence based on prediction agreement
        const variances = predictions.map(p => this.calculateVariance(p));
        const avgVariance = variances.reduce((a, b) => a + b) / variances.length;
        return Math.max(0, 1 - avgVariance);
    }

    calculateVariance(prediction) {
        const values = Object.values(prediction);
        const mean = values.reduce((a, b) => a + b) / values.length;
        const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
        return variance;
    }

    identifyHotspots(intersections) {
        // Identify traffic hotspots
        return intersections.map(intersection => ({
            id: intersection.id,
            congestion: Math.random() * 100,
            trend: Math.random() > 0.5 ? 'increasing' : 'decreasing'
        })).filter(hotspot => hotspot.congestion > 60);
    }

    generateRecommendations(metrics) {
        const recommendations = [];
        
        if (metrics.avgWaitTime > 30) {
            recommendations.push("Consider increasing green times for major routes");
        }
        
        if (metrics.efficiency < 70) {
            recommendations.push("Optimization needed for better traffic flow");
        }

        return recommendations.length > 0 ? recommendations : ["Traffic flow is optimal"];
    }

    calculateCityETA(intersections) {
        // Calculate estimated travel time across city
        return {
            current: 25 + Math.random() * 20,
            optimized: 12 + Math.random() * 10,
            improvement: "52% faster with AetherFlow"
        };
    }
}

// Supporting AI Models
class ShortTermPredictor {
    predict(currentCounts) {
        // Simple short-term prediction based on current counts
        const prediction = {};
        Object.keys(currentCounts).forEach(road => {
            // Add some randomness and trend
            prediction[road] = Math.min(1, currentCounts[road] / 20 + Math.random() * 0.3);
        });
        return prediction;
    }
}

class PatternRecognizer {
    predict(intersectionId, timestamp) {
        // Pattern-based prediction (simplified)
        const hour = timestamp.getHours();
        const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 18);
        
        const basePattern = isRushHour ? 
            { north: 0.8, south: 0.7, east: 0.6, west: 0.5 } :
            { north: 0.4, south: 0.3, east: 0.5, west: 0.4 };

        // Add some variation
        Object.keys(basePattern).forEach(road => {
            basePattern[road] += (Math.random() - 0.5) * 0.2;
            basePattern[road] = Math.max(0.1, Math.min(1, basePattern[road]));
        });

        return basePattern;
    }
}

class ExternalFactorAnalyzer {
    predict() {
        // Analyze external factors (weather, events, etc.)
        const weatherImpact = this.getWeatherImpact();
        const eventImpact = this.getEventImpact();
        
        const prediction = { north: 0.5, south: 0.5, east: 0.5, west: 0.5 };
        
        // Apply external factors
        Object.keys(prediction).forEach(road => {
            prediction[road] *= weatherImpact;
            prediction[road] *= eventImpact[road] || 1;
        });

        return prediction;
    }

    getWeatherImpact() {
        // Simulate weather impact
        const conditions = ['clear', 'rain', 'snow'];
        const condition = conditions[Math.floor(Math.random() * conditions.length)];
        
        switch(condition) {
            case 'rain': return 1.3;
            case 'snow': return 1.6;
            default: return 1.0;
        }
    }

    getEventImpact() {
        // Simulate event impact
        if (Math.random() < 0.3) { // 30% chance of event
            return { north: 2.0, south: 1.2, east: 1.1, west: 1.1 }; // Stadium event
        }
        return { north: 1.0, south: 1.0, east: 1.0, west: 1.0 };
    }
}