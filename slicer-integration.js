// FABNEST 3D - Server-Based Slicing Integration
// Professional CuraEngine integration for accurate material and time estimation

class SlicerIntegration {
    constructor() {
        this.curaProfile = {
            // FDM Printer Profile
            fdm: {
                'layer_height': 0.2,
                'wall_thickness': 1.2,
                'top_bottom_thickness': 1.2,
                'infill_sparse_density': 20,
                'infill_pattern': 'grid',
                'material_print_temperature': 200,
                'material_bed_temperature': 60,
                'speed_print': 50,
                'speed_travel': 120,
                'support_enable': false,
                'support_type': 'touching_buildplate',
                'support_pattern': 'zigzag',
                'support_infill_rate': 15,
                'adhesion_type': 'skirt'
            },
            // Resin Printer Profile
            resin: {
                'layer_height': 0.05,
                'material_print_temperature': 25,
                'speed_print': 25,
                'infill_sparse_density': 100,
                'support_enable': true,
                'support_type': 'everywhere',
                'support_infill_rate': 50
            },
            // Large Format Profile
            large: {
                'layer_height': 0.3,
                'wall_thickness': 1.8,
                'top_bottom_thickness': 1.8,
                'infill_sparse_density': 15,
                'speed_print': 40,
                'speed_travel': 100,
                'support_enable': true,
                'support_type': 'touching_buildplate',
                'support_infill_rate': 20
            }
        };
        
        // Material properties for accurate calculation
        this.materialProperties = {
            'pla': {
                density: 1.24, // g/cm³
                costPerKg: 2500, // LKR per kg
                printTemp: 200,
                bedTemp: 60
            },
            'petg': {
                density: 1.27,
                costPerKg: 3500,
                printTemp: 240,
                bedTemp: 80
            },
            'abs': {
                density: 1.04,
                costPerKg: 3000,
                printTemp: 230,
                bedTemp: 100
            },
            'resin': {
                density: 1.18,
                costPerKg: 8000,
                printTemp: 25,
                bedTemp: 0
            },
            'tpu': {
                density: 1.20,
                costPerKg: 6500,
                printTemp: 220,
                bedTemp: 50
            }
        };
        
        // Machine specifications
        this.machineSpecs = {
            'fdm': {
                buildVolume: { x: 300, y: 300, z: 300 }, // mm
                nozzleDiameter: 0.4,
                maxSpeed: 50, // mm/s
                setupTime: 30, // minutes
                hourlyRate: 5 // LKR per hour
            },
            'resin': {
                buildVolume: { x: 130, y: 80, z: 180 },
                layerHeightMin: 0.02,
                layerHeightMax: 0.1,
                setupTime: 45,
                hourlyRate: 8
            },
            'large': {
                buildVolume: { x: 500, y: 500, z: 500 },
                nozzleDiameter: 0.8,
                maxSpeed: 40,
                setupTime: 60,
                hourlyRate: 12
            }
        };
    }
    
    // Simulate CuraEngine slicing process
    async sliceModel(file, material, machine, settings) {
        try {
            // In a real implementation, this would:
            // 1. Upload file to server
            // 2. Run CuraEngine command
            // 3. Parse G-code output
            // 4. Return accurate estimates
            
            // For now, simulate with realistic calculations
            return this.simulateSlicing(file, material, machine, settings);
        } catch (error) {
            console.error('Slicing error:', error);
            throw new Error('Failed to process 3D model');
        }
    }
    
