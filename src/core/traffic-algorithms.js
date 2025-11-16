// Core Traffic Optimization Algorithms
class TrafficAlgorithms {
    static calculateAdaptiveTimings(vehicleCounts, currentMode = 'normal') {
        const totalVehicles = Object.values(vehicleCounts).reduce((a, b) => a + b, 0);
        
        // Base minimum time for safety
        const baseTime = 20;
        const maxTime = 60;
        
        // Emergency mode - prioritize specific road
        if (currentMode === 'emergency' && vehicleCounts.north > 0) {
            return { north: 45, south: 15, east: 15, west: 15 };
        }
        
        // Very low traffic - equal short times
        if (totalVehicles < 5) {
            return { north: baseTime, south: baseTime, east: baseTime, west: baseTime };
        }
        
        // Calculate proportional timings
        const timings = {};
        Object.keys(vehicleCounts).forEach(road => {
            const ratio = vehicleCounts[road] / totalVehicles;
            timings[road] = Math.min(baseTime + ratio * (maxTime - baseTime), maxTime);
        });
        
        return timings;
    }
    
    static calculateFixedTimings() {
        // Traditional fixed timing
        return { north: 30, south: 30, east: 30, west: 30 };
    }

    static calculateCongestionLevel(vehicleCounts) {
        const total = Object.values(vehicleCounts).reduce((a, b) => a + b, 0);
        const maxCapacity = 40; // Maximum vehicles per intersection
        
        const congestion = total / maxCapacity;
        
        if (congestion < 0.3) return 'low';
        if (congestion < 0.6) return 'medium';
        if (congestion < 0.8) return 'high';
        return 'severe';
    }

    static optimizeForEmergency(vehicleCounts, emergencyRoad) {
        const timings = { north: 15, south: 15, east: 15, west: 15 };
        timings[emergencyRoad] = 45; // Priority green time
        
        return timings;
    }

    static calculateEfficiency(vehicleCounts, waitTimes) {
        const totalVehicles = Object.values(vehicleCounts).reduce((a, b) => a + b, 0);
        const totalWait = Object.values(waitTimes).reduce((a, b) => a + b, 0);
        
        if (totalVehicles === 0) return 100;
        
        const avgWaitPerVehicle = totalWait / totalVehicles;
        const efficiency = Math.max(0, 100 - (avgWaitPerVehicle * 0.5));
        
        return Math.min(100, efficiency);
    }
}

// Advanced Algorithm: Genetic Traffic Optimizer
class GeneticTrafficOptimizer {
    constructor() {
        this.populationSize = 50;
        this.generation = 0;
        this.mutationRate = 0.1;
        this.bestFitness = 0;
        this.bestSolution = null;
    }

    evolve(vehicleCounts, currentWaitTimes, constraints) {
        // Initialize population
        let population = this.initializePopulation();
        
        // Evolve for several generations
        for (let gen = 0; gen < 10; gen++) {
            // Evaluate fitness
            const fitnessScores = population.map(gene => 
                this.calculateFitness(gene, vehicleCounts, currentWaitTimes, constraints)
            );
            
            // Selection and crossover
            population = this.createNewGeneration(population, fitnessScores);
            this.generation++;
        }
        
        // Return best solution
        return this.bestSolution || this.decodeGene(population[0]);
    }

    initializePopulation() {
        const population = [];
        for (let i = 0; i < this.populationSize; i++) {
            population.push(this.randomGene());
        }
        return population;
    }

    randomGene() {
        // Gene represents [northTime, southTime, eastTime, westTime]
        return [
            Math.random() * 40 + 20, // 20-60 seconds
            Math.random() * 40 + 20,
            Math.random() * 40 + 20,
            Math.random() * 40 + 20
        ];
    }

    calculateFitness(gene, vehicleCounts, waitTimes, constraints) {
        const timings = this.decodeGene(gene);
        let fitness = 0;
        
        // Maximize throughput
        Object.keys(vehicleCounts).forEach(road => {
            const vehicles = vehicleCounts[road];
            const timing = timings[road];
            const waitTime = waitTimes[road] || 0;
            
            // Reward for serving more vehicles with appropriate timing
            fitness += vehicles * timing * 0.1;
            
            // Penalize long wait times
            fitness -= waitTime * 0.5;
        });
        
        // Constraint: total cycle time should be reasonable
        const totalCycleTime = Object.values(timings).reduce((a, b) => a + b, 0);
        if (totalCycleTime > constraints.maxCycleTime) {
            fitness -= (totalCycleTime - constraints.maxCycleTime) * 10;
        }
        
        // Update best solution
        if (fitness > this.bestFitness) {
            this.bestFitness = fitness;
            this.bestSolution = timings;
        }
        
        return fitness;
    }

