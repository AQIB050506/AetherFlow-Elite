// Business Impact and ROI Calculator
class BusinessCalculator {
    constructor() {
        this.baselineMetrics = this.initializeBaseline();
        this.cityData = this.initializeCityData();
        this.assumptions = this.getDefaultAssumptions();
    }

    initializeBaseline() {
        return {
            avgCommuteTime: 45, // minutes
            fuelConsumption: 8.5, // liters per 100km
            co2PerLiter: 2.31, // kg CO2 per liter
            vehicleOperatingCost: 0.15, // $ per km
            valueOfTime: 25, // $ per hour
            accidentRate: 0.0001, // accidents per vehicle km
            accidentCost: 15000 // $ per accident
        };
    }

    initializeCityData() {
        return {
            'new-york': {
                population: 8419000,
                vehicles: 2000000,
                dailyTrips: 8000000,
                avgTripLength: 12, // km
                intersections: 12000
            },
            'london': {
                population: 8982000,
                vehicles: 2600000,
                dailyTrips: 11000000,
                avgTripLength: 10,
                intersections: 6000
            },
            'bangalore': {
                population: 12479000,
                vehicles: 8000000,
                dailyTrips: 15000000,
                avgTripLength: 8,
                intersections: 8000
            }
        };
    }

    getDefaultAssumptions() {
        return {
            timeSavePerTrip: 0.25, // 25% time saving
            fuelSavePerTrip: 0.15, // 15% fuel saving
            accidentReduction: 0.20, // 20% accident reduction
            implementationCostPerIntersection: 50000, // $
            annualMaintenancePerIntersection: 5000, // $
            systemLifespan: 10, // years
            discountRate: 0.08 // 8%
        };
    }

    calculateAnnualImpact(city, improvementMetrics = null) {
        const cityInfo = this.cityData[city] || this.cityData['new-york'];
        const assumptions = improvementMetrics || this.assumptions;
        
        const dailyVehicleKm = cityInfo.dailyTrips * cityInfo.avgTripLength;
        const annualVehicleKm = dailyVehicleKm * 250; // 250 working days
        
        // Time savings
        const timeSavePerTrip = this.baselineMetrics.avgCommuteTime * assumptions.timeSavePerTrip;
        const annualTimeSaved = cityInfo.dailyTrips * timeSavePerTrip * 250 / 60; // hours
        const timeValue = annualTimeSaved * this.baselineMetrics.valueOfTime;
        
        // Fuel savings
        const fuelPerKm = this.baselineMetrics.fuelConsumption / 100;
        const annualFuelSaved = annualVehicleKm * fuelPerKm * assumptions.fuelSavePerTrip;
        const fuelCost = annualFuelSaved * 1.5; // $1.5 per liter
        
        // Emission reduction
        const co2Reduction = annualFuelSaved * this.baselineMetrics.co2PerLiter;
        
        // Accident reduction
        const annualAccidents = annualVehicleKm * this.baselineMetrics.accidentRate;
        const accidentsPrevented = annualAccidents * assumptions.accidentReduction;
        const accidentCostSavings = accidentsPrevented * this.baselineMetrics.accidentCost;
        
        // Operating cost savings
        const operatingCostSavings = annualVehicleKm * this.baselineMetrics.vehicleOperatingCost * assumptions.fuelSavePerTrip;
        
        return {
            city: city,
            annualTimeSaved: annualTimeSaved,
            timeValue: timeValue,
            fuelSaved: annualFuelSaved,
            fuelCostSavings: fuelCost,
            co2Reduction: co2Reduction,
            accidentsPrevented: accidentsPrevented,
            accidentCostSavings: accidentCostSavings,
            operatingCostSavings: operatingCostSavings,
            totalAnnualSavings: timeValue + fuelCost + accidentCostSavings + operatingCostSavings
        };
    }

