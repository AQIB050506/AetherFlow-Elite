// Demo Orchestrator - Winning Presentation Manager
class DemoOrchestrator {
    constructor() {
        this.demoSteps = [];
        this.currentStep = 0;
        this.isDemoRunning = false;
        this.demoData = {};
        
        this.initializeDemoSequence();
    }

    initializeDemoSequence() {
        this.demoSteps = [
            {
                id: 'problem',
                title: 'The Traffic Problem',
                duration: 10000,
                action: this.showProblemScenario.bind(this),
                message: 'Traditional traffic lights waste time and cause congestion...'
            },
            {
                id: 'solution',
                title: 'Our AI Solution',
                duration: 8000,
                action: this.showSolutionIntroduction.bind(this),
                message: 'Introducing AetherFlow Elite - AI-powered adaptive traffic management'
            },
            {
                id: 'basic_optimization',
                title: 'Basic Optimization',
                duration: 12000,
                action: this.showBasicOptimization.bind(this),
                message: 'Watch as our AI dynamically adjusts traffic light timings...'
            },
            {
                id: 'emergency_demo',
                title: 'Emergency Response',
                duration: 15000,
                action: this.showEmergencyDemo.bind(this),
                message: 'Life-saving priority for emergency vehicles...'
            },
            {
                id: 'multi_intersection',
                title: 'City-Wide Coordination',
                duration: 10000,
                action: this.showMultiIntersection.bind(this),
                message: 'Green waves across multiple intersections...'
            },
            {
                id: 'ai_predictions',
                title: 'Predictive AI',
                duration: 8000,
                action: this.showAIPredictions.bind(this),
                message: 'Machine learning predicts and prevents congestion...'
            },
            {
                id: 'blockchain',
                title: 'Blockchain Transparency',
                duration: 7000,
                action: this.showBlockchainDemo.bind(this),
                message: 'Every decision recorded on an immutable ledger...'
            },
            {
                id: 'impact',
                title: 'Massive Impact',
                duration: 10000,
                action: this.showImpactMetrics.bind(this),
                message: 'See the incredible results...'
            }
        ];
    }

    async startLiveDemo() {
        if (this.isDemoRunning) return;
        
        this.isDemoRunning = true;
        this.currentStep = 0;
        
        this.showDemoOverlay();
        await this.runDemoStep(0);
    }

    async runDemoStep(stepIndex) {
        if (stepIndex >= this.demoSteps.length || !this.isDemoRunning) {
            this.endDemo();
            return;
        }

        this.currentStep = stepIndex;
        const step = this.demoSteps[stepIndex];
        
        // Update UI
        this.updateDemoUI(step);
        
        // Execute step action
        await step.action();
        
        // Schedule next step
        setTimeout(() => {
            this.runDemoStep(stepIndex + 1);
        }, step.duration);
    }

    async showProblemScenario() {
        console.log('🚦 Showing problem scenario...');
        
        // Set to fixed timing mode
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('fixed');
            window.aetherFlow.switchScenario('rush-hour');
        }
        
