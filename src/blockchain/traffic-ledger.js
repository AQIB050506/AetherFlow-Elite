// Blockchain Traffic Decision Ledger
class TrafficLedger {
    constructor() {
        this.chain = [];
        this.pendingDecisions = [];
        this.difficulty = 2;
        this.initBlockchain();
    }

    initBlockchain() {
        // Create genesis block
        const genesisBlock = this.createBlock([], '0');
        this.chain.push(genesisBlock);
    }

    recordDecision(decision) {
        const decisionRecord = {
            ...decision,
            decisionId: this.generateDecisionId(),
            timestamp: Date.now(),
            validator: 'aetherflow_ai',
            signature: this.generateSignature(decision)
        };

        this.pendingDecisions.push(decisionRecord);
        
        // Mine block every 5 decisions
        if (this.pendingDecisions.length >= 5) {
            this.mineBlock();
        }

        return decisionRecord;
    }

    createBlock(decisions, previousHash) {
        const block = {
            index: this.chain.length,
            timestamp: Date.now(),
            decisions: decisions,
            previousHash: previousHash,
            hash: '',
            nonce: 0
        };

        block.hash = this.calculateHash(block);
        return block;
    }

    mineBlock() {
        const previousBlock = this.chain[this.chain.length - 1];
        const block = this.createBlock(this.pendingDecisions, previousBlock.hash);
        
        // Proof of Work
        while (block.hash.substring(0, this.difficulty) !== '0'.repeat(this.difficulty)) {
            block.nonce++;
            block.hash = this.calculateHash(block);
        }

        this.chain.push(block);
        this.pendingDecisions = [];
        
        console.log(`Block #${block.index} mined with ${block.decisions.length} decisions`);
        return block;
    }

    calculateHash(block) {
        // Simplified hash calculation
        const data = block.index + block.timestamp + JSON.stringify(block.decisions) + block.previousHash + block.nonce;
        return this.simpleHash(data);
    }

    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return Math.abs(hash).toString(16);
    }

    generateDecisionId() {
        return `decision_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    generateSignature(decision) {
        // Simulate cryptographic signature
        const data = JSON.stringify(decision) + Date.now();
        return this.simpleHash(data);
    }

    validateChain() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }

            if (currentBlock.hash !== this.calculateHash(currentBlock)) {
                return false;
            }
        }
        return true;
    }

    getChainStats() {
        return {
            totalBlocks: this.chain.length,
            totalDecisions: this.chain.reduce((acc, block) => acc + block.decisions.length, 0),
            chainValid: this.validateChain(),
            latestBlock: this.chain[this.chain.length - 1]
        };
    }

    searchDecisions(intersectionId, timeframe) {
        const results = [];
        const now = Date.now();
        
        this.chain.forEach(block => {
            block.decisions.forEach(decision => {
                if (decision.intersection === intersectionId) {
                    if (!timeframe || (now - decision.timestamp) <= timeframe) {
                        results.push(decision);
                    }
                }
            });
        });

        return results;
    }

    generateAuditReport() {
        const stats = this.getChainStats();
        const recentDecisions = this.searchDecisions(null, 24 * 60 * 60 * 1000); // Last 24 hours
        
        return {
            auditTimestamp: new Date().toISOString(),
            blockchainStats: stats,
            recentActivity: recentDecisions.slice(0, 10),
            systemHealth: 'OPERATIONAL',
            recommendations: this.generateAuditRecommendations(recentDecisions)
        };
    }

    generateAuditRecommendations(decisions) {
        const recommendations = [];
        
        // Analyze decision patterns
        const intersectionStats = {};
        decisions.forEach(decision => {
            if (!intersectionStats[decision.intersection]) {
                intersectionStats[decision.intersection] = { count: 0, totalConfidence: 0 };
            }
            intersectionStats[decision.intersection].count++;
            intersectionStats[decision.intersection].totalConfidence += decision.confidence || 0;
        });

        Object.entries(intersectionStats).forEach(([intersection, stats]) => {
            const avgConfidence = stats.totalConfidence / stats.count;
            if (avgConfidence < 0.7) {
                recommendations.push(`Low confidence at ${intersection}. Consider sensor calibration.`);
            }
        });

        return recommendations.length > 0 ? recommendations : ['All systems operating optimally'];
    }
}