    calculateROI(city, implementationScale = 1.0) {
        const cityInfo = this.cityData[city] || this.cityData['new-york'];
        const impact = this.calculateAnnualImpact(city);
        
        const implementationCost = cityInfo.intersections * this.assumptions.implementationCostPerIntersection * implementationScale;
        const annualMaintenance = cityInfo.intersections * this.assumptions.annualMaintenancePerIntersection * implementationScale;
        
        // Calculate NPV over system lifespan
        let npv = 0;
        for (let year = 1; year <= this.assumptions.systemLifespan; year++) {
            const annualBenefit = impact.totalAnnualSavings - annualMaintenance;
            const discountedBenefit = annualBenefit / Math.pow(1 + this.assumptions.discountRate, year);
            npv += discountedBenefit;
        }
        
        const roi = (npv - implementationCost) / implementationCost;
        const paybackPeriod = implementationCost / (impact.totalAnnualSavings - annualMaintenance);
        
        return {
            implementationCost: implementationCost,
            annualMaintenance: annualMaintenance,
            annualBenefits: impact.totalAnnualSavings,
            netAnnualBenefit: impact.totalAnnualSavings - annualMaintenance,
            npv: npv,
            roi: roi,
            paybackPeriod: paybackPeriod,
            breakEvenYear: Math.ceil(paybackPeriod)
        };
    }

    generateBusinessCase(city, implementationScale = 1.0) {
        const impact = this.calculateAnnualImpact(city);
        const roi = this.calculateROI(city, implementationScale);
        
        return {
            executiveSummary: this.generateExecutiveSummary(impact, roi),
            financialAnalysis: roi,
            impactAnalysis: impact,
            implementationPlan: this.generateImplementationPlan(city, implementationScale),
            riskAssessment: this.assessRisks(),
            recommendations: this.generateRecommendations(impact, roi)
        };
    }

    generateExecutiveSummary(impact, roi) {
        return {
            title: "AetherFlow Elite - Business Case Summary",
            keyBenefits: [
                `Annual time savings: ${Math.round(impact.annualTimeSaved / 1000)}k hours`,
                `Fuel savings: ${Math.round(impact.fuelSaved)} liters`,
                `CO2 reduction: ${Math.round(impact.co2Reduction / 1000)} tons`,
                `Accidents prevented: ${Math.round(impact.accidentsPrevented)} per year`,
                `Total economic benefit: $${Math.round(impact.totalAnnualSavings / 1000000)}M annually`
            ],
            financialHighlights: [
                `ROI: ${(roi.roi * 100).toFixed(1)}%`,
                `Payback period: ${roi.paybackPeriod.toFixed(1)} years`,
                `NPV: $${Math.round(roi.npv / 1000000)}M`
            ],
            conclusion: "AetherFlow Elite delivers substantial economic, environmental, and social benefits with attractive financial returns."
        };
    }

    generateImplementationPlan(city, scale) {
        const cityInfo = this.cityData[city] || this.cityData['new-york'];
        const intersectionsToImplement = Math.floor(cityInfo.intersections * scale);
        
        return {
            phase1: {
                duration: '6 months',
                intersections: Math.floor(intersectionsToImplement * 0.2),
                focus: 'High-traffic corridors and emergency routes',
                deliverables: ['Core AI optimization', 'Emergency vehicle priority']
            },
            phase2: {
                duration: '12 months',
                intersections: Math.floor(intersectionsToImplement * 0.5),
                focus: 'City-wide deployment and coordination',
                deliverables: ['Multi-intersection coordination', 'Predictive analytics']
            },
            phase3: {
                duration: '6 months',
                intersections: intersectionsToImplement,
                focus: 'System optimization and integration',
                deliverables: ['Full feature deployment', 'Integration with city systems']
            },
            totalTimeline: '24 months',
            totalCost: cityInfo.intersections * this.assumptions.implementationCostPerIntersection * scale
        };
    }

    assessRisks() {
        return {
            technical: [
                {
                    risk: 'System integration complexity',
                    probability: 'Medium',
                    impact: 'High',
                    mitigation: 'Phased implementation and thorough testing'
                },
                {
                    risk: 'Sensor reliability issues',
                    probability: 'Low',
                    impact: 'Medium',
                    mitigation: 'Redundant sensor systems and fallback modes'
                }
            ],
            operational: [
                {
                    risk: 'Public acceptance and behavior change',
                    probability: 'Medium',
                    impact: 'Medium',
                    mitigation: 'Public awareness campaigns and gradual implementation'
                },
                {
                    risk: 'Cybersecurity threats',
                    probability: 'High',
                    impact: 'High',
                    mitigation: 'Blockchain security and regular audits'
                }
            ],
            financial: [
                {
                    risk: 'Cost overruns',
                    probability: 'Low',
                    impact: 'Medium',
                    mitigation: 'Fixed-price contracts and contingency planning'
                },
                {
                    risk: 'Benefits realization',
                    probability: 'Low',
                    impact: 'High',
                    mitigation: 'Pilot projects and continuous monitoring'
                }
            ]
        };
    }

