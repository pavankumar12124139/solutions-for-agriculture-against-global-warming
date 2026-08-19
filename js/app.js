/**
 * ==========================================================================
 * TERRAVITA // CLIMATE-SMART AGRICULTURE SOLUTIONS - CORE APPLICATION JAVASCRIPT
 * Full Interactivity: Simulators, Calculators, Audio Engine, Dynamic Blueprints
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initSoundscapeEngine();
  initClimateSimulator();
  initComparisonSlider();
  initRoiCalculator();
  initCaseStudies();
  initSmartAdvisory();
  initPillarModals();
  initPledgeTracker();
  initSmoothScroll();
});

/* ==========================================================================
   1. THEME SWITCHER (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const htmlElem = document.documentElement;

  // Retrieve stored theme or default to dark
  const storedTheme = localStorage.getItem('terravita_theme') || 'dark';
  htmlElem.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElem.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlElem.setAttribute('data-theme', newTheme);
      localStorage.setItem('terravita_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.className = 'fa-solid fa-moon';
      toggleBtn.title = 'Switch to Dark Mode';
    } else {
      themeIcon.className = 'fa-solid fa-sun';
      toggleBtn.title = 'Switch to Light Mode';
    }
  }
}

/* ==========================================================================
   2. SYNTHESIZED WEB AUDIO AMBIENT SOUNDSCAPE ENGINE
   Procedurally generates soft meadow breeze and gentle rain mist
   ========================================================================== */
function initSoundscapeEngine() {
  const soundBtn = document.getElementById('soundscape-btn');
  const soundIcon = document.getElementById('sound-icon');
  let audioCtx = null;
  let isPlaying = false;
  let masterGain = null;

  if (!soundBtn) return;

  soundBtn.addEventListener('click', () => {
    if (!isPlaying) {
      startAmbientAudio();
    } else {
      stopAmbientAudio();
    }
  });

  function startAmbientAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();

      // Master Gain for smooth fade
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.01, audioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 2);
      masterGain.connect(audioCtx.destination);

      // Pink Noise Generator (Wind/Breeze rustling)
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11;
        b6 = white * 0.115926;
      }

      const whiteNoise = audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Lowpass Filter for soft natural breeze
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, audioCtx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(masterGain);
      whiteNoise.start();

      isPlaying = true;
      soundIcon.className = 'fa-solid fa-volume-high';
      soundBtn.style.color = 'var(--emerald-light)';
      soundBtn.title = 'Mute Ambient Nature Sound';
    } catch (e) {
      console.warn('Web Audio playback error:', e);
    }
  }

  function stopAmbientAudio() {
    if (audioCtx && masterGain) {
      masterGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      setTimeout(() => {
        if (audioCtx) audioCtx.close();
        isPlaying = false;
        soundIcon.className = 'fa-solid fa-volume-xmark';
        soundBtn.style.color = '';
        soundBtn.title = 'Play Ambient Nature Sound';
      }, 500);
    }
  }
}

/* ==========================================================================
   3. CLIMATE STRESS & ADAPTATION SIMULATOR ENGINE
   ========================================================================== */