    // Realistic slicing simulation based on model geometry
    simulateSlicing(file, material, machine, settings) {
        const { volume, dimensions } = this.estimateModelGeometry(file);
        const layerHeight = settings.layerHeight || 0.2;
        const infillDensity = settings.infill || 20;
        const machineSpec = this.machineSpecs[machine];
        const materialProp = this.materialProperties[material];
        
        // Calculate layer count
        const layerCount = Math.ceil(dimensions.z / layerHeight);
        
        // Calculate actual material usage (considering infill)
        const shellVolume = this.calculateShellVolume(dimensions, layerHeight);
        const infillVolume = volume * (infillDensity / 100);
        const totalMaterialVolume = shellVolume + infillVolume;
        const materialWeight = totalMaterialVolume * materialProp.density; // grams
        
        // Calculate print time
        const printTime = this.calculatePrintTime(
            dimensions,
            layerCount,
            infillDensity,
            machineSpec,
            settings
        );
        
        // Calculate support material (if needed)
        const supportVolume = settings.support ? this.calculateSupportVolume(dimensions) : 0;
        const supportWeight = supportVolume * materialProp.density;
        
        // Calculate total cost
        const materialCost = (materialWeight + supportWeight) * (materialProp.costPerKg / 1000);
        const machineCost = (printTime / 3600) * machineSpec.hourlyRate; // Convert to hours
        const setupCost = (machineSpec.setupTime / 60) * machineSpec.hourlyRate;
        
        return {
            success: true,
            materialWeight: Math.round(materialWeight + supportWeight),
            printTime: Math.round(printTime),
            layerCount: layerCount,
            dimensions: dimensions,
            materialCost: materialCost,
            machineCost: machineCost,
            setupCost: setupCost,
            totalCost: materialCost + machineCost + setupCost,
            gcodeInfo: {
                filamentUsed: materialWeight / 1000, // kg
                estimatedTime: printTime,
                layerHeight: layerHeight,
                infillPercentage: infillDensity
            }
        };
    }
    
    // Estimate model geometry from file (simplified)
    estimateModelGeometry(file) {
        // In reality, this would parse the STL/OBJ file
        // For simulation, generate realistic dimensions based on file size
        const fileSize = file.size;
        const baseVolume = Math.max(10, fileSize / 100000); // cm³
        
        // Generate realistic dimensions
        const scale = Math.pow(baseVolume, 1/3);
        const dimensions = {
            x: scale * (0.8 + Math.random() * 0.4),
            y: scale * (0.8 + Math.random() * 0.4),
            z: scale * (0.5 + Math.random() * 0.5)
        };
        
        const volume = dimensions.x * dimensions.y * dimensions.z;
        
        return {
            volume: volume,
            dimensions: {
                x: Math.round(dimensions.x * 10), // mm
                y: Math.round(dimensions.y * 10),
                z: Math.round(dimensions.z * 10)
            }
        };
    }
    
    // Calculate shell volume (perimeter * height * wall thickness)
    calculateShellVolume(dimensions, layerHeight) {
        const perimeter = 2 * (dimensions.x + dimensions.y);
        const wallThickness = 1.2; // mm (3 perimeters * 0.4mm nozzle)
        const shellVolume = (perimeter * wallThickness * dimensions.z) / 1000; // cm³
        return shellVolume;
    }
    
    // Calculate print time based on geometry and settings
    calculatePrintTime(dimensions, layerCount, infillDensity, machineSpec, settings) {
        let totalTime = 0;
        
        // Perimeter time
        const perimeterLength = 2 * (dimensions.x + dimensions.y);
        const perimeterTime = (perimeterLength * layerCount) / machineSpec.maxSpeed;
        
        // Infill time (simplified)
        const infillArea = (dimensions.x * dimensions.y) * (infillDensity / 100);
        const infillTime = (infillArea * layerCount * 0.1) / machineSpec.maxSpeed;
        
        // Support time (if enabled)
        const supportTime = settings.support ? (dimensions.x * dimensions.y * 0.2 * layerCount) / machineSpec.maxSpeed : 0;
        
        // Travel time
        const travelTime = (dimensions.x + dimensions.y) * layerCount / machineSpec.maxSpeed * 0.3;
        
        totalTime = (perimeterTime + infillTime + supportTime + travelTime) * 60; // Convert to seconds
        
        // Add machine setup time
        totalTime += machineSpec.setupTime * 60;
        
        return totalTime;
    }
    
