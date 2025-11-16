import React, { useState, useEffect, useRef } from 'react';
import { Camera, Upload, MapPin, Leaf, Download, Check, AlertCircle, Info, ChevronRight, Sun, Droplets, Wind, ThermometerSun } from 'lucide-react';

// Plant database with comprehensive information
const PLANT_DATABASE = [
  // FRUIT TREES
  {
    id: 'apple-dwarf',
    name: 'Dwarf Apple Tree',
    scientificName: 'Malus domestica',
    category: 'Fruit Tree',
    type: 'Dwarf',
    native: false,
    zones: [3, 4, 5, 6, 7, 8],
    sunRequirement: 'Full Sun',
    waterNeeds: 'Medium',
    soilPH: { min: 6.0, max: 7.0 },
    soilType: ['Loam', 'Sandy Loam', 'Clay Loam'],
    spacing: '8-10 feet',
    height: '8-10 feet',
    maintenance: 'Medium',
    yieldTime: '2-3 years',
    features: ['Pollinator Friendly', 'Edible Fruit', 'Beautiful Blossoms'],
    pollination: 'Requires cross-pollination',
    companionPlants: ['Chives', 'Nasturtium', 'Comfrey'],
    harvestSeason: 'Late Summer to Fall',
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400'
  },
  {
    id: 'pear-dwarf',
    name: 'Dwarf Pear Tree',
    scientificName: 'Pyrus communis',
    category: 'Fruit Tree',
    type: 'Dwarf',
    native: false,
    zones: [4, 5, 6, 7, 8],
    sunRequirement: 'Full Sun',
    waterNeeds: 'Medium',
    soilPH: { min: 6.0, max: 7.0 },
    soilType: ['Loam', 'Clay Loam'],
    spacing: '12-15 feet',
    height: '10-12 feet',
    maintenance: 'Medium',
    yieldTime: '3-4 years',
    features: ['Edible Fruit', 'Beautiful Blossoms'],
    pollination: 'Requires cross-pollination',
    companionPlants: ['Clover', 'Yarrow'],
    harvestSeason: 'Late Summer to Fall',
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400'
  },
  // BERRIES
  {
    id: 'blueberry-highbush',
    name: 'Highbush Blueberry',
    scientificName: 'Vaccinium corymbosum',
    category: 'Berry Shrub',
    type: 'Shrub',
    native: true,
    zones: [3, 4, 5, 6, 7],
    sunRequirement: 'Full Sun to Partial Shade',
    waterNeeds: 'Medium to High',
    soilPH: { min: 4.5, max: 5.5 },
    soilType: ['Sandy', 'Loam', 'Acidic'],
    spacing: '4-6 feet',
    height: '4-6 feet',
    maintenance: 'Medium',
    yieldTime: '2-3 years',
    features: ['Native', 'Edible Fruit', 'Fall Color', 'Pollinator Friendly'],
    pollination: 'Self-fertile but better with cross-pollination',
    companionPlants: ['Rhododendron', 'Azalea', 'Ferns'],
    harvestSeason: 'Summer',
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400'
  },
  {
    id: 'raspberry-heritage',
    name: 'Heritage Raspberry',
    scientificName: 'Rubus idaeus',
    category: 'Berry Shrub',
    type: 'Cane',
    native: false,
    zones: [4, 5, 6, 7, 8],
    sunRequirement: 'Full Sun',
    waterNeeds: 'Medium',
    soilPH: { min: 6.0, max: 6.5 },
    soilType: ['Loam', 'Sandy Loam'],
    spacing: '2-3 feet',
    height: '4-6 feet',
    maintenance: 'Medium to High',
    yieldTime: '1-2 years',
    features: ['Edible Fruit', 'Fall Bearing', 'Medicinal'],
    pollination: 'Self-fertile',
    companionPlants: ['Garlic', 'Tansy', 'Yarrow'],
    harvestSeason: 'Summer and Fall',
    image: 'https://images.unsplash.com/photo-1577003833154-a9efedac2030?w=400'
  },
  {
    id: 'strawberry-everbearing',
    name: 'Everbearing Strawberry',
    scientificName: 'Fragaria × ananassa',
    category: 'Berry Groundcover',
    type: 'Groundcover',
    native: false,
    zones: [3, 4, 5, 6, 7, 8, 9],
    sunRequirement: 'Full Sun',
    waterNeeds: 'Medium',
    soilPH: { min: 5.8, max: 6.5 },
    soilType: ['Loam', 'Sandy Loam'],
    spacing: '12-18 inches',
    height: '6-8 inches',
    maintenance: 'Medium',
    yieldTime: '1 year',
    features: ['Edible Fruit', 'Groundcover', 'Multiple Harvests'],
    pollination: 'Self-fertile',
    companionPlants: ['Borage', 'Thyme', 'Lettuce'],
    harvestSeason: 'Spring through Fall',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400'
  },
  // NUTS
  {
    id: 'hazelnut-american',
    name: 'American Hazelnut',
    scientificName: 'Corylus americana',
    category: 'Nut Shrub',
    type: 'Shrub',
    native: true,
    zones: [4, 5, 6, 7, 8, 9],
    sunRequirement: 'Full Sun to Partial Shade',
    waterNeeds: 'Medium',
    soilPH: { min: 5.5, max: 7.5 },
    soilType: ['Loam', 'Clay Loam', 'Sandy Loam'],
    spacing: '10-15 feet',
    height: '8-15 feet',
    maintenance: 'Low',
    yieldTime: '3-5 years',
    features: ['Native', 'Edible Nuts', 'Wildlife Habitat', 'Nitrogen Fixer'],
    pollination: 'Requires cross-pollination',
    companionPlants: ['Elderberry', 'Currant', 'Gooseberry'],
    harvestSeason: 'Fall',
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400'
  },
  // MEDICINAL HERBS
  {
    id: 'echinacea',
    name: 'Purple Coneflower (Echinacea)',
    scientificName: 'Echinacea purpurea',
    category: 'Medicinal Herb',
    type: 'Perennial',
    native: true,
    zones: [3, 4, 5, 6, 7, 8],
    sunRequirement: 'Full Sun',
    waterNeeds: 'Low to Medium',
    soilPH: { min: 6.0, max: 7.0 },
    soilType: ['Loam', 'Sandy', 'Clay'],
    spacing: '18-24 inches',
    height: '2-4 feet',
    maintenance: 'Low',
    yieldTime: '1 year',
    features: ['Native', 'Medicinal', 'Pollinator Friendly', 'Drought Tolerant'],
    pollination: 'Self-fertile',
    companionPlants: ['Black-eyed Susan', 'Bee Balm', 'Yarrow'],
    harvestSeason: 'Summer to Fall',
    image: 'https://images.unsplash.com/photo-1592477725143-2e57dc728f0a?w=400'
  },
  {
    id: 'mint',
    name: 'Mint',
    scientificName: 'Mentha spp.',
    category: 'Culinary/Medicinal Herb',
    type: 'Perennial',
    native: false,
    zones: [3, 4, 5, 6, 7, 8, 9],
    sunRequirement: 'Full Sun to Partial Shade',
    waterNeeds: 'Medium to High',
    soilPH: { min: 6.0, max: 7.0 },
    soilType: ['Loam', 'Moist'],
    spacing: '12-18 inches',
    height: '1-2 feet',
    maintenance: 'Low',
    yieldTime: '1 season',
    features: ['Culinary', 'Medicinal', 'Tea', 'Spreads Readily'],
    pollination: 'Self-fertile',
    companionPlants: ['Tomatoes', 'Cabbage'],
    harvestSeason: 'Spring through Fall',
    image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400'
  },
  {
    id: 'chamomile',
    name: 'Chamomile',
    scientificName: 'Matricaria chamomilla',
    category: 'Medicinal Herb',
    type: 'Annual',
    native: false,
    zones: [3, 4, 5, 6, 7, 8, 9],
    sunRequirement: 'Full Sun',
    waterNeeds: 'Medium',
    soilPH: { min: 5.6, max: 7.5 },
    soilType: ['Loam', 'Sandy'],
    spacing: '6-8 inches',
    height: '8-24 inches',
    maintenance: 'Low',
    yieldTime: '1 season',
    features: ['Medicinal', 'Tea', 'Pollinator Friendly', 'Self-Seeding'],
    pollination: 'Self-fertile',
    companionPlants: ['Mint', 'Basil', 'Rosemary'],
    harvestSeason: 'Summer',
    image: 'https://images.unsplash.com/photo-1512069511692-c96ecdc36f4e?w=400'
  },
  // POLLINATOR PLANTS
  {
    id: 'bee-balm',
    name: 'Bee Balm',
    scientificName: 'Monarda didyma',
    category: 'Pollinator Plant',
    type: 'Perennial',
    native: true,
    zones: [4, 5, 6, 7, 8, 9],
    sunRequirement: 'Full Sun to Partial Shade',
    waterNeeds: 'Medium',
    soilPH: { min: 6.0, max: 6.7 },
    soilType: ['Loam', 'Moist'],
    spacing: '18-24 inches',
    height: '2-4 feet',
    maintenance: 'Low',
    yieldTime: '1 year',
    features: ['Native', 'Pollinator Magnet', 'Medicinal', 'Tea', 'Edible Flowers'],
    pollination: 'Self-fertile',
    companionPlants: ['Tomatoes', 'Echinacea', 'Black-eyed Susan'],
    harvestSeason: 'Summer',
    image: 'https://images.unsplash.com/photo-1597848212624-e530bb4d8f82?w=400'
  },
  {
    id: 'milkweed',
    name: 'Common Milkweed',
    scientificName: 'Asclepias syriaca',
    category: 'Pollinator Plant',
    type: 'Perennial',
    native: true,
    zones: [3, 4, 5, 6, 7, 8, 9],
    sunRequirement: 'Full Sun',
    waterNeeds: 'Low to Medium',
    soilPH: { min: 4.8, max: 7.8 },
    soilType: ['Loam', 'Sandy', 'Clay'],
    spacing: '18-30 inches',
    height: '2-6 feet',
    maintenance: 'Low',
    yieldTime: '1 year',
    features: ['Native', 'Monarch Butterfly Host', 'Pollinator Friendly', 'Drought Tolerant'],
    pollination: 'Self-fertile',
    companionPlants: ['Prairie Grasses', 'Coneflower', 'Black-eyed Susan'],
    harvestSeason: 'Summer',
    image: 'https://images.unsplash.com/photo-1599835564458-84e5838c04d0?w=400'
  },
  // NITROGEN FIXERS
  {
    id: 'clover-white',
    name: 'White Clover',
    scientificName: 'Trifolium repens',
    category: 'Nitrogen Fixer',
    type: 'Groundcover',
    native: false,
    zones: [3, 4, 5, 6, 7, 8, 9, 10],
    sunRequirement: 'Full Sun to Partial Shade',
    waterNeeds: 'Medium',
    soilPH: { min: 6.0, max: 7.0 },
    soilType: ['Loam', 'Clay', 'Sandy'],
    spacing: '6-12 inches',
    height: '3-6 inches',
    maintenance: 'Low',
    yieldTime: '1 season',
    features: ['Nitrogen Fixer', 'Groundcover', 'Pollinator Friendly', 'Soil Builder'],
    pollination: 'Self-fertile',
    companionPlants: ['Fruit Trees', 'Berries', 'Most Vegetables'],
    harvestSeason: 'Spring through Fall',
    image: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=400'
  },
  {
    id: 'comfrey',
    name: 'Comfrey',
    scientificName: 'Symphytum officinale',
    category: 'Nutrient Accumulator',
    type: 'Perennial',
    native: false,
    zones: [3, 4, 5, 6, 7, 8, 9],
    sunRequirement: 'Full Sun to Partial Shade',
    waterNeeds: 'Medium',
    soilPH: { min: 6.0, max: 7.0 },
    soilType: ['Loam', 'Clay', 'Moist'],
    spacing: '2-3 feet',
    height: '2-4 feet',
    maintenance: 'Low',
    yieldTime: '1 year',
    features: ['Nutrient Accumulator', 'Dynamic Accumulator', 'Medicinal', 'Mulch Producer'],
    pollination: 'Self-fertile',
    companionPlants: ['Fruit Trees', 'Berries'],
    harvestSeason: 'Spring through Fall',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400'
  },
  // MUSHROOMS
  {
    id: 'shiitake',
    name: 'Shiitake Mushroom',
    scientificName: 'Lentinula edodes',
    category: 'Mushroom',
    type: 'Log Culture',
    native: false,
    zones: [3, 4, 5, 6, 7, 8, 9],
    sunRequirement: 'Shade to Partial Shade',
    waterNeeds: 'Medium',
    soilPH: { min: 5.0, max: 6.5 },
    soilType: ['Log Culture', 'Hardwood Logs'],
    spacing: 'N/A - Log Culture',
    height: 'N/A',
    maintenance: 'Low to Medium',
    yieldTime: '6-12 months',
    features: ['Edible', 'Medicinal', 'Shade Tolerant', 'Nutrient Dense'],
    pollination: 'N/A',
    companionPlants: ['Shade-loving plants', 'Ferns'],
    harvestSeason: 'Spring and Fall',
    image: 'https://images.unsplash.com/photo-1553987882-7d5c2d2f02ec?w=400'
  },
  {
    id: 'oyster-mushroom',
    name: 'Oyster Mushroom',
    scientificName: 'Pleurotus ostreatus',
    category: 'Mushroom',
    type: 'Log/Bed Culture',
    native: false,
    zones: [3, 4, 5, 6, 7, 8, 9],
    sunRequirement: 'Shade',
    waterNeeds: 'Medium to High',
    soilPH: { min: 6.0, max: 7.0 },
    soilType: ['Straw', 'Logs', 'Woodchips'],
    spacing: 'N/A',
    height: 'N/A',
    maintenance: 'Low',
    yieldTime: '2-4 months',
    features: ['Edible', 'Easy to Grow', 'Multiple Flushes', 'Decomposer'],
    pollination: 'N/A',
    companionPlants: ['Shade plants'],
    harvestSeason: 'Spring and Fall',
    image: 'https://images.unsplash.com/photo-1613743983303-b3e89f8a7f5f?w=400'
  }
];