function initClimateSimulator() {
  const tempSlider = document.getElementById('temp-slider');
  const tempDisplay = document.getElementById('temp-display');
  const stressorButtons = document.querySelectorAll('#stressor-pills .pill-btn');
  const cropButtons = document.querySelectorAll('#crop-pills .pill-btn');
  const resetBtn = document.getElementById('reset-sim-btn');

  // Outputs
  const scenarioTitle = document.getElementById('sim-scenario-title');
  const tradYieldVal = document.getElementById('trad-yield-val');
  const tradYieldBar = document.getElementById('trad-yield-bar');
  const tradWaterVal = document.getElementById('trad-water-val');
  const tradWaterBar = document.getElementById('trad-water-bar');
  const tradSoilVal = document.getElementById('trad-soil-val');
  const tradSoilBar = document.getElementById('trad-soil-bar');

  const solYieldVal = document.getElementById('sol-yield-val');
  const solYieldBar = document.getElementById('sol-yield-bar');
  const solWaterVal = document.getElementById('sol-water-val');
  const solWaterBar = document.getElementById('sol-water-bar');
  const solSoilVal = document.getElementById('sol-soil-val');
  const solSoilBar = document.getElementById('sol-soil-bar');
  const techTagsContainer = document.getElementById('sim-tech-tags');
  const statusBadge = document.getElementById('sim-status-badge');

  let currentTemp = 2.0;
  let currentStressor = 'drought';
  let currentCrop = 'wheat';

  const cropNames = {
    wheat: 'Wheat & Cereals',
    maize: 'Maize / Corn',
    rice: 'Paddy Rice',
    legumes: 'Legumes / Soy'
  };

  const stressorNames = {
    drought: 'Severe Drought',
    heat: 'Extreme Heatwave',
    soil: 'Soil Degradation',
    flood: 'Flash Flooding'
  };

  function updateSimulation() {
    tempDisplay.textContent = `+${parseFloat(currentTemp).toFixed(1)}°C Warming`;
    scenarioTitle.textContent = `Scenario: +${parseFloat(currentTemp).toFixed(1)}°C ${stressorNames[currentStressor]} Impact on ${cropNames[currentCrop]}`;

    // Compute Traditional Degradation Metrics
    let baseDropPerDeg = currentStressor === 'drought' ? 22 : currentStressor === 'heat' ? 26 : currentStressor === 'soil' ? 18 : 20;
    if (currentCrop === 'maize') baseDropPerDeg += 4;
    if (currentCrop === 'rice' && currentStressor === 'drought') baseDropPerDeg += 8;

    const tradYield = Math.max(18, Math.round(100 - (currentTemp * baseDropPerDeg)));
    const tradWaterStress = Math.min(98, Math.round(40 + (currentTemp * 20)));
    const tradCarbonLoss = (currentTemp * 0.9).toFixed(1);

    // Compute Climate-Smart Stack Metrics
    let solRetentionBonus = 0.85;
    if (currentCrop === 'legumes') solRetentionBonus = 0.92;
    const solYield = Math.min(98, Math.max(72, Math.round(100 - (currentTemp * 5.2 * (1 - solRetentionBonus)))));
    const solWaterEfficiency = Math.round(35 + (currentTemp * 11));
    const solCarbonSeq = (2.2 + (currentTemp * 0.6)).toFixed(1);

    // Update Traditional UI
    if (tradYieldVal) tradYieldVal.textContent = `${tradYield}%`;
    if (tradYieldBar) tradYieldBar.style.width = `${tradYield}%`;
    if (tradWaterVal) tradWaterVal.textContent = `${tradWaterStress}%`;
    if (tradWaterBar) tradWaterBar.style.width = `${tradWaterStress}%`;
    if (tradSoilVal) tradSoilVal.textContent = `-${tradCarbonLoss} t/ha/yr`;
    if (tradSoilBar) tradSoilBar.style.width = `${Math.min(100, Math.round(currentTemp * 30))}%`;

    // Update Solution UI
    if (solYieldVal) solYieldVal.textContent = `${solYield}%`;
    if (solYieldBar) solYieldBar.style.width = `${solYield}%`;
    if (solWaterVal) solWaterVal.textContent = `+${solWaterEfficiency}%`;
    if (solWaterBar) solWaterBar.style.width = `${Math.min(100, solWaterEfficiency * 1.3)}%`;
    if (solSoilVal) solSoilVal.textContent = `+${solCarbonSeq} t/ha/yr`;
    if (solSoilBar) solSoilBar.style.width = `${Math.min(100, Math.round(solCarbonSeq * 22))}%`;

    // Dynamic Tech Recommendations per scenario
    updateTechTags(currentStressor, currentCrop, currentTemp);

    // Badge status
    if (solYield >= 90) {
      statusBadge.textContent = 'High Adaptation Potential';
      statusBadge.className = 'badge-tag';
    } else {
      statusBadge.textContent = 'Moderate Adaptation Needed';
      statusBadge.className = 'badge-tag amber';
    }
  }

  function updateTechTags(stressor, crop, temp) {
    if (!techTagsContainer) return;
    let tags = [];

    if (stressor === 'drought') {
      tags = [
        '<span class="tech-tag"><i class="fa-solid fa-microchip"></i> IoT Subsurface Micro-Drip</span>',
        '<span class="tech-tag"><i class="fa-solid fa-cubes"></i> 10% Biochar Soil Amending</span>',
        '<span class="tech-tag"><i class="fa-solid fa-dna"></i> Drought-Tolerant Cultivars</span>',
        '<span class="tech-tag"><i class="fa-solid fa-tree"></i> Agroforestry Shelterbelts</span>'
      ];
    } else if (stressor === 'heat') {
      tags = [
        '<span class="tech-tag"><i class="fa-solid fa-solar-panel"></i> Agrivoltaic Crop Canopy</span>',
        '<span class="tech-tag"><i class="fa-solid fa-tree"></i> Multi-Strata Shade Trees</span>',
        '<span class="tech-tag"><i class="fa-solid fa-water"></i> Evaporative Micro-Misting</span>',
        '<span class="tech-tag"><i class="fa-solid fa-shield-virus"></i> Thermal Microbial Inoculants</span>'
      ];
    } else if (stressor === 'soil') {
      tags = [
        '<span class="tech-tag"><i class="fa-solid fa-leaf"></i> Poly-Culture Cover Cropping</span>',
        '<span class="tech-tag"><i class="fa-solid fa-ban"></i> 100% Zero-Tillage Protocol</span>',
        '<span class="tech-tag"><i class="fa-solid fa-bacterium"></i> Mycorrhizal Fungal Inoculation</span>',
        '<span class="tech-tag"><i class="fa-solid fa-recycle"></i> Biomass Pyrolysis Humus</span>'
      ];
    } else { // flood
      tags = [
        '<span class="tech-tag"><i class="fa-solid fa-water"></i> Contour Swales & Keyline Design</span>',
        '<span class="tech-tag"><i class="fa-solid fa-seedling"></i> Deep-Rooted Perennial Buffers</span>',
        '<span class="tech-tag"><i class="fa-solid fa-bore-hole"></i> Subsurface Drainage Tiles</span>',
        '<span class="tech-tag"><i class="fa-solid fa-dna"></i> Flood-Tolerant Submergence Varieties</span>'
      ];
    }

    techTagsContainer.innerHTML = tags.join('');
  }

  // Event Listeners
  if (tempSlider) {
    tempSlider.addEventListener('input', (e) => {
      currentTemp = parseFloat(e.target.value);
      updateSimulation();
    });
  }

  stressorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      stressorButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentStressor = btn.dataset.stressor;
      updateSimulation();
    });
  });

  cropButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      cropButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCrop = btn.dataset.crop;
      updateSimulation();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      currentTemp = 2.0;
      currentStressor = 'drought';
      currentCrop = 'wheat';
      if (tempSlider) tempSlider.value = 2.0;
      stressorButtons.forEach(b => b.classList.toggle('active', b.dataset.stressor === 'drought'));
      cropButtons.forEach(b => b.classList.toggle('active', b.dataset.crop === 'wheat'));
      updateSimulation();
    });
  }

  // Initial call
  updateSimulation();
}