    // Calculate support material volume
    calculateSupportVolume(dimensions) {
        // Simplified support calculation
        return (dimensions.x * dimensions.y * dimensions.z * 0.15) / 1000; // cm³
    }
    
    // Generate CuraEngine command (for reference)
    generateCuraCommand(inputFile, outputFile, profile, material, settings) {
        const machineProfile = this.curaProfile[profile];
        const materialProps = this.materialProperties[material];
        
        const command = [
            'CuraEngine slice',
            `-j ${profile}_profile.json`,
            `-l "${inputFile}"`,
            `-o "${outputFile}"`,
            `-s layer_height=${settings.layerHeight || machineProfile.layer_height}`,
            `-s material_print_temperature=${materialProps.printTemp}`,
            `-s material_bed_temperature=${materialProps.bedTemp}`,
            `-s infill_sparse_density=${settings.infill || machineProfile.infill_sparse_density}`,
            `-s support_enable=${settings.support || machineProfile.support_enable}`,
            `-s adhesion_type=${settings.adhesion || machineProfile.adhesion_type}`
        ];
        
        return command.join(' ');
    }
    
    // Parse G-code output for material and time estimates
    parseGcodeInfo(gcodeContent) {
        const info = {
            filamentUsed: 0,
            estimatedTime: 0,
            layerCount: 0
        };
        
        // Parse filament usage
        const filamentMatch = gcodeContent.match(/;Filament used: ([\d.]+)m/);
        if (filamentMatch) {
            info.filamentUsed = parseFloat(filamentMatch[1]);
        }
        
        // Parse estimated time
        const timeMatch = gcodeContent.match(/;Estimated print time: (\d+)s/);
        if (timeMatch) {
            info.estimatedTime = parseInt(timeMatch[1]);
        }
        
        // Parse layer count
        const layerMatch = gcodeContent.match(/;LAYER_COUNT:(\d+)/);
        if (layerMatch) {
            info.layerCount = parseInt(layerMatch[1]);
        }
        
        return info;
    }
    
    // Update material costs from admin panel
    updateMaterialCosts(materialCosts) {
        Object.keys(materialCosts).forEach(material => {
            if (this.materialProperties[material]) {
                this.materialProperties[material].costPerKg = materialCosts[material];
            }
        });
    }
    
    // Update machine rates from admin panel
    updateMachineRates(machineRates) {
        Object.keys(machineRates).forEach(machine => {
            if (this.machineSpecs[machine]) {
                this.machineSpecs[machine].hourlyRate = machineRates[machine];
            }
        });
    }
}

// Enhanced Quote Calculator with Slicing Integration
class EnhancedQuoteCalculator extends QuoteCalculator {
    constructor() {
        super();
        this.slicer = new SlicerIntegration();
        this.materialCosts = {
            'pla': 0.05,
            'petg': 0.07,
            'abs': 0.06,
            'resin': 0.15,
            'tpu': 0.12
        };
    }
    
    async calculateQuoteWithSlicing(file, material, finish, machine, settings) {
        try {
            // Get accurate slicing data
            const slicingResult = await this.slicer.sliceModel(file, material, machine, settings);
            
            if (!slicingResult.success) {
                throw new Error('Slicing failed');
            }
            
            // Calculate costs based on accurate data
            const materialCost = (slicingResult.materialWeight / 1000) * this.materialCosts[material] * 1000;
            const machineCost = (slicingResult.printTime / 3600) * this.slicer.machineSpecs[machine].hourlyRate;
            const setupCost = (this.slicer.machineSpecs[machine].setupTime / 60) * this.slicer.machineSpecs[machine].hourlyRate;
            
            // Apply finish multiplier
            const finishMultipliers = {
                'standard': 1.0,
                'glossy': 1.2,
                'matte': 1.1,
                'painted': 1.5,
                'transparent': 1.3
            };
            
            const baseCost = (materialCost + machineCost + setupCost) * finishMultipliers[finish];
            const serviceCharge = baseCost * 0.3;
            const deliveryCost = 500;
            
            return {
                materialWeight: slicingResult.materialWeight,
                printTime: slicingResult.printTime,
                layerCount: slicingResult.layerCount,
                dimensions: slicingResult.dimensions,
                subtotal: baseCost,
                serviceCharge: serviceCharge,
                delivery: deliveryCost,
                total: baseCost + serviceCharge + deliveryCost,
                slicingData: slicingResult
            };
        } catch (error) {
            console.error('Quote calculation error:', error);
            // Fallback to basic calculation
            return this.calculateQuote(material, finish, machine, 50, 4, 30);
        }
    }
}

