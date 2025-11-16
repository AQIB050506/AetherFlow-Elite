// Configuration Management System
class ConfigManager {
    constructor() {
        this.config = this.loadDefaultConfig();
        this.environment = this.detectEnvironment();
        this.featureFlags = this.loadFeatureFlags();
        this.overrides = new Map();
    }

    loadDefaultConfig() {
        return {
            // Simulation Settings
            simulation: {
                fps: 60,
                timeScale: 1.0,
                vehicleSpawnRate: 0.05,
                maxVehicles: 200,
                emergencyVehicleChance: 0.002
            },

            // Traffic Algorithm Settings
            algorithms: {
                baseGreenTime: 20,
                maxGreenTime: 60,
                yellowLightDuration: 3,
                minCycleTime: 80,
                maxCycleTime: 240,
                adaptiveSmoothing: 0.8,
                emergencyPriority: 10
            },

            // AI Settings
            ai: {
                predictionHorizon: 15, // minutes
                confidenceThreshold: 0.7,
                modelUpdateInterval: 30000, // ms
                historicalDataWeight: 0.3,
                patternRecognition: true
            },

            // Visualization Settings
            visualization: {
                quality: 'high',
                showHeatmap: true,
                showPredictions: true,
                showMetrics: true,
                animationSpeed: 1.0,
                theme: 'light'
            },

            // Network Settings
            network: {
                latency: 100,
                packetLoss: 0.05,
                sensorHealth: 0.95,
                fallbackEnabled: true,
                retryAttempts: 3
            },

            // Emergency Settings
            emergency: {
                responseTimeTarget: 120, // seconds
                preemptionDuration: 30,
                routeClearance: true,
                multiVehicleSupport: true
            },

            // Analytics Settings
            analytics: {
                dataRetention: 30, // days
                realTimeUpdate: 5000, // ms
                performanceThresholds: {
                    efficiency: 70,
                    waitTime: 45,
                    emergencyResponse: 180
                }
            }
        };
    }