/* ==========================================================================
   4. BEFORE & AFTER INTERACTIVE SLIDER
   ========================================================================== */
function initComparisonSlider() {
  const container = document.getElementById('comparison-slider-container');
  const afterImg = document.getElementById('comparison-after-img');
  const handle = document.getElementById('slider-handle');

  if (!container || !afterImg || !handle) return;

  let isDragging = false;

  function setSliderPosition(xPos) {
    const rect = container.getBoundingClientRect();
    let position = xPos - rect.left;
    if (position < 0) position = 0;
    if (position > rect.width) position = rect.width;

    const percentage = (position / rect.width) * 100;
    afterImg.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  }

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    setSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.clientX);
  });

  // Touch Support
  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    if (e.touches.length > 0) {
      setSliderPosition(e.touches[0].clientX);
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length === 0) return;
    setSliderPosition(e.touches[0].clientX);
  }, { passive: true });
}

/* ==========================================================================
   5. CARBON & RESILIENCE ROI CALCULATOR
   ========================================================================== */
function initRoiCalculator() {
  const areaSlider = document.getElementById('calc-area');
  const areaLabel = document.getElementById('calc-area-label');
  const practiceSelect = document.getElementById('calc-practice');
  const solutionSelect = document.getElementById('calc-solution-pack');
  const carbonPriceSelect = document.getElementById('calc-carbon-price');

  const resCarbon = document.getElementById('calc-res-carbon');
  const resWater = document.getElementById('calc-res-water');
  const resN2O = document.getElementById('calc-res-n2o');
  const resRevenue = document.getElementById('calc-res-revenue');
  const scoreText = document.getElementById('resilience-score-text');
  const scoreBar = document.getElementById('resilience-score-bar');

  if (!areaSlider) return;

  function calculateROI() {
    const area = parseFloat(areaSlider.value);
    areaLabel.textContent = `${area} Hectares`;

    const practice = practiceSelect.value;
    const solution = solutionSelect.value;
    const carbonPrice = parseFloat(carbonPriceSelect.value);

    // Multipliers
    let carbonRatePerHa = 3.8; // t CO2e / ha / yr
    let waterSavedPerHa = 0.49; // Million Liters / ha / yr
    let n2oReduction = 58; // %
    let profitBoostPerHa = 568; // $/ha/yr (yield resilience + input cost savings + carbon credit)
    let resilienceScore = 94;

    if (solution === 'soil_drip') {
      carbonRatePerHa = 2.8;
      waterSavedPerHa = 0.58;
      n2oReduction = 50;
      profitBoostPerHa = 480;
      resilienceScore = 88;
    } else if (solution === 'agroforest') {
      carbonRatePerHa = 4.6;
      waterSavedPerHa = 0.32;
      n2oReduction = 65;
      profitBoostPerHa = 620;
      resilienceScore = 96;
    }

    if (practice === 'conventional') {
      profitBoostPerHa *= 1.15; // bigger savings when moving away from heavy synthetics
    } else if (practice === 'degraded') {
      carbonRatePerHa *= 1.25; // higher initial carbon capture capacity in depleted soils
    }

    const totalCarbon = Math.round(area * carbonRatePerHa);
    const totalWater = (area * waterSavedPerHa).toFixed(1);
    const carbonEarnings = totalCarbon * carbonPrice;
    const totalProfit = Math.round((area * profitBoostPerHa) + (carbonEarnings * 0.4));

    // Update UI
    resCarbon.textContent = `${totalCarbon.toLocaleString()} t`;
    resWater.textContent = `${totalWater}M L`;
    resN2O.textContent = `-${n2oReduction}%`;
    resRevenue.textContent = `$${totalProfit.toLocaleString()}`;

    scoreText.textContent = `${resilienceScore} / 100 (${resilienceScore > 90 ? 'Exceptional' : 'Strong'})`;
    scoreBar.style.width = `${resilienceScore}%`;
  }

  areaSlider.addEventListener('input', calculateROI);
  practiceSelect.addEventListener('change', calculateROI);
  solutionSelect.addEventListener('change', calculateROI);
  carbonPriceSelect.addEventListener('change', calculateROI);

  // Initial computation
  calculateROI();
}