const FoodForestSelector = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [consultationData, setConsultationData] = useState({});
  const [soilData, setSoilData] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [selectedPlants, setSelectedPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Consultation questions based on the uploaded document
  const consultationQuestions = [
    {
      id: 'location',
      question: "Let's start with the basics. What is your location? (City, State, ZIP)",
      field: 'location',
      type: 'text',
      icon: <MapPin className="w-5 h-5" />
    },
    {
      id: 'area',
      question: "What is the approximate size of your planting area? (in square feet or acres)",
      field: 'area',
      type: 'text',
      icon: <Leaf className="w-5 h-5" />
    },
    {
      id: 'sunlight',
      question: "How would you describe the sunlight conditions? (Full Sun / Partial Shade / Full Shade)",
      field: 'sunlight',
      type: 'select',
      options: ['Full Sun', 'Partial Sun', 'Partial Shade', 'Full Shade'],
      icon: <Sun className="w-5 h-5" />
    },
    {
      id: 'waterAccess',
      question: "Do you have easy water access? (Municipal water / Well / Rain Collection / Limited)",
      field: 'waterAccess',
      type: 'select',
      options: ['Municipal Water', 'Well Water', 'Rain Collection', 'Limited Access'],
      icon: <Droplets className="w-5 h-5" />
    },
    {
      id: 'maintenanceTime',
      question: "How many hours per week can you dedicate to maintenance? (0-2 / 2-5 / 5-10 / 10+ hours)",
      field: 'maintenanceTime',
      type: 'select',
      options: ['0-2 hours (Low Maintenance)', '2-5 hours (Medium)', '5-10 hours (High)', '10+ hours (Very High)'],
      icon: <Info className="w-5 h-5" />
    },
    {
      id: 'goals',
      question: "What are your primary goals? (Select all that apply: Food Production / Education / Pollinator Habitat / Beauty / Medicine / Native Plants)",
      field: 'goals',
      type: 'multiselect',
      options: ['Food Production', 'Education', 'Pollinator Habitat', 'Aesthetic Beauty', 'Medicinal Plants', 'Native Plants Only', 'Wildlife Support'],
      icon: <Leaf className="w-5 h-5" />
    },
    {
      id: 'soilType',
      question: "If you know your soil type, please share (Sandy / Loamy / Clay / Not Sure)",
      field: 'soilType',
      type: 'select',
      options: ['Sandy', 'Loamy', 'Clay', 'Not Sure'],
      icon: <Info className="w-5 h-5" />
    },
    {
      id: 'specialConditions',
      question: "Are there any special conditions? (Deer pressure / Rabbit pressure / Erosion / Pooling water / Wind exposure / None)",
      field: 'specialConditions',
      type: 'multiselect',
      options: ['Deer Pressure', 'Rabbit Pressure', 'Erosion Issues', 'Pooling Water', 'High Wind', 'None'],
      icon: <Wind className="w-5 h-5" />
    }
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const addBotMessage = (message) => {
    setChatMessages(prev => [...prev, { type: 'bot', content: message }]);
  };

  const addUserMessage = (message) => {
    setChatMessages(prev => [...prev, { type: 'user', content: message }]);
  };

  const askNextQuestion = () => {
    if (currentQuestion < consultationQuestions.length) {
      const question = consultationQuestions[currentQuestion];
      addBotMessage(question.question);
    } else {
      addBotMessage("Great! Now, if you have a soil test report, please upload it. Otherwise, we can proceed with the information you've provided.");
      setCurrentStep('soilUpload');
    }
  };

  const handleUserResponse = (response) => {
    const question = consultationQuestions[currentQuestion];
    
    // Validate response based on question type
    if (question.type === 'text' && (!response || response.trim().length === 0)) {
      addBotMessage("Please provide an answer before continuing.");
      return;
    }
    
    if (question.type === 'multiselect') {
      const displayResponse = response.length > 0 ? response.join(', ') : 'None';
      addUserMessage(displayResponse);
      setConsultationData(prev => ({
        ...prev,
        [question.field]: response
      }));
    } else {
      addUserMessage(response);
      setConsultationData(prev => ({
        ...prev,
        [question.field]: response
      }));
    }

    // Clear input immediately and move to next question
    setUserInput('');
    setCurrentQuestion(prev => prev + 1);
    
    // Ask next question with a small delay for smoother UX
    setTimeout(() => {
      askNextQuestion();
    }, 300);
  };

  const handleSoilUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setLoading(true);
      // Simulate processing
      setTimeout(() => {
        setSoilData({
          pH: 7.05,
          calcium: 2320.20,
          magnesium: 104.00,
          potassium: 93.00,
          phosphorus: 128.00,
          lead: 70.51,
          organicMatter: 3.68,
          uploaded: true
        });
        setLoading(false);
        addBotMessage("Perfect! I've analyzed your soil report. Your soil pH is 7.05 (slightly alkaline), with high phosphorus and calcium, but low potassium. Let me find the best plants for your conditions...");
        setTimeout(() => generateRecommendations(), 1500);
      }, 2000);
    }
  };

  const generateRecommendations = () => {
    setLoading(true);
    
    // Determine hardiness zone from location (simplified - would use real API in production)
    const zone = 5; // New Hampshire default
    
    // Filter plants based on criteria
    let suitable = PLANT_DATABASE.filter(plant => {
      // Zone compatibility
      if (!plant.zones.includes(zone)) return false;
      
      // Sunlight requirements
      const sunMap = {
        'Full Sun': ['Full Sun', 'Full Sun to Partial Shade'],
        'Partial Sun': ['Full Sun to Partial Shade', 'Partial Shade'],
        'Partial Shade': ['Partial Shade', 'Full Sun to Partial Shade', 'Shade to Partial Shade'],
        'Full Shade': ['Shade', 'Shade to Partial Shade']
      };
      
      const userSun = consultationData.sunlight || 'Full Sun';
      if (!sunMap[userSun]?.some(s => plant.sunRequirement.includes(s))) return false;
      
      // pH compatibility (if soil data available)
      if (soilData) {
        if (soilData.pH < plant.soilPH.min || soilData.pH > plant.soilPH.max) {
          // Allow some flexibility
          if (Math.abs(soilData.pH - plant.soilPH.min) > 0.8 && 
              Math.abs(soilData.pH - plant.soilPH.max) > 0.8) {
            return false;
          }
        }
      }
      
      // Maintenance level
      const maintenanceMap = {
        '0-2 hours (Low Maintenance)': ['Low'],
        '2-5 hours (Medium)': ['Low', 'Medium'],
        '5-10 hours (High)': ['Low', 'Medium', 'Medium to High'],
        '10+ hours (Very High)': ['Low', 'Medium', 'Medium to High', 'High']
      };
      
      const userMaintenance = consultationData.maintenanceTime || '2-5 hours (Medium)';
      if (!maintenanceMap[userMaintenance]?.includes(plant.maintenance)) return false;
      
      // Goal matching
      const goals = consultationData.goals || [];
      if (goals.includes('Native Plants Only') && !plant.native) return false;
      
      return true;
    });

    // Prioritize based on goals
    suitable = suitable.sort((a, b) => {
      const goals = consultationData.goals || [];
      let scoreA = 0, scoreB = 0;
      
      if (goals.includes('Food Production')) {
        if (['Fruit Tree', 'Berry Shrub', 'Berry Groundcover', 'Nut Shrub'].includes(a.category)) scoreA += 3;
        if (['Fruit Tree', 'Berry Shrub', 'Berry Groundcover', 'Nut Shrub'].includes(b.category)) scoreB += 3;
      }
      
      if (goals.includes('Native Plants') && a.native) scoreA += 2;
      if (goals.includes('Native Plants') && b.native) scoreB += 2;
      
      if (goals.includes('Pollinator Habitat') && a.features.includes('Pollinator Friendly')) scoreA += 2;
      if (goals.includes('Pollinator Habitat') && b.features.includes('Pollinator Friendly')) scoreB += 2;
      
      if (goals.includes('Medicinal Plants') && a.features.includes('Medicinal')) scoreA += 2;
      if (goals.includes('Medicinal Plants') && b.features.includes('Medicinal')) scoreB += 2;
      
      return scoreB - scoreA;
    });

    // Select top plants (ensure diversity)
    const selected = [];
    const categories = {};
    
    for (const plant of suitable) {
      if (selected.length >= 15) break;
      
      // Ensure category diversity
      if (!categories[plant.category]) {
        categories[plant.category] = 0;
      }
      
      if (categories[plant.category] < 3) {
        selected.push(plant);
        categories[plant.category]++;
      }
    }

    setSelectedPlants(selected);
    setLoading(false);
    setCurrentStep('results');
  };

  const downloadCarePlan = () => {
    const plan = generateCarePlan();
    const blob = new Blob([plan], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'food-forest-care-plan.txt';
    a.click();
  };

  const generateCarePlan = () => {
    let plan = `FOOD FOREST CARE PLAN\n`;
    plan += `Generated: ${new Date().toLocaleDateString()}\n`;
    plan += `Location: ${consultationData.location || 'Not specified'}\n`;
    plan += `Area: ${consultationData.area || 'Not specified'}\n\n`;
    
    plan += `=== RECOMMENDED PLANTS ===\n\n`;
    
    selectedPlants.forEach((plant, i) => {
      plan += `${i + 1}. ${plant.name} (${plant.scientificName})\n`;
      plan += `   Category: ${plant.category}\n`;
      plan += `   Spacing: ${plant.spacing}\n`;
      plan += `   Height: ${plant.height}\n`;
      plan += `   Sun: ${plant.sunRequirement}\n`;
      plan += `   Water: ${plant.waterNeeds}\n`;
      plan += `   Maintenance: ${plant.maintenance}\n`;
      plan += `   Features: ${plant.features.join(', ')}\n\n`;
    });
    
    plan += `\n=== MONTHLY MAINTENANCE SCHEDULE ===\n\n`;
    plan += `SPRING (March-May):\n`;
    plan += `- Prune fruit trees and berry bushes\n`;
    plan += `- Apply compost around plants\n`;
    plan += `- Plant new additions\n`;
    plan += `- Monitor for pests\n\n`;
    
    plan += `SUMMER (June-August):\n`;
    plan += `- Water regularly (1-2" per week)\n`;
    plan += `- Harvest berries and herbs\n`;
    plan += `- Weed as needed\n`;
    plan += `- Apply mulch\n\n`;
    
    plan += `FALL (September-November):\n`;
    plan += `- Harvest fruits and nuts\n`;
    plan += `- Plant garlic and spring bulbs\n`;
    plan += `- Apply leaf mulch\n`;
    plan += `- Prepare for winter\n\n`;
    
    plan += `WINTER (December-February):\n`;
    plan += `- Plan next season\n`;
    plan += `- Order seeds and plants\n`;
    plan += `- Prune dormant trees\n`;
    plan += `- Monitor for damage\n\n`;
    
    if (soilData) {
      plan += `\n=== SOIL AMENDMENTS NEEDED ===\n\n`;
      plan += `Based on your soil test:\n`;
      plan += `- pH: ${soilData.pH} (slightly alkaline)\n`;
      plan += `- Potassium: LOW - Apply Sul-Po-Mag (0-0-22) at 1.5 lbs/100 sq ft\n`;
      plan += `- Phosphorus: HIGH - No additional phosphorus needed\n`;
      plan += `- Calcium: HIGH\n`;
      plan += `- Organic Matter: ${soilData.organicMatter}% - Add 2-3" compost annually\n\n`;
      
      plan += `For acid-loving plants (blueberries):\n`;
      plan += `- Apply sulfur to lower pH: 5.4 lbs per 100 sq ft\n`;
      plan += `- Mix into top 4-6 inches of soil\n\n`;
    }
    
    return plan;
  };

  const downloadShoppingList = () => {
    let list = `FOOD FOREST SHOPPING LIST\n`;
    list += `Generated: ${new Date().toLocaleDateString()}\n\n`;
    
    list += `=== PLANTS TO PURCHASE ===\n\n`;
    
    const byCategory = {};
    selectedPlants.forEach(plant => {
      if (!byCategory[plant.category]) byCategory[plant.category] = [];
      byCategory[plant.category].push(plant);
    });
    
    Object.keys(byCategory).forEach(category => {
      list += `${category}:\n`;
      byCategory[category].forEach(plant => {
        list += `  [ ] ${plant.name} - Quantity: ___\n`;
        list += `      (${plant.spacing} spacing, ${plant.pollination})\n`;
      });
      list += `\n`;
    });
    
    list += `\n=== SUPPLIES NEEDED ===\n\n`;
    list += `Soil Amendments:\n`;
    if (soilData && soilData.potassium < 100) {
      list += `  [ ] Sul-Po-Mag (0-0-22) fertilizer\n`;
    }
    list += `  [ ] Compost (2-3" depth for entire area)\n`;
    list += `  [ ] Mulch (wood chips or straw)\n`;
    if (selectedPlants.some(p => p.soilPH.max < 6)) {
      list += `  [ ] Elemental sulfur (for acid-loving plants)\n`;
    }
    list += `\n`;
    
    list += `Tools:\n`;
    list += `  [ ] Garden spade\n`;
    list += `  [ ] Pruning shears\n`;
    list += `  [ ] Rake\n`;
    list += `  [ ] Watering system or hose\n`;
    list += `  [ ] Wheelbarrow\n`;
    list += `  [ ] pH test kit\n\n`;
    
    list += `Protection:\n`;
    if (consultationData.specialConditions?.includes('Rabbit Pressure')) {
      list += `  [ ] Rabbit fencing (chicken wire, 2-3 ft height)\n`;
    }
    if (consultationData.specialConditions?.includes('Deer Pressure')) {
      list += `  [ ] Deer fencing (8 ft height)\n`;
    }
    list += `  [ ] Tree guards (for young trees)\n`;
    list += `  [ ] Row covers (for sensitive plants)\n\n`;
    
    list += `\n=== WHERE TO BUY ===\n\n`;
    list += `Local Nurseries (NH):\n`;
    list += `- Newton Nursery\n`;
    list += `- Found Well Farm (Pembroke, NH)\n`;
    list += `- Bagley Pond Perennials (Warner, NH)\n`;
    list += `- Kathmandu Gardens (Newport, NH)\n\n`;
    
    list += `Native Plants:\n`;
    list += `- Wild Seed Project (Maine)\n`;
    list += `  Website: wildseedproject.net/buy-native-plants/\n\n`;
    
    list += `Online Resources:\n`;
    list += `- Fedco Seeds (fedcoseeds.com)\n`;
    list += `- Stark Bro's (starkbros.com)\n`;
    list += `- Jung Seed (jungseed.com)\n\n`;
    
    const blob = new Blob([list], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'food-forest-shopping-list.txt';
    a.click();
  };

  const downloadNextSteps = () => {
    let steps = `FOOD FOREST IMPLEMENTATION CHECKLIST\n`;
    steps += `Generated: ${new Date().toLocaleDateString()}\n\n`;
    
    steps += `=== PHASE 1: PREPARATION (Weeks 1-2) ===\n\n`;
    steps += `[ ] Review your plant list and care plan\n`;
    steps += `[ ] Mark out your planting area with stakes and string\n`;
    steps += `[ ] Take "before" photos of the site\n`;
    steps += `[ ] Order plants from nurseries\n`;
    steps += `[ ] Gather all supplies and materials\n`;
    steps += `[ ] Call 811 to mark underground utilities\n`;
    steps += `[ ] Test your soil pH if not already done\n\n`;
    
    steps += `=== PHASE 2: SITE PREPARATION (Weeks 3-4) ===\n\n`;
    steps += `[ ] Remove existing grass/weeds:\n`;
    steps += `    Option A: Sheet mulching (lasagna method)\n`;
    steps += `    Option B: Sod removal\n`;
    steps += `    Option C: Solarization\n`;
    steps += `[ ] Apply soil amendments based on test results\n`;
    steps += `[ ] Add compost (2-3" layer)\n`;
    steps += `[ ] Mark planting locations based on spacing requirements\n`;
    steps += `[ ] Install any fencing or barriers needed\n`;
    steps += `[ ] Set up irrigation system or water access\n\n`;
    
    steps += `=== PHASE 3: PLANTING (Weeks 5-6) ===\n\n`;
    steps += `[ ] Plant largest trees first (proper depth, backfill)\n`;
    steps += `[ ] Plant shrubs and berry bushes\n`;
    steps += `[ ] Plant perennial herbs and flowers\n`;
    steps += `[ ] Add groundcovers and nitrogen fixers\n`;
    steps += `[ ] Water all plants thoroughly after planting\n`;
    steps += `[ ] Apply mulch around plants (3-4" depth, keep away from trunks)\n`;
    steps += `[ ] Install plant labels\n`;
    steps += `[ ] Install tree guards if needed\n\n`;
    
    steps += `=== PHASE 4: ESTABLISHMENT (First Year) ===\n\n`;
    steps += `Month 1-2:\n`;
    steps += `[ ] Water deeply 1-2 times per week\n`;
    steps += `[ ] Monitor for pests and diseases\n`;
    steps += `[ ] Pull weeds weekly\n`;
    steps += `[ ] Check mulch depth, add more if needed\n\n`;
    
    steps += `Month 3-4:\n`;
    steps += `[ ] Continue watering schedule\n`;
    steps += `[ ] Fertilize if needed (follow care plan)\n`;
    steps += `[ ] Prune any damaged branches\n`;
    steps += `[ ] Add more mulch as it decomposes\n\n`;
    
    steps += `Month 5-6:\n`;
    steps += `[ ] Reduce watering frequency as plants establish\n`;
    steps += `[ ] Harvest any early producers\n`;
    steps += `[ ] Take progress photos\n`;
    steps += `[ ] Plan for fall planting if desired\n\n`;
    
    steps += `=== LONG-TERM MAINTENANCE ===\n\n`;
    steps += `Annual Tasks:\n`;
    steps += `[ ] Spring pruning of fruit trees and berries\n`;
    steps += `[ ] Annual compost application\n`;
    steps += `[ ] Mulch replenishment\n`;
    steps += `[ ] Soil testing every 2-3 years\n`;
    steps += `[ ] Plant replacement as needed\n\n`;
    
    steps += `Seasonal Tasks:\n`;
    steps += `[ ] Spring: Prune, fertilize, plant\n`;
    steps += `[ ] Summer: Water, harvest, weed\n`;
    steps += `[ ] Fall: Harvest, mulch, prepare for winter\n`;
    steps += `[ ] Winter: Plan, order, prune dormant trees\n\n`;
    
    steps += `=== RESOURCES ===\n\n`;
    steps += `Educational:\n`;
    steps += `- UNH Cooperative Extension: extension.unh.edu\n`;
    steps += `- USDA Plant Database: plants.usda.gov\n`;
    steps += `- Local Master Gardeners\n\n`;
    
    steps += `Support:\n`;
    steps += `- Join local gardening groups\n`;
    steps += `- Attend workshops and classes\n`;
    steps += `- Connect with permaculture practitioners\n`;
    steps += `- Document your journey and share!\n\n`;
    
    steps += `=== NOTES ===\n\n`;
    steps += `Start Date: _____________\n`;
    steps += `Budget: $_____________\n`;
    steps += `Helpers: _____________\n\n`;
    steps += `Additional Notes:\n`;
    steps += `_________________________________\n`;
    steps += `_________________________________\n`;
    steps += `_________________________________\n`;
    
    const blob = new Blob([steps], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'food-forest-next-steps.txt';
    a.click();
  };

  // Render functions for different steps
  const renderWelcome = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        <div className="text-center">
          <Leaf className="w-20 h-20 mx-auto text-green-600 mb-6" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Food Forest Planner</h1>
          <p className="text-lg text-gray-600 mb-8">
            Design your perfect edible ecosystem with personalized plant recommendations based on your site conditions and goals.
          </p>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-lg p-4">
              <Camera className="w-8 h-8 mx-auto text-green-600 mb-2" />
              <p className="text-sm font-semibold text-gray-700">Site Assessment</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <Upload className="w-8 h-8 mx-auto text-green-600 mb-2" />
              <p className="text-sm font-semibold text-gray-700">Soil Analysis</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <Leaf className="w-8 h-8 mx-auto text-green-600 mb-2" />
              <p className="text-sm font-semibold text-gray-700">Plant Matching</p>
            </div>
          </div>
          
          <button
            onClick={() => setCurrentStep('consultation')}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition duration-300 flex items-center justify-center mx-auto"
          >
            Get Started
            <ChevronRight className="w-6 h-6 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderConsultation = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-green-600 p-6">
            <h2 className="text-2xl font-bold text-white">Site Consultation</h2>
            <p className="text-green-100">Please answer all questions about your site</p>
          </div>
          
          <div className="p-6">
            <form onSubmit={(e) => {
              e.preventDefault();
              // Validate all required fields are filled
              const allFilled = consultationQuestions.every(q => {
                if (q.type === 'multiselect') {
                  return consultationData[q.field] && consultationData[q.field].length > 0;
                }
                return consultationData[q.field] && consultationData[q.field].trim().length > 0;
              });
              
              if (!allFilled) {
                alert('Please answer all questions before continuing.');
                return;
              }
              
              setCurrentStep('soilUpload');
            }}>
              <div className="space-y-6">
                {consultationQuestions.map((question, index) => (
                  <div key={question.id} className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                    <div className="flex items-start mb-3">
                      <div className="bg-green-100 rounded-full p-2 mr-3">
                        {question.icon}
                      </div>
                      <div className="flex-1">
                        <label className="block text-lg font-semibold text-gray-800 mb-2">
                          {index + 1}. {question.question}
                        </label>
                        
                        {question.type === 'text' && (
                          <input
                            type="text"
                            value={consultationData[question.field] || ''}
                            onChange={(e) => setConsultationData(prev => ({
                              ...prev,
                              [question.field]: e.target.value
                            }))}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Type your answer..."
                            required
                          />
                        )}
                        
                        {question.type === 'select' && (
                          <select
                            value={consultationData[question.field] || ''}
                            onChange={(e) => setConsultationData(prev => ({
                              ...prev,
                              [question.field]: e.target.value
                            }))}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                          >
                            <option value="">-- Select an option --</option>
                            {question.options.map(option => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        )}
                        
                        {question.type === 'multiselect' && (
                          <div className="space-y-2">
                            {question.options.map(option => (
                              <label key={option} className="flex items-center p-3 border border-gray-200 hover:border-green-400 rounded-lg cursor-pointer transition bg-white">
                                <input
                                  type="checkbox"
                                  checked={(consultationData[question.field] || []).includes(option)}
                                  onChange={(e) => {
                                    const current = consultationData[question.field] || [];
                                    if (e.target.checked) {
                                      setConsultationData(prev => ({
                                        ...prev,
                                        [question.field]: [...current, option]
                                      }));
                                    } else {
                                      setConsultationData(prev => ({
                                        ...prev,
                                        [question.field]: current.filter(i => i !== option)
                                      }));
                                    }
                                  }}
                                  className="mr-3 w-5 h-5"
                                />
                                <span className="font-medium text-gray-700">{option}</span>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition duration-300 flex items-center justify-center"
                >
                  Continue to Soil Upload
                  <ChevronRight className="w-6 h-6 ml-2" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSoilUpload = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Soil Test Report (Optional)</h2>
        <p className="text-gray-600 mb-6">
          Upload your soil test report for more accurate recommendations. Don't have one? No problem - we can work with the information you've provided!
        </p>
        
        <div className="border-4 border-dashed border-green-300 rounded-lg p-12 text-center mb-6 hover:border-green-500 transition cursor-pointer">
          <Upload className="w-16 h-16 mx-auto text-green-600 mb-4" />
          <label className="cursor-pointer">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleSoilUpload}
              className="hidden"
            />
            <span className="text-lg font-semibold text-green-600 hover:text-green-700">
              Click to upload or drag and drop
            </span>
          </label>
          <p className="text-sm text-gray-500 mt-2">PDF, JPG, or PNG</p>
        </div>
        
        {loading && (
          <div className="text-center py-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Analyzing soil data...</p>
          </div>
        )}
        
        <button
          onClick={generateRecommendations}
          className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-8 rounded-lg transition"
        >
          Skip & Continue Without Soil Report
        </button>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-6">
          <div className="bg-green-600 p-8 text-white">
            <h1 className="text-4xl font-bold mb-2">Your Personalized Food Forest Plan</h1>
            <p className="text-green-100 text-lg">
              Based on your site conditions and goals, here are our top recommendations
            </p>
          </div>
          
          <div className="p-6">
            {soilData && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                <div className="flex items-start">
                  <AlertCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-yellow-800 mb-2">Soil Amendments Needed</h3>
                    <p className="text-yellow-700 text-sm">
                      Your soil pH is {soilData.pH} (slightly alkaline). Potassium levels are low. 
                      See your care plan for specific amendments.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex gap-4 mb-6 flex-wrap">
              <button
                onClick={downloadCarePlan}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Care Plan
              </button>
              <button
                onClick={downloadShoppingList}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Shopping List
              </button>
              <button
                onClick={downloadNextSteps}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Next Steps
              </button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedPlants.map((plant) => (
            <div key={plant.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
              <img src={plant.image} alt={plant.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{plant.name}</h3>
                  {plant.native && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
                      Native
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 italic mb-3">{plant.scientificName}</p>
                <p className="text-sm font-semibold text-green-600 mb-3">{plant.category}</p>
                
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center text-gray-700">
                    <Sun className="w-4 h-4 mr-2 text-yellow-500" />
                    <span>{plant.sunRequirement}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Droplets className="w-4 h-4 mr-2 text-blue-500" />
                    <span>{plant.waterNeeds} Water</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <ThermometerSun className="w-4 h-4 mr-2 text-red-500" />
                    <span>Zones {plant.zones[0]}-{plant.zones[plant.zones.length - 1]}</span>
                  </div>
                </div>
                
                <div className="border-t pt-3 mb-3">
                  <p className="text-xs text-gray-600 mb-1"><strong>Spacing:</strong> {plant.spacing}</p>
                  <p className="text-xs text-gray-600 mb-1"><strong>Height:</strong> {plant.height}</p>
                  <p className="text-xs text-gray-600 mb-1"><strong>Harvest:</strong> {plant.harvestSeason}</p>
                  <p className="text-xs text-gray-600"><strong>Yield Time:</strong> {plant.yieldTime}</p>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {plant.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
                
                <details className="text-sm">
                  <summary className="cursor-pointer font-semibold text-green-600 hover:text-green-700">
                    Care Instructions
                  </summary>
                  <div className="mt-3 space-y-2 text-gray-700">
                    <p><strong>Soil pH:</strong> {plant.soilPH.min} - {plant.soilPH.max}</p>
                    <p><strong>Pollination:</strong> {plant.pollination}</p>
                    <p><strong>Companions:</strong> {plant.companionPlants.join(', ')}</p>
                    <p><strong>Maintenance:</strong> {plant.maintenance}</p>
                  </div>
                </details>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-white rounded-2xl shadow-2xl p-8 mt-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Start Guide</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-green-600">1</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Prepare Your Site</h3>
              <p className="text-gray-600 text-sm">
                Remove existing vegetation, amend soil based on test results, and mark planting locations.
              </p>
            </div>
            <div>
              <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Source Your Plants</h3>
              <p className="text-gray-600 text-sm">
                Use the shopping list to order from local nurseries. Best planting times: Spring or Fall.
              </p>
            </div>
            <div>
              <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Plant & Maintain</h3>
              <p className="text-gray-600 text-sm">
                Follow spacing guidelines, water regularly first year, and follow the seasonal care plan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Main render
  return (
    <div>
      {currentStep === 'welcome' && renderWelcome()}
      {currentStep === 'consultation' && renderConsultation()}
      {currentStep === 'soilUpload' && renderSoilUpload()}
      {currentStep === 'results' && renderResults()}
    </div>
  );
};

export default FoodForestSelector;
