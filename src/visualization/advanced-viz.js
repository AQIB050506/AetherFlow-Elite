// Advanced Visualization Engine
class AdvancedVisualizer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.currentView = '2d';
        this.animations = new Map();
        this.threeScene = null;
        
        this.initializeRenderer();
    }

    initializeRenderer() {
        // initial sizing
        this.resizeCanvas();
        
        // Initialize different renderers based on view type
        this.renderers = {
            '2d': new Canvas2DRenderer(this.canvas),
            '3d': new ThreeJSRenderer(this.canvas),
            'heatmap': new HeatmapRenderer(this.canvas)
        };

        this.setupEventListeners();
    }

    render(vehicles, emergencyVehicles, trafficLights, intersections, viewType = '2d') {
        if (viewType !== this.currentView) {
            this.switchView(viewType);
        }

        const renderer = this.renderers[this.currentView];
        if (renderer) {
            renderer.render({
                vehicles: vehicles,
                emergencyVehicles: emergencyVehicles,
                trafficLights: trafficLights,
                intersections: intersections,
                animations: this.animations
            });
        }

        this.updateAnimations();
    }

    switchView(viewType) {
        if (this.renderers[viewType]) {
            this.currentView = viewType;
            
            // Cleanup previous renderer
            if (this.currentRenderer) {
                this.currentRenderer.cleanup();
            }
            
            this.currentRenderer = this.renderers[viewType];
            this.currentRenderer.initialize();
            
            console.log(`Switched to ${viewType} view`);
        }
    }

    initializeScene(intersections) {
        // Initialize visualization scene based on intersections
        Object.values(this.renderers).forEach(renderer => {
            if (renderer.initializeScene) {
                renderer.initializeScene(intersections);
            }
        });
    }

    updateAnimations() {
        // Update active animations
        this.animations.forEach((animation, id) => {
            animation.update();
            if (animation.completed) {
                this.animations.delete(id);
            }
        });
    }

    addAnimation(animation) {
        this.animations.set(animation.id, animation);
    }

    setupEventListeners() {
        // Handle emergency visualization events
        window.addEventListener('emergencyVisual', (event) => {
            this.handleEmergencyVisual(event.detail);
        });

        // Handle view switch events
        window.addEventListener('switchView', (event) => {
            this.switchView(event.detail.viewType);
        });

        // Handle resize with debounce
        const onResize = () => {
            this.resizeCanvas();
            if (this.currentRenderer && this.currentRenderer.initialize) {
                this.currentRenderer.initialize();
            }
        };
        const handler = (typeof Helpers !== 'undefined' && Helpers.debounce) ? Helpers.debounce(onResize, 100) : onResize;
        window.addEventListener('resize', handler);
    }

    handleEmergencyVisual(visualEffect) {
        switch (visualEffect.type) {
            case 'emergency_flash':
                this.createEmergencyFlash(visualEffect);
                break;
            case 'green_wave':
                this.createGreenWave(visualEffect);
                break;
            case 'priority_route':
                this.createPriorityRoute(visualEffect);
                break;
        }
    }

    createEmergencyFlash(effect) {
        const flashAnimation = {
            id: `flash_${Date.now()}`,
            type: 'flash',
            intersectionId: effect.intersectionId,
            startTime: Date.now(),
            duration: effect.duration,
            color: effect.color,
            update: function() {
                const elapsed = Date.now() - this.startTime;
                const progress = elapsed / this.duration;
                
                if (progress >= 1) {
                    this.completed = true;
                }
            },
            render: function(ctx, intersections) {
                const intersection = intersections.find(i => i.id === this.intersectionId);
                if (!intersection) return;

                const elapsed = Date.now() - this.startTime;
                const alpha = Math.sin(elapsed / 200) * 0.5 + 0.5; // Pulsing effect
                
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.fillStyle = this.color;
                ctx.fillRect(intersection.x - 50, intersection.y - 50, 100, 100);
                ctx.restore();
            }
        };

        this.addAnimation(flashAnimation);
    }

    createGreenWave(effect) {
        // Create green wave animation along route
        console.log('Creating green wave visualization');
    }

    createPriorityRoute(effect) {
        // Visualize priority route for emergency vehicles
        console.log('Creating priority route visualization');
    }

    setView(viewType) {
        this.switchView(viewType);
    }
    resizeCanvas() {
        const ratio = window.devicePixelRatio || 1;
        const displayWidth = this.canvas.clientWidth || this.canvas.offsetWidth;
        const displayHeight = this.canvas.clientHeight || this.canvas.offsetHeight;
        const width = Math.floor(displayWidth * ratio);
        const height = Math.floor(displayHeight * ratio);
        if (this.canvas.width !== width || this.canvas.height !== height) {
            this.canvas.width = width;
            this.canvas.height = height;
        }
    }
}