/* ==========================================================================
   6. GLOBAL CASE STUDIES & REGIONAL SOLUTIONS
   ========================================================================== */
function initCaseStudies() {
  const tabs = document.querySelectorAll('#region-tab-list .region-tab');
  const caseTag = document.getElementById('case-tag');
  const caseTitle = document.getElementById('case-title');
  const caseBody = document.getElementById('case-body');
  const caseImpacts = document.getElementById('case-impacts');
  const caseImg = document.getElementById('case-img');

  const caseData = {
    africa: {
      tag: 'Sahel Great Green Wall & Zaï Restoration',
      title: 'Agroforestry & Water-Harvesting Zaï Pits',
      body: 'In Burkina Faso and Niger, smallholder farming cooperatives deployed traditional Zaï micro-catchment pits combined with biochar compost and drought-hardy Faidherbia albida agroforestry, revitalizing over 300,000 hectares of desertified arid soils.',
      image: 'assets/images/agroforestry.jpg',
      impacts: [
        '<strong>+45% Grain Yield:</strong> Sorghum and millet harvests doubled during peak drought years.',
        '<strong>Water Table Recharge:</strong> Village groundwater levels rose by 5.2 meters on average.',
        '<strong>Microclimate Moderation:</strong> Under-canopy ambient temperature dropped by 3.4°C.'
      ]
    },
    southasia: {
      tag: 'Indo-Gangetic Climate Smart Villages',
      title: 'Laser Land Leveling & Direct Seeded Rice (DSR)',
      body: 'Across Punjab and Haryana (India), over 120,000 farmers switched from flood-inundated paddy fields to precision laser land leveling and Direct Seeded Rice (DSR), drastically mitigating agricultural methane emissions and stopping critical groundwater depletion.',
      image: 'assets/images/irrigation.jpg',
      impacts: [
        '<strong>-40% Methane Emissions:</strong> Aerated soil cycles stopped anaerobic methanogenesis.',
        '<strong>35% Water Savings:</strong> Reduced irrigation pumping by 1.4 million liters per hectare.',
        '<strong>Energy Conservation:</strong> Saved 220 kWh of diesel pump energy per acre each season.'
      ]
    },
    mediterranean: {
      tag: 'Southern Europe Drought Defense',
      title: 'Agrivoltaic Shade Olives & Subsurface AI Drip',
      body: 'In Andalusia (Spain) and Southern Italy, commercial olive orchards and vineyards integrated bifacial elevated solar arrays and IoT subsurface drip irrigation to combat recurring 44°C summer heatwaves and historic water rationing.',
      image: 'assets/images/hero.jpg',
      impacts: [
        '<strong>+35% Transpiration Reduction:</strong> Partial solar shading prevented leaf thermal shock.',
        '<strong>Decentralized Power:</strong> Solar arrays powered farm desalinization and cold storage.',
        '<strong>High Grade Harvest:</strong> Preserved polyphenol olive oil quality during extreme heat.'
      ]
    },
    americas: {
      tag: 'US Midwest Soil Carbon Corridor',
      title: 'Multi-Species Cover Crops & Biochar Sequestration',
      body: 'In Iowa and Illinois, regenerative corn-soy growers eliminated autumn fallow by planting 7-species diverse winter cover crop cocktails combined with pyrolyzed corn-stover biochar, rebuilding topsoil organic matter.',
      image: 'assets/images/soil.jpg',
      impacts: [
        '<strong>4.8 t/ha CO₂e Sequestered:</strong> Verified by high-density isotopic soil core testing.',
        '<strong>-72% Nitrate Runoff:</strong> Prevented nutrient leaching into the Mississippi River basin.',
        '<strong>$55/acre Carbon Dividend:</strong> Farmers generated verified carbon market revenues.'
      ]
    },
    latam: {
      tag: 'Central & South American Andean-Amazon Corridor',
      title: 'Shade-Grown Agroforestry Cacao & Ancestral Water Zanjas',
      body: 'In Peru and Colombia, smallholder cacao and coffee producers replaced deforested monocultures with native hardwood shade canopies and ancestral infiltration trenches (Zanjas), halting steep-slope erosion and securing resilient organic yields.',
      image: 'assets/images/agroforestry.jpg',
      impacts: [
        '<strong>90% Erosion Reduction:</strong> Multi-tiered root systems locked unstable montane soils.',
        '<strong>Biodiversity Corridor:</strong> 140+ native bird and pollinator species repopulated.',
        '<strong>Price Premium:</strong> Shade-grown, bird-friendly single-origin cacao exports tripled income.'
      ]
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const region = tab.dataset.region;
      const data = caseData[region];
      if (!data) return;

      caseTag.textContent = data.tag;
      caseTitle.textContent = data.title;
      caseBody.textContent = data.body;
      caseImg.src = data.image;

      caseImpacts.innerHTML = data.impacts.map(imp => `
        <div class="impact-point"><i class="fa-solid fa-check-circle"></i> <span>${imp}</span></div>
      `).join('');
    });
  });
}