    createNewGeneration(population, fitnessScores) {
        const newPopulation = [];
        
        // Elitism: keep best solution
        const bestIndex = fitnessScores.indexOf(Math.max(...fitnessScores));
        newPopulation.push(population[bestIndex]);
        
        // Create rest of population through selection and crossover
        while (newPopulation.length < this.populationSize) {
            const parent1 = this.selectParent(population, fitnessScores);
            const parent2 = this.selectParent(population, fitnessScores);
            const child = this.crossover(parent1, parent2);
            const mutatedChild = this.mutate(child);
            newPopulation.push(mutatedChild);
        }
        
        return newPopulation;
    }

    selectParent(population, fitnessScores) {
        // Tournament selection
        const tournamentSize = 5;
        let best = null;
        let bestFitness = -Infinity;
        
        for (let i = 0; i < tournamentSize; i++) {
            const index = Math.floor(Math.random() * population.length);
            if (fitnessScores[index] > bestFitness) {
                bestFitness = fitnessScores[index];
                best = population[index];
            }
        }
        
        return best;
    }

    crossover(parent1, parent2) {
        // Single-point crossover
        const point = Math.floor(Math.random() * parent1.length);
        const child = [
            ...parent1.slice(0, point),
            ...parent2.slice(point)
        ];
        return child;
    }

    mutate(gene) {
        return gene.map(allele => {
            if (Math.random() < this.mutationRate) {
                return Math.max(20, Math.min(60, allele + (Math.random() - 0.5) * 10));
            }
            return allele;
        });
    }

    decodeGene(gene) {
        return {
            north: gene[0],
            south: gene[1],
            east: gene[2],
            west: gene[3]
        };
    }
}

// Queue Theory Based Optimizer
class QueueTheoryOptimizer {
    static calculateOptimalTimings(vehicleCounts, arrivalRates) {
        const timings = {};
        const totalArrivalRate = Object.values(arrivalRates).reduce((a, b) => a + b, 0);
        
        Object.keys(vehicleCounts).forEach(road => {
            const queueLength = vehicleCounts[road];
            const arrivalRate = arrivalRates[road] || 0.1;
            
            // M/M/1 queue model approximation
            const serviceRate = 1 / 30; // vehicles per second
            const utilization = arrivalRate / serviceRate;
            
            // Optimal timing based on queue theory
            let optimalTime = 20; // base minimum
            
            if (utilization < 0.7) {
                optimalTime = 20 + (queueLength * 2);
            } else {
                optimalTime = 30 + (queueLength * 3);
            }
            
            timings[road] = Math.min(60, Math.max(20, optimalTime));
        });
        
        return timings;
    }
}

// Reinforcement Learning Based Optimizer
class ReinforcementLearningOptimizer {
    constructor() {
        this.qTable = {};
        this.learningRate = 0.1;
        this.discountFactor = 0.9;
        this.epsilon = 0.1; // Exploration rate
    }

    getStateKey(vehicleCounts) {
        // Create a state key from vehicle counts
        return Object.values(vehicleCounts)
            .map(count => Math.min(count, 9)) // Cap at 9 for state simplification
            .join('');
    }

    chooseAction(vehicleCounts) {
        const state = this.getStateKey(vehicleCounts);
        
        // Initialize Q-values for new state
        if (!this.qTable[state]) {
            this.qTable[state] = { north: 0, south: 0, east: 0, west: 0 };
        }
        
        // Epsilon-greedy policy
        if (Math.random() < this.epsilon) {
            // Explore: random action
            const roads = ['north', 'south', 'east', 'west'];
            return roads[Math.floor(Math.random() * roads.length)];
        } else {
            // Exploit: best action
            return Object.keys(this.qTable[state]).reduce((a, b) => 
                this.qTable[state][a] > this.qTable[state][b] ? a : b
            );
        }
    }

    updateQValue(state, action, reward, nextState) {
        if (!this.qTable[state]) this.qTable[state] = { north: 0, south: 0, east: 0, west: 0 };
        if (!this.qTable[nextState]) this.qTable[nextState] = { north: 0, south: 0, east: 0, west: 0 };
        
        const maxNextQ = Math.max(...Object.values(this.qTable[nextState]));
        const currentQ = this.qTable[state][action];
        
        // Q-learning update
        this.qTable[state][action] = currentQ + this.learningRate * (
            reward + this.discountFactor * maxNextQ - currentQ
        );
    }

    calculateReward(vehicleCounts, waitTimes, action) {
        let reward = 0;
        
        // Reward for reducing wait times
        const totalWait = Object.values(waitTimes).reduce((a, b) => a + b, 0);
        reward -= totalWait * 0.01;
        
        // Reward for serving congested roads
        const actionRoadWait = waitTimes[action] || 0;
        reward -= actionRoadWait * 0.1;
        
        // Penalty for starving other roads
        Object.keys(waitTimes).forEach(road => {
            if (road !== action && waitTimes[road] > 30) {
                reward -= (waitTimes[road] - 30) * 0.05;
            }
        });
        
        return reward;
    }
}

// Export algorithms
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TrafficAlgorithms,
        GeneticTrafficOptimizer,
        QueueTheoryOptimizer,
        ReinforcementLearningOptimizer
    };
}