// 2D Canvas Renderer
class Canvas2DRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    initialize() {
        const ratio = window.devicePixelRatio || 1;
        const displayWidth = this.canvas.clientWidth || this.canvas.offsetWidth;
        const displayHeight = this.canvas.clientHeight || this.canvas.offsetHeight;
        this.canvas.width = Math.floor(displayWidth * ratio);
        this.canvas.height = Math.floor(displayHeight * ratio);
        this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    render(data) {
        this.clearCanvas();
        this.drawRoads(data.intersections);
        this.drawIntersections(data.intersections);
        this.drawTrafficLights(data.trafficLights, data.intersections);
        this.drawVehicles(data.vehicles, data.emergencyVehicles);
        this.drawAnimations(data.animations, data.intersections);
    }

    clearCanvas() {
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawRoads(intersections) {
        this.ctx.strokeStyle = '#34495e';
        this.ctx.lineWidth = 80;
        this.ctx.lineCap = 'round';

        intersections.forEach(intersection => {
            const { x, y } = intersection;
            
            // Draw roads
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        });

        // Draw road markings
        this.ctx.strokeStyle = 'white';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([10, 10]);

        intersections.forEach(intersection => {
            const { x, y } = intersection;
            
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        });

        this.ctx.setLineDash([]);
    }

    drawIntersections(intersections) {
        this.ctx.fillStyle = '#34495e';
        intersections.forEach(intersection => {
            const { x, y } = intersection;
            this.ctx.fillRect(x - 50, y - 50, 100, 100);
        });
    }

    drawTrafficLights(trafficLights, intersections) {
        intersections.forEach(intersection => {
            const light = trafficLights[intersection.id];
            if (!light) return;

            this.drawTrafficLight(intersection, light);
        });
    }

    drawTrafficLight(intersection, light) {
        const { x, y } = intersection;
        const positions = {
            north: { x: x - 40, y: y - 80 },
            south: { x: x + 20, y: y + 30 },
            east: { x: x + 30, y: y - 40 },
            west: { x: x - 80, y: y + 20 }
        };

        Object.entries(positions).forEach(([direction, pos]) => {
            // Light housing
            this.ctx.fillStyle = '#2c3e50';
            this.ctx.fillRect(pos.x, pos.y, 20, 50);

            // Lights
            const colors = ['red', 'yellow', 'green'];
            colors.forEach((color, index) => {
                const isActive = light.currentGreen === direction && color === 'green';
                this.ctx.fillStyle = isActive ? color : '#7f8c8d';
                this.ctx.beginPath();
                this.ctx.arc(pos.x + 10, pos.y + 10 + index * 15, 5, 0, Math.PI * 2);
                this.ctx.fill();
            });
        });
    }

    drawVehicles(vehicles, emergencyVehicles) {
        // Draw regular vehicles
        vehicles.forEach(vehicle => {
            this.drawVehicle(vehicle, false);
        });

        // Draw emergency vehicles (on top)
        emergencyVehicles.forEach(vehicle => {
            this.drawVehicle(vehicle, true);
        });
    }

    drawVehicle(vehicle, isEmergency) {
        const size = isEmergency ? { width: 40, height: 20 } : { width: 30, height: 15 };
        const baseColor = isEmergency ? '#ff3838' : vehicle.color;
        
        this.ctx.save();
        
        if (isEmergency) {
            // Flashing effect for emergency vehicles
            const flash = Math.sin(Date.now() / 200) > 0;
            this.ctx.fillStyle = flash ? '#ffffff' : baseColor;
        } else {
            this.ctx.fillStyle = baseColor;
        }

        const pos = this.calculateVehiclePosition(vehicle);
        this.ctx.fillRect(pos.x, pos.y, size.width, size.height);

        // Add emergency indicator
        if (isEmergency) {
            this.ctx.fillStyle = '#000000';
            this.ctx.font = '10px Arial';
            this.ctx.fillText('🚑', pos.x + 5, pos.y + 12);
        }

        this.ctx.restore();
    }

    calculateVehiclePosition(vehicle) {
        // Calculate vehicle position based on road and progress
        const roadOffsets = {
            north: { x: -15, y: -vehicle.position },
            south: { x: -15, y: vehicle.position },
            east: { x: vehicle.position, y: -15 },
            west: { x: -vehicle.position, y: -15 }
        };

        const offset = roadOffsets[vehicle.road] || { x: 0, y: 0 };
        return {
            x: this.canvas.width / 2 + offset.x,
            y: this.canvas.height / 2 + offset.y
        };
    }

    drawAnimations(animations, intersections) {
        animations.forEach(animation => {
            if (animation.render) {
                animation.render(this.ctx, intersections);
            }
        });
    }

    cleanup() {
        // Cleanup resources if needed
    }

    initializeScene(intersections) {
        // Initialize 2D scene
        console.log('Initializing 2D scene with', intersections.length, 'intersections');
    }
}

// Placeholder renderers for other view types
class ThreeJSRenderer {
    constructor(canvas) {
        this.canvas = canvas;
    }