    detectEnvironment() {
        const hostname = window.location.hostname;
        
        if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
            return 'development';
        } else if (hostname.includes('staging')) {
            return 'staging';
        } else if (hostname.includes('demo')) {
            return 'demo';
        } else {
            return 'production';
        }
    }

    loadFeatureFlags() {
        const flags = {
            // AI Features
            'ai.predictive_traffic': true,
            'ai.genetic_optimization': true,
            'ai.real_time_learning': false,

            // Blockchain Features
            'blockchain.decision_ledger': true,
            'blockchain.smart_contracts': false,
            'blockchain.audit_trail': true,

            // Emergency Features
            'emergency.priority_system': true,
            'emergency.green_wave': true,
            'emergency.multi_agency': false,

            // Visualization Features
            'viz.3d_rendering': true,
            'viz.ar_support': false,
            'viz.heatmap': true,

            // Integration Features
            'integration.weather': true,
            'integration.calendar': false,
            'integration.maps': false,

            // Advanced Features
            'features.gamification': true,
            'features.carbon_tracking': true,
            'features.multi_city': false
        };

        // Environment-specific overrides
        if (this.environment === 'development') {
            flags['ai.real_time_learning'] = true;
            flags['blockchain.smart_contracts'] = true;
            flags['viz.ar_support'] = true;
        }

        if (this.environment === 'demo') {
            flags['features.gamification'] = true;
            flags['features.carbon_tracking'] = true;
        }

        return flags;
    }

    // Configuration Getters
    get(section, key = null) {
        if (!this.config[section]) {
            console.warn(`Configuration section '${section}' not found`);
            return null;
        }

        if (key === null) {
            return this.config[section];
        }

        // Check for overrides first
        const overrideKey = `${section}.${key}`;
        if (this.overrides.has(overrideKey)) {
            return this.overrides.get(overrideKey);
        }

        return this.config[section][key] !== undefined ? this.config[section][key] : null;
    }

    set(section, key, value) {
        if (!this.config[section]) {
            this.config[section] = {};
        }

        const oldValue = this.config[section][key];
        this.config[section][key] = value;

        // Trigger configuration change event
        this.onConfigChange(section, key, value, oldValue);

        return true;
    }

    override(section, key, value) {
        const overrideKey = `${section}.${key}`;
        this.overrides.set(overrideKey, value);
        console.log(`🔧 Configuration override: ${overrideKey} = ${value}`);
    }

    clearOverride(section, key) {
        const overrideKey = `${section}.${key}`;
        this.overrides.delete(overrideKey);
    }

    // Feature Flag Management
    isEnabled(feature) {
        return this.featureFlags[feature] === true;
    }

    enableFeature(feature) {
        this.featureFlags[feature] = true;
        console.log(`✅ Feature enabled: ${feature}`);
    }

    disableFeature(feature) {
        this.featureFlags[feature] = false;
        console.log(`❌ Feature disabled: ${feature}`);
    }

    // Environment-specific Configuration
    getEnvironmentConfig() {
        const envConfigs = {
            development: {
                simulation: { fps: 30, timeScale: 2.0 },
                network: { latency: 50, packetLoss: 0.02 },
                analytics: { realTimeUpdate: 2000 }
            },
            staging: {
                simulation: { fps: 60, timeScale: 1.0 },
                network: { latency: 150, packetLoss: 0.08 }
            },
            demo: {
                simulation: { fps: 60, timeScale: 1.5 },
                visualization: { showMetrics: true, showPredictions: true },
                emergency: { responseTimeTarget: 90 }
            },
            production: {
                simulation: { fps: 60, timeScale: 1.0 },
                network: { latency: 100, packetLoss: 0.05 },
                analytics: { dataRetention: 90 }
            }
        };

        return envConfigs[this.environment] || {};
    }

    // City-specific Configuration
    getCityConfig(city) {
        const cityConfigs = {
            'new-york': {
                algorithms: { baseGreenTime: 25, maxGreenTime: 75 },
                simulation: { vehicleSpawnRate: 0.08, maxVehicles: 300 },
                emergency: { responseTimeTarget: 150 }
            },
            'london': {
                algorithms: { baseGreenTime: 20, maxGreenTime: 60 },
                simulation: { vehicleSpawnRate: 0.06, maxVehicles: 250 }
            },
            'bangalore': {
                algorithms: { baseGreenTime: 15, maxGreenTime: 90 },
                simulation: { vehicleSpawnRate: 0.12, maxVehicles: 400 },
                emergency: { responseTimeTarget: 200 }
            }
        };

        return cityConfigs[city] || {};
    }

    // Scenario Configuration
    getScenarioConfig(scenario) {
        const scenarioConfigs = {
            'rush-hour': {
                simulation: { vehicleSpawnRate: 0.08, timeScale: 1.2 },
                algorithms: { adaptiveSmoothing: 0.9 }
            },
            'emergency': {
                simulation: { vehicleSpawnRate: 0.12, emergencyVehicleChance: 0.01 },
                emergency: { preemptionDuration: 45 }
            },
            'balanced': {
                simulation: { vehicleSpawnRate: 0.05, timeScale: 1.0 }
            },
            'low-traffic': {
                simulation: { vehicleSpawnRate: 0.02, timeScale: 0.8 },
                algorithms: { baseGreenTime: 15 }
            }
        };

        return scenarioConfigs[scenario] || {};
    }

    // Configuration Validation
    validateConfig() {
        const errors = [];

        // Validate simulation settings
        if (this.config.simulation.fps < 1 || this.config.simulation.fps > 120) {
            errors.push('FPS must be between 1 and 120');
        }

        if (this.config.simulation.timeScale <= 0) {
            errors.push('Time scale must be positive');
        }

        // Validate algorithm settings
        if (this.config.algorithms.baseGreenTime >= this.config.algorithms.maxGreenTime) {
            errors.push('Base green time must be less than maximum green time');
        }

        if (this.config.algorithms.minCycleTime >= this.config.algorithms.maxCycleTime) {
            errors.push('Minimum cycle time must be less than maximum cycle time');
        }

        // Validate emergency settings
        if (this.config.emergency.responseTimeTarget <= 0) {
            errors.push('Emergency response time target must be positive');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    // Configuration Persistence
    saveToLocalStorage() {
        try {
            const configData = {
                config: this.config,
                featureFlags: this.featureFlags,
                timestamp: Date.now()
            };
            localStorage.setItem('aetherflow_config', JSON.stringify(configData));
            console.log('💾 Configuration saved to localStorage');
        } catch (error) {
            console.error('Failed to save configuration:', error);
        }
    }

    loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('aetherflow_config');
            if (saved) {
                const configData = JSON.parse(saved);
                this.config = { ...this.config, ...configData.config };
                this.featureFlags = { ...this.featureFlags, ...configData.featureFlags };
                console.log('💾 Configuration loaded from localStorage');
            }
        } catch (error) {
            console.error('Failed to load configuration:', error);
        }
    }

    resetToDefaults() {
        this.config = this.loadDefaultConfig();
        this.featureFlags = this.loadFeatureFlags();
        this.overrides.clear();
        console.log('🔄 Configuration reset to defaults');
    }

    // Event Handlers
    onConfigChange(section, key, newValue, oldValue) {
        console.log(`⚙️ Configuration changed: ${section}.${key} from ${oldValue} to ${newValue}`);

        // Dispatch custom event for other components to listen to
        const event = new CustomEvent('configChanged', {
            detail: {
                section: section,
                key: key,
                newValue: newValue,
                oldValue: oldValue,
                timestamp: Date.now()
            }
        });
        window.dispatchEvent(event);
    }

    // Export Configuration
    exportConfig(format = 'json') {
        const exportData = {
            config: this.config,
            featureFlags: this.featureFlags,
            environment: this.environment,
            timestamp: Date.now(),
            version: '1.0.0'
        };

        switch (format) {
            case 'json':
                return JSON.stringify(exportData, null, 2);
            case 'yaml':
                return this.convertToYAML(exportData);
            default:
                return exportData;
        }
    }

    convertToYAML(data) {
        // Simple YAML conversion for basic objects
        let yaml = '';
        
        const convertObject = (obj, indent = '') => {
            Object.keys(obj).forEach(key => {
                const value = obj[key];
                if (typeof value === 'object' && value !== null) {
                    yaml += `${indent}${key}:\n`;
                    convertObject(value, indent + '  ');
                } else {
                    yaml += `${indent}${key}: ${value}\n`;
                }
            });
        };

        convertObject(data);
        return yaml;
    }

    // Import Configuration
    importConfig(configData) {
        try {
            const data = typeof configData === 'string' ? JSON.parse(configData) : configData;
            
            if (data.config) {
                this.config = { ...this.config, ...data.config };
            }
            
            if (data.featureFlags) {
                this.featureFlags = { ...this.featureFlags, ...data.featureFlags };
            }

            console.log('📥 Configuration imported successfully');
            return { success: true };
        } catch (error) {
            console.error('Failed to import configuration:', error);
            return { success: false, error: error.message };
        }
    }

    // Configuration Diagnostics
    getDiagnostics() {
        const validation = this.validateConfig();
        
        return {
            environment: this.environment,
            configSize: JSON.stringify(this.config).length,
            featureFlags: Object.keys(this.featureFlags).length,
            enabledFeatures: Object.keys(this.featureFlags).filter(f => this.featureFlags[f]).length,
            overrides: this.overrides.size,
            validation: validation,
            memoryUsage: this.getMemoryUsage()
        };
    }

    getMemoryUsage() {
        // Approximate memory usage of configuration
        const configSize = new TextEncoder().encode(JSON.stringify(this.config)).length;
        const flagsSize = new TextEncoder().encode(JSON.stringify(this.featureFlags)).length;
        
        return {
            config: `${(configSize / 1024).toFixed(2)} KB`,
            featureFlags: `${(flagsSize / 1024).toFixed(2)} KB`,
            total: `${((configSize + flagsSize) / 1024).toFixed(2)} KB`
        };
    }
}