/* ==========================================================================
   7. AI SMART CLIMATE-AGRI ADVISORY ENGINE
   ========================================================================== */
function initSmartAdvisory() {
  const generateBtn = document.getElementById('generate-advisory-btn');
  const resultBox = document.getElementById('advisory-result-box');
  const resultTitle = document.getElementById('advisory-result-title');
  const resultSubtitle = document.getElementById('advisory-result-subtitle');
  const phaseGrid = document.getElementById('advisory-phase-grid');

  if (!generateBtn || !resultBox) return;

  generateBtn.addEventListener('click', () => {
    const zone = document.getElementById('adv-zone').value;
    const threat = document.getElementById('adv-threat').value;
    const crop = document.getElementById('adv-crop').value;

    const matrix = generateAdvisoryPlan(zone, threat, crop);

    resultTitle.textContent = matrix.title;
    resultSubtitle.textContent = `Optimized for ${matrix.zoneName} | Primary Defense: ${matrix.threatName}`;

    phaseGrid.innerHTML = `
      <div class="action-phase-card">
        <span class="phase-tag">Phase 1: 0 - 6 Months</span>
        <h5 class="phase-title">${matrix.phase1.title}</h5>
        <p class="phase-desc">${matrix.phase1.desc}</p>
      </div>

      <div class="action-phase-card">
        <span class="phase-tag" style="color: var(--emerald-light);">Phase 2: 6 - 18 Months</span>
        <h5 class="phase-title">${matrix.phase2.title}</h5>
        <p class="phase-desc">${matrix.phase2.desc}</p>
      </div>

      <div class="action-phase-card">
        <span class="phase-tag" style="color: var(--cyan-accent);">Phase 3: 2 - 5 Years</span>
        <h5 class="phase-title">${matrix.phase3.title}</h5>
        <p class="phase-desc">${matrix.phase3.desc}</p>
      </div>
    `;

    resultBox.classList.add('active');
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  function generateAdvisoryPlan(zone, threat, crop) {
    const zoneLabels = {
      semiarid: 'Semi-Arid Drylands',
      tropical: 'Humid Tropical Zone',
      temperate: 'Temperate Continental',
      mediterranean: 'Mediterranean Eco-Zone'
    };

    const threatLabels = {
      drought: 'Severe Water Scarcity & Aquifer Depletion',
      heat: 'Extreme Thermal & Transpiration Shock',
      salinity: 'Soil Salinization & Hardpan Degradation',
      floods: 'Torrential Precipitation & Flash Floods'
    };

    // Default base structure
    let plan = {
      title: 'Climate-Smart Transition Blueprint',
      zoneName: zoneLabels[zone] || zone,
      threatName: threatLabels[threat] || threat,
      phase1: {
        title: 'Emergency Soil & Moisture Buffering',
        desc: 'Deploy 5 t/ha biochar mulch infused with compost extract to instantly boost water retention and soil cation exchange capacity.'
      },
      phase2: {
        title: 'Precision Infrastructure & Micro-Drip',
        desc: 'Install solar-assisted subsurface drip irrigation with IoT soil moisture probes at 20cm and 50cm root zones.'
      },
      phase3: {
        title: 'Full Agroforestry & Carbon Certification',
        desc: 'Plant nitrogen-fixing shelterbelts along farm perimeter, integrate perennial poly-cultures, and register for carbon credits.'
      }
    };

    if (threat === 'drought') {
      plan.phase1.title = 'Biochar Inoculation & Swale Excavation';
      plan.phase1.desc = 'Apply quenched biochar to root beds and construct contour swales to capture 100% of episodic rainfall events.';
      plan.phase2.title = 'Subsurface AI Drip Telemetry';
      plan.phase2.desc = 'Transition to pulse-drip irrigation governed by wireless tensiometers and ET (evapotranspiration) weather feeds.';
    } else if (threat === 'heat') {
      plan.phase1.title = 'Reflective Mulching & Micro-Shading';
      plan.phase1.desc = 'Deploy organic straw mulching and high-albedo shading nets to protect vulnerable crop flowers during critical pollination windows.';
      plan.phase2.title = 'Agrivoltaic Canopy Installation';
      plan.phase2.desc = 'Erect elevated semi-transparent photovoltaic arrays over rows, lowering midday canopy temperatures by 3.5°C to 5°C.';
    } else if (threat === 'salinity') {
      plan.phase1.title = 'Halophyte Leaching & Humic Acid Priming';
      plan.phase1.desc = 'Intercrop salt-accumulating halophytes (Sesuvium) and apply liquid humic acids to displace sodium cations in the root zone.';
      plan.phase2.title = 'Desalination & Deep Bio-Drainage';
      plan.phase2.desc = 'Install solar-powered capacitive deionization for irrigation water and plant deep-rooted perennial taproot alfalfa.';
    } else if (threat === 'floods') {
      plan.phase1.title = 'Keyline Micro-Channels & Cover Roots';
      plan.phase1.desc = 'Laser-grade drainage swales to redirect flood surges toward aquifer recharge sumps without stripping topsoil.';
      plan.phase2.title = 'Raised-Bed Controlled Traffic Farming';
      plan.phase2.desc = 'Adopt permanent high-ridge planting beds with dedicated equipment tramlines to prevent soil compaction and waterlogging.';
    }

    return plan;
  }
}

/* ==========================================================================
   8. 6 CORE PILLARS DEEP DIVE MODAL BLUEPRINTS
   ========================================================================== */
function initPillarModals() {
  const modal = document.getElementById('pillar-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBody = document.getElementById('modal-body-dynamic');

  const pillarData = {
    1: {
      title: 'Pillar 01: Regenerative Soil Systems & Biochar Sequestration',
      tag: 'Carbon Sink Engineering',
      image: 'assets/images/soil.jpg',
      overview: 'Soil contains 3x more carbon than the entire Earth atmosphere. Conventional industrial tillage and chemical fertilizers have oxidized and released over 130 billion tons of soil carbon. Regenerative agriculture reverses this catastrophe by returning carbon to the ground through stable pyrolyzed biochar and fungal mycorrhizae networks.',
      mechanisms: [
        '<strong>Stable Carbon Matrix:</strong> Biochar resists microbial decomposition for 500+ years, locking carbon in an inert porous structure.',
        '<strong>Cation Exchange Capacity (CEC):</strong> Increases nutrient and mineral retention by up to 40%, drastically cutting synthetic fertilizer requirements.',
        '<strong>Water Sponge Effect:</strong> Every 1% increase in soil organic matter enables soil to hold an additional 20,000 gallons of water per acre.'
      ],
      specs: 'Recommended application: 8-12 tons/hectare inoculated with compost tea. Depth: 15cm root zone. Tillage: Zero-till direct drill.'
    },
    2: {
      title: 'Pillar 02: Precision Water Management & Smart IoT Micro-Drip',
      tag: 'Hydro-Efficiency AgTech',
      image: 'assets/images/irrigation.jpg',
      overview: 'Agriculture accounts for 70% of global freshwater withdrawals, with over half lost to evaporation in flood and sprinkler irrigation. Precision IoT drip delivery applies exact micro-droplets directly to plant roots at times of minimal solar evaporation.',
      mechanisms: [
        '<strong>Subsurface Precision Delivery:</strong> Drip lines buried 10-25cm below the soil surface eliminate surface runoff and solar evaporation.',
        '<strong>AI Telemetry Loops:</strong> Capacitance soil moisture probes at multiple depths communicate via LoRaWAN to deliver water only when plants enter transpiration stress.',
        '<strong>Solar Desalinization Coupling:</strong> Brackish groundwater can be sustainably purified using solar thermal evaporators before injection into drip lines.'
      ],
      specs: 'Water savings: 45-60%. Pumping energy reduction: 35%. Crop yield consistency: +22%.'
    },
    3: {
      title: 'Pillar 03: Agrivoltaics & Decentralized Clean Energy',
      tag: 'Dual-Use Solar Farming',
      image: 'assets/images/hero.jpg',
      overview: 'Agrivoltaics combines photovoltaic power generation with agriculture on the exact same land footprint. Elevated solar panels create dynamic dappled shade, reducing plant heat stress, lowering water evaporation, and producing clean electricity to power farm equipment.',
      mechanisms: [
        '<strong>Microclimate Moderation:</strong> Under-panel shade reduces leaf temperatures by 3.5°C to 5°C, preventing heatwave pollination failure.',
        '<strong>Water Conservation Synergy:</strong> Crop transpiration cools the underside of solar panels, boosting photovoltaic electrical efficiency by 5-10%.',
        '<strong>Decentralized Power Resilience:</strong> Powers farm micro-grids, electric tractors, on-site cold storage, and irrigation pumps with zero diesel fuel.'
      ],
      specs: 'Land Equivalent Ratio (LER): 1.6 to 1.8 (yielding 60-80% more combined output than separate solar and farming lands).'
    },
    4: {
      title: 'Pillar 04: Agroforestry & Silvopasture Systems',
      tag: 'Multi-Strata Ecosystems',
      image: 'assets/images/agroforestry.jpg',
      overview: 'Agroforestry integrates trees, perennial shrubs, crops, and livestock into mutually supportive multi-tiered agricultural ecosystems. Tree roots tap deep subsoil nutrients while canopies break damaging gale winds and shelter wildlife.',
      mechanisms: [
        '<strong>Vertical Canopy Stacking:</strong> High canopy fruit/nut timber trees, mid-strata berry bushes, and ground cover legumes maximize photosynthesis per square meter.',
        '<strong>Silvopasture Thermal Refuge:</strong> Livestock grazing beneath tree canopies experience significantly less heat stress, improving animal welfare and dairy/meat yields.',
        '<strong>Wind & Storm Buffers:</strong> Perimeter windbreaks reduce wind speeds by up to 70%, preventing topsoil loss and crop lodging during severe climate storms.'
      ],
      specs: 'Carbon Sequestration: 3.5 - 6.5 t CO₂e / ha / year. Soil erosion mitigation: >75%.'
    },
    5: {
      title: 'Pillar 05: Climate-Resilient Crops & Agrobiodiversity',
      tag: 'Genetic Resilience & Perennials',
      image: 'assets/images/soil.jpg',
      overview: 'Over 60% of human caloric intake relies on just three crops: wheat, rice, and maize. Diversifying with drought-hardy ancient millets, sorghum, perennial grains like Kernza, and salinity-tolerant legumes insulates the food system against monoculture collapse.',
      mechanisms: [
        '<strong>Deep Perennial Root Architectures:</strong> Kernza and perennial wheat develop root systems reaching 3+ meters into the ground, absorbing deep moisture during droughts.',
        '<strong>Biological Nitrogen Fixation:</strong> Intercropped legumes host rhizobial bacteria that fix atmospheric nitrogen naturally, eliminating synthetic chemical inputs.',
        '<strong>C4 Photosynthetic Resilience:</strong> C4 grains (millet, sorghum) synthesize carbohydrates with 30% higher water-use efficiency at temperatures above 35°C.'
      ],
      specs: 'Nitrogen fertilizer reduction: 70-85%. Drought survival index: +40% over conventional cultivars.'
    },
    6: {
      title: 'Pillar 06: Controlled Environment Agriculture (CEA)',
      tag: 'Zero-Climate Risk Production',
      image: 'assets/images/agroforestry.jpg',
      overview: 'As extreme weather and catastrophic floods make open-field farming vulnerable in certain regions, Controlled Environment Agriculture (CEA) provides weather-independent indoor vertical farming using closed-loop hydroponics and aeroponics.',
      mechanisms: [
        '<strong>95% Closed-Loop Water Recirculation:</strong> Nutrient water is continuously captured, filtered, and recirculated with zero agricultural runoff.',
        '<strong>Spectral LED Optimization:</strong> Tuned red-blue-far red light recipes maximize biomass growth without chemical pesticides or herbicides.',
        '<strong>Urban Proximity:</strong> Located near urban demand centers, slashing food transportation emissions and refrigeration food waste.'
      ],
      specs: 'Land use reduction: 90% less land per kg of greens. Year-round harvest reliability: 100%.'
    }
  };

  window.openPillarModal = function(pillarId) {
    const data = pillarData[pillarId];
    if (!data || !modal || !modalBody) return;

    modalBody.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="badge-tag cyan">${data.tag}</span>
        <h2 style="font-size: 1.85rem; margin-top: 0.5rem;">${data.title}</h2>
      </div>

      <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-md); margin-bottom: 1.5rem; border: 1px solid var(--border-glass);">

      <p style="color: var(--text-muted); font-size: 1rem; line-height: 1.7; margin-bottom: 1.5rem;">
        ${data.overview}
      </p>

      <h4 style="font-size: 1.15rem; margin-bottom: 1rem; color: var(--emerald-light);">Core Engineering Mechanisms:</h4>
      <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem;">
        ${data.mechanisms.map(m => `
          <div style="display: flex; gap: 0.75rem; font-size: 0.95rem;">
            <i class="fa-solid fa-circle-check" style="color: var(--emerald-light); margin-top: 0.25rem;"></i>
            <span>${m}</span>
          </div>
        `).join('')}
      </div>

      <div style="background: rgba(255, 255, 255, 0.04); padding: 1rem 1.25rem; border-radius: var(--radius-sm); border-left: 3px solid var(--emerald-light); font-size: 0.9rem; color: var(--text-muted);">
        <strong style="color: var(--text-main);">Technical Specifications:</strong> ${data.specs}
      </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   9. INTERACTIVE PLEDGE TRACKER
   ========================================================================== */
function initPledgeTracker() {
  const pledgeBtn = document.getElementById('pledge-btn');
  const pledgeDisplay = document.getElementById('pledge-acres');

  let currentPledge = parseInt(localStorage.getItem('terravita_pledge') || '1429850', 10);
  if (pledgeDisplay) pledgeDisplay.textContent = currentPledge.toLocaleString();

  if (pledgeBtn && pledgeDisplay) {
    pledgeBtn.addEventListener('click', () => {
      currentPledge += 50;
      pledgeDisplay.textContent = currentPledge.toLocaleString();
      localStorage.setItem('terravita_pledge', currentPledge.toString());

      pledgeBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! +50 Acres Pledged';
      pledgeBtn.style.background = 'linear-gradient(135deg, #059669, #047857)';
      pledgeBtn.disabled = true;

      setTimeout(() => {
        pledgeBtn.disabled = false;
        pledgeBtn.innerHTML = '<i class="fa-solid fa-leaf"></i> Add Another Farm Pledge (+50 Acres)';
        pledgeBtn.style.background = '';
      }, 3000);
    });
  }
}

/* ==========================================================================
   10. SMOOTH SCROLL & ACTIVE NAV SPY
   ========================================================================== */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isVisible = navMenu.style.display === 'flex';
      navMenu.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '76px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'rgba(10, 15, 13, 0.95)';
        navMenu.style.padding = '1.5rem';
        navMenu.style.borderBottom = '1px solid var(--border-glass)';
      }
    });
  }

  // ScrollSpy for Nav Highlighting
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}