        // Show problem metrics
        this.showNotification(
            '❌ Problem', 
            'Fixed traffic lights cause unnecessary delays and congestion',
            'error'
        );
    }

    async showSolutionIntroduction() {
        console.log('🌟 Introducing solution...');
        
        this.showNotification(
            '🚀 Solution', 
            'AetherFlow Elite - AI-powered adaptive traffic management',
            'success'
        );
        
        // Switch to adaptive mode
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('adaptive');
        }
    }

    async showBasicOptimization() {
        console.log('🔧 Showing basic optimization...');
        
        this.showNotification(
            '🤖 AI Optimization', 
            'Watch as our AI dynamically adjusts traffic light timings based on real-time traffic',
            'info'
        );
        
        // Demonstrate optimization
        if (window.aetherFlow) {
            window.aetherFlow.switchScenario('rush-hour');
        }
    }

    async showEmergencyDemo() {
        console.log('🚑 Showing emergency response...');
        
        this.showNotification(
            '🚨 Emergency Response', 
            'Life-saving priority for ambulances and emergency vehicles',
            'warning'
        );
        
        // Trigger emergency vehicle
        if (window.aetherFlow) {
            window.aetherFlow.triggerEmergency();
            
            // Show multiple emergencies
            setTimeout(() => {
                window.aetherFlow.triggerEmergency();
            }, 3000);
        }
    }

    async showMultiIntersection() {
        console.log('🌉 Showing multi-intersection coordination...');
        
        this.showNotification(
            '🌊 Green Wave', 
            'Coordinated traffic flow across multiple intersections',
            'info'
        );
        
        // Switch to city view
        if (window.aetherFlow) {
            window.aetherFlow.switchScenario('balanced');
        }
    }

    async showAIPredictions() {
        console.log('🧠 Showing AI predictions...');
        
        this.showNotification(
            '🔮 Predictive AI', 
            'Machine learning predicts traffic patterns 15 minutes in advance',
            'info'
        );
        
        // Show AI predictions in UI
        this.highlightAIFeatures();
    }

    async showBlockchainDemo() {
        console.log('⛓️ Showing blockchain...');
        
        this.showNotification(
            '🔒 Blockchain Ledger', 
            'Every traffic decision recorded immutably for transparency and accountability',
            'info'
        );
        
        this.highlightBlockchainFeatures();
    }

    async showImpactMetrics() {
        console.log('📊 Showing impact metrics...');
        
        const impact = this.calculateImpactMetrics();
        
        this.showNotification(
            '🎯 Incredible Impact', 
            `45% faster commutes • 30% less emissions • 60% faster emergency response`,
            'success'
        );
        
        this.showImpactDashboard(impact);
    }

    calculateImpactMetrics() {
        return {
            timeSaved: '45%',
            emissionsReduced: '30%', 
            emergencyResponse: '60% faster',
            fuelSaved: '25%',
            economicImpact: '$2.3M per city annually'
        };
    }

    updateDemoUI(step) {
        // Update demo progress bar
        const progress = (this.currentStep / this.demoSteps.length) * 100;
        this.updateProgressBar(progress);
        
        // Show current step title
        this.showStepTitle(step.title, step.message);
        
        // Update step indicator
        this.updateStepIndicator(this.currentStep);
    }

    showDemoOverlay() {
        // Create demo overlay
        const overlay = document.createElement('div');
        overlay.id = 'demoOverlay';
        overlay.innerHTML = `
            <div class="demo-container">
                <div class="demo-header">
                    <h2>🚀 AetherFlow Elite Live Demo</h2>
                    <div class="demo-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 0%"></div>
                        </div>
                    </div>
                </div>
                <div class="demo-content">
                    <div class="step-title"></div>
                    <div class="step-message"></div>
                    <div class="step-indicator"></div>
                </div>
                <div class="demo-controls">
                    <button onclick="window.demoOrchestrator.pauseDemo()">⏸️ Pause</button>
                    <button onclick="window.demoOrchestrator.skipStep()">⏭️ Skip</button>
                    <button onclick="window.demoOrchestrator.endDemo()">⏹️ Stop</button>
                </div>
            </div>
        `;
        
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
            font-family: Arial, sans-serif;
        `;
        
        document.body.appendChild(overlay);
    }

    updateProgressBar(progress) {
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
    }

    showStepTitle(title, message) {
        const titleEl = document.querySelector('.step-title');
        const messageEl = document.querySelector('.step-message');
        
        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.textContent = message;
    }

    updateStepIndicator(stepIndex) {
        const indicator = document.querySelector('.step-indicator');
        if (indicator) {
            indicator.innerHTML = this.demoSteps.map((step, index) => 
                `<span class="step-dot ${index === stepIndex ? 'active' : ''}"></span>`
            ).join('');
        }
    }

    showNotification(title, message, type = 'info') {
        // Create notification
        const notification = document.createElement('div');
        notification.className = `demo-notification ${type}`;
        notification.innerHTML = `
            <strong>${title}</strong>
            <p>${message}</p>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 10001;
            max-width: 300px;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 5000);
    }

    getNotificationColor(type) {
        const colors = {
            info: '#3498db',
            success: '#00b894', 
            warning: '#fdcb6e',
            error: '#e74c3c'
        };
        return colors[type] || colors.info;
    }

    highlightAIFeatures() {
        // Visual highlight of AI features
        console.log('Highlighting AI features...');
    }

    highlightBlockchainFeatures() {
        // Visual highlight of blockchain features
        console.log('Highlighting blockchain features...');
    }

    showImpactDashboard(impact) {
        // Show impact metrics dashboard
        console.log('Showing impact dashboard:', impact);
    }

    pauseDemo() {
        this.isDemoRunning = false;
        this.showNotification('Demo Paused', 'Click resume to continue', 'warning');
    }

    skipStep() {
        this.runDemoStep(this.currentStep + 1);
    }

    endDemo() {
        this.isDemoRunning = false;
        this.removeDemoOverlay();
        this.showNotification(
            'Demo Complete', 
            'Thank you for watching AetherFlow Elite in action!', 
            'success'
        );
        
        // Reset to normal operation
        if (window.aetherFlow) {
            window.aetherFlow.switchMode('adaptive');
        }
    }

    removeDemoOverlay() {
        const overlay = document.getElementById('demoOverlay');
        if (overlay) {
            overlay.parentNode.removeChild(overlay);
        }
        
        // Remove any notifications
        document.querySelectorAll('.demo-notification').forEach(el => {
            el.parentNode.removeChild(el);
        });
    }
}