// Configuration Presets Manager
class ConfigPresets {
    constructor(configManager) {
        this.configManager = configManager;
        this.presets = this.loadPresets();
    }

    loadPresets() {
        return {
            'high-performance': {
                simulation: { fps: 120, timeScale: 2.0 },
                visualization: { quality: 'high', animationSpeed: 2.0 },
                algorithms: { adaptiveSmoothing: 0.95 }
            },
            'low-resource': {
                simulation: { fps: 30, timeScale: 0.8 },
                visualization: { quality: 'low', animationSpeed: 0.5 },
                analytics: { realTimeUpdate: 10000 }
            },
            'demo-mode': {
                simulation: { timeScale: 1.5, vehicleSpawnRate: 0.08 },
                visualization: { showHeatmap: true, showPredictions: true },
                emergency: { responseTimeTarget: 90 }
            },
            'research-mode': {
                ai: { predictionHorizon: 30, modelUpdateInterval: 10000 },
                analytics: { dataRetention: 365 },
                features: { 'ai.real_time_learning': true }
            }
        };
    }

    applyPreset(presetName) {
        const preset = this.presets[presetName];
        if (!preset) {
            console.warn(`Preset '${presetName}' not found`);
            return false;
        }

        Object.keys(preset).forEach(section => {
            Object.keys(preset[section]).forEach(key => {
                this.configManager.set(section, key, preset[section][key]);
            });
        });

        // Apply feature flags if present
        if (preset.features) {
            Object.keys(preset.features).forEach(feature => {
                if (preset.features[feature]) {
                    this.configManager.enableFeature(feature);
                } else {
                    this.configManager.disableFeature(feature);
                }
            });
        }

        console.log(`🎛️ Applied preset: ${presetName}`);
        return true;
    }

    createPreset(name, description = '') {
        this.presets[name] = {
            ...this.configManager.config,
            _description: description,
            _created: Date.now()
        };
        
        console.log(`💾 Created new preset: ${name}`);
        return true;
    }

    deletePreset(presetName) {
        if (this.presets[presetName]) {
            delete this.presets[presetName];
            console.log(`🗑️ Deleted preset: ${presetName}`);
            return true;
        }
        return false;
    }

    listPresets() {
        return Object.keys(this.presets).map(name => ({
            name: name,
            description: this.presets[name]._description || 'No description',
            created: this.presets[name]._created || 'Unknown'
        }));
    }
}

// Export Configuration System
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ConfigManager, ConfigPresets };
}