    generateRecommendations(impact, roi) {
        const recommendations = [];
        
        if (roi.roi > 1.0) {
            recommendations.push("Proceed with full implementation - strong financial returns");
        } else if (roi.roi > 0.5) {
            recommendations.push("Consider phased implementation starting with high-impact areas");
        } else {
            recommendations.push("Evaluate alternative deployment strategies or seek grants");
        }
        
        if (impact.co2Reduction > 1000000) { // 1000 tons
            recommendations.push("Potential for carbon credit monetization");
        }
        
        if (impact.accidentsPrevented > 100) {
            recommendations.push("Significant public safety benefits - consider emergency services partnership");
        }
        
        return recommendations;
    }

    // Scenario analysis
    analyzeScenarios(city) {
        const scenarios = {
            optimistic: {
                timeSavePerTrip: 0.35,
                fuelSavePerTrip: 0.20,
                accidentReduction: 0.25
            },
            pessimistic: {
                timeSavePerTrip: 0.15,
                fuelSavePerTrip: 0.10,
                accidentReduction: 0.15
            },
            current: this.assumptions
        };
        
        const results = {};
        Object.keys(scenarios).forEach(scenario => {
            results[scenario] = {
                impact: this.calculateAnnualImpact(city, scenarios[scenario]),
                roi: this.calculateROI(city, 1.0, scenarios[scenario])
            };
        });
        
        return results;
    }

    // Social and environmental impact
    calculateSocialImpact(city) {
        const impact = this.calculateAnnualImpact(city);
        
        return {
            productivity: {
                description: "Time savings converted to productive work",
                value: impact.annualTimeSaved * 0.7, // 70% converted to work
                unit: "hours"
            },
            environmental: {
                co2Reduction: impact.co2Reduction,
                equivalentCars: Math.round(impact.co2Reduction / 4200), // Average car emissions
                treesPlanted: Math.round(impact.co2Reduction / 21.77) // CO2 absorbed per tree
            },
            publicHealth: {
                accidentsPrevented: impact.accidentsPrevented,
                livesSaved: Math.round(impact.accidentsPrevented * 0.01), // 1% fatal accidents
                injuriesPrevented: Math.round(impact.accidentsPrevented * 0.2) // 20% injury accidents
            },
            qualityOfLife: {
                stressReduction: "Significant reduction in commute stress",
                predictability: "More reliable travel times",
                accessibility: "Improved emergency response times"
            }
        };
    }

    // Export for reports
    generateReport(city, format = 'html') {
        const businessCase = this.generateBusinessCase(city);
        
        switch (format) {
            case 'html':
                return this.generateHTMLReport(businessCase);
            case 'json':
                return JSON.stringify(businessCase, null, 2);
            case 'csv':
                return this.generateCSVReport(businessCase);
            default:
                return businessCase;
        }
    }

    generateHTMLReport(businessCase) {
        // Simplified HTML report generation
        return `
            <div class="business-case-report">
                <h1>${businessCase.executiveSummary.title}</h1>
                <h2>Key Benefits</h2>
                <ul>
                    ${businessCase.executiveSummary.keyBenefits.map(benefit => 
                        `<li>${benefit}</li>`
                    ).join('')}
                </ul>
                <h2>Financial Highlights</h2>
                <ul>
                    ${businessCase.executiveSummary.financialHighlights.map(highlight => 
                        `<li>${highlight}</li>`
                    ).join('')}
                </ul>
            </div>
        `;
    }

    generateCSVReport(businessCase) {
        // Simplified CSV generation
        const headers = ['Metric', 'Value', 'Unit'];
        const rows = [
            ['Annual Time Savings', businessCase.impactAnalysis.annualTimeSaved, 'hours'],
            ['Fuel Savings', businessCase.impactAnalysis.fuelSaved, 'liters'],
            ['CO2 Reduction', businessCase.impactAnalysis.co2Reduction, 'kg'],
            ['Total Economic Benefit', businessCase.impactAnalysis.totalAnnualSavings, 'USD'],
            ['ROI', (businessCase.financialAnalysis.roi * 100).toFixed(1), '%'],
            ['Payback Period', businessCase.financialAnalysis.paybackPeriod.toFixed(1), 'years']
        ];
        
        return [headers, ...rows].map(row => row.join(',')).join('\n');
    }
}

// Export business calculator
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BusinessCalculator;
}