    initialize() {
        console.log('Initializing 3D renderer');
    }

    render(data) {
        // 3D rendering would go here
        // (placeholder)
    }

    cleanup() {
        console.log('Cleaning up 3D renderer');
    }
}

class HeatmapRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    initialize() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }

    render(data) {
        this.clearCanvas();
        this.drawHeatmap(data.vehicles, data.intersections);
    }

    drawHeatmap(vehicles, intersections) {
        // Create congestion heatmap
        const congestion = this.calculateCongestion(vehicles, intersections);
        
        this.ctx.globalAlpha = 0.6;
        intersections.forEach(intersection => {
            const level = congestion[intersection.id] || 0;
            const color = this.getCongestionColor(level);
            
            this.ctx.fillStyle = color;
            this.ctx.fillRect(intersection.x - 50, intersection.y - 50, 100, 100);
        });
        this.ctx.globalAlpha = 1.0;
    }

    calculateCongestion(vehicles, intersections) {
        const congestion = {};
        
        intersections.forEach(intersection => {
            const vehiclesAtIntersection = vehicles.filter(v => 
                this.isVehicleAtIntersection(v, intersection)
            );
            
            congestion[intersection.id] = Math.min(1, vehiclesAtIntersection.length / 10);
        });
        
        return congestion;
    }

    isVehicleAtIntersection(vehicle, intersection) {
        // Simplified check - in real implementation, use actual position
        return vehicle.position < 100; // Close to intersection
    }

    getCongestionColor(level) {
        if (level < 0.3) return '#00b894'; // Green
        if (level < 0.6) return '#fdcb6e'; // Yellow
        if (level < 0.8) return '#e17055'; // Orange
        return '#e74c3c'; // Red
    }

    cleanup() {
        // Cleanup resources
    }
}