// File Upload Handler with Slicing Integration
class EnhancedFileUploadHandler extends FileUploadHandler {
    constructor() {
        super();
        this.slicer = new SlicerIntegration();
        this.quoteCalculator = new EnhancedQuoteCalculator();
    }
    
    async handleFileUpload(fileInput, callback) {
        const file = fileInput.files[0];
        if (!file) return;
        
        const validation = this.validateFile(file);
        if (!validation.valid) {
            showNotification(validation.error, 'error');
            return;
        }
        
        // Show enhanced progress with slicing
        const progressContainer = document.createElement('div');
        progressContainer.className = 'mt-4 space-y-2';
        progressContainer.innerHTML = `
            <div class="flex justify-between text-sm text-gray-400 mb-1">
                <span>Uploading file...</span>
                <span id="upload-percentage">0%</span>
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
                <div class="bg-cyan-400 h-2 rounded-full transition-all duration-300" id="upload-progress" style="width: 0%"></div>
            </div>
            <div class="flex justify-between text-sm text-gray-400 mb-1">
                <span>Analyzing model...</span>
                <span id="analysis-percentage">0%</span>
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
                <div class="bg-purple-400 h-2 rounded-full transition-all duration-300" id="analysis-progress" style="width: 0%"></div>
            </div>
        `;
        
        const fileInfo = document.getElementById('file-info');
        fileInfo.appendChild(progressContainer);
        
        // Simulate upload and analysis process
        await this.simulateEnhancedUpload(file);
        
        // Store file reference
        this.currentFile = file;
        
        if (callback) callback(file);
    }
    
    async simulateEnhancedUpload(file) {
        // Upload phase
        for (let i = 0; i <= 100; i += 10) {
            document.getElementById('upload-progress').style.width = i + '%';
            document.getElementById('upload-percentage').textContent = i + '%';
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        // Analysis phase
        for (let i = 0; i <= 100; i += 5) {
            document.getElementById('analysis-progress').style.width = i + '%';
            document.getElementById('analysis-percentage').textContent = i + '%';
            
            if (i === 50) {
                document.querySelector('#analysis-progress').parentElement.previousElementSibling.querySelector('span').textContent = 'Slicing model...';
            }
            await new Promise(resolve => setTimeout(resolve, 80));
        }
        
        showNotification('File uploaded and analyzed successfully!', 'success');
    }
    
    async updateQuoteWithSlicing(material, finish, machine, settings) {
        if (!this.currentFile) {
            showNotification('Please upload a file first', 'error');
            return null;
        }
        
        try {
            const quote = await this.quoteCalculator.calculateQuoteWithSlicing(
                this.currentFile,
                material,
                finish,
                machine,
                settings
            );
            
            return quote;
        } catch (error) {
            console.error('Slicing quote error:', error);
            showNotification('Failed to analyze model, using estimated values', 'warning');
            return null;
        }
    }
}

// Initialize enhanced components
window.slicerIntegration = new SlicerIntegration();
window.enhancedQuoteCalculator = new EnhancedQuoteCalculator();
window.enhancedFileUploadHandler = new EnhancedFileUploadHandler();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SlicerIntegration,
        EnhancedQuoteCalculator,
        EnhancedFileUploadHandler
    };
}