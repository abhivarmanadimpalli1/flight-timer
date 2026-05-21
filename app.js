// FOCUS FLIGHT - CORE APP LOGIC

// --- 1. DATA: AIRPORTS DATALINK ---
let airportsData = {}; // Map of "IATA - City (Name)" -> Airport Object
let defaultDeparture = null;

// --- 2. STATE ---
let state = {
  screen: 'launch', // launch, route, pass, flight, arrived
  departure: null,
  destination: null,
  distance: 0,
  estFlightTimeMins: 0,
  focusTimeMins: 60, // Default 1 hour
  seat: null,
  session: {
    active: false,
    startTime: null,
    elapsedMs: 0,
    totalMs: 0
  },
  audio: {
    active: false,
    engineNode: null,
    audioCtx: null
  }
};

let flightTimer = null;
let animationFrameId = null;

// --- 3. DOM ELEMENTS ---
const screens = {
  launch: document.getElementById('screen-launch'),
  route: document.getElementById('screen-route'),
  seat: document.getElementById('screen-seat'),
  pass: document.getElementById('screen-boarding-pass'),
  flight: document.getElementById('screen-in-flight'),
  arrived: document.getElementById('screen-arrived')
};

const dom = {
  selDep: document.getElementById('select-departure'),
  selDest: document.getElementById('select-destination'),
  btnBeginJourney: document.getElementById('btn-begin-journey'),
  btnSwapRoute: document.getElementById('btn-swap-route'),
  btnSelectSeat: document.getElementById('btn-select-seat'),
  btnConfirmSeat: document.getElementById('btn-confirm-seat'),
  btnTimeMinus: document.getElementById('btn-time-minus'),
  btnTimePlus: document.getElementById('btn-time-plus'),
  btnBeginBoarding: document.getElementById('btn-begin-boarding'),
  btnChangeRoute: document.getElementById('btn-change-route'),
  btnToggleAudio: document.getElementById('btn-toggle-audio'),
  btnAbortFlight: document.getElementById('btn-abort-flight'),
  btnNextFlight: document.getElementById('btn-next-flight'),
  
  flightDataRow: document.getElementById('flight-data-row'),
  dispDist: document.getElementById('disp-distance'),
  dispEstTime: document.getElementById('disp-est-time'),
  dispFocusTime: document.getElementById('disp-focus-time'),
  
  passDepCode: document.getElementById('pass-dep-code'),
  passDestCode: document.getElementById('pass-dest-code'),
  passDepCity: document.getElementById('pass-dep-city'),
  passDestCity: document.getElementById('pass-dest-city'),
  passDuration: document.getElementById('pass-duration'),
  passSeat: document.getElementById('pass-seat'),
  boardingStamp: document.getElementById('boarding-stamp'),
  
  seatMap: document.getElementById('seat-map'),
  
  hudDep: document.getElementById('hud-dep'),
  hudDest: document.getElementById('hud-dest'),
  flightCountdown: document.getElementById('flight-countdown'),
  
  progDep: document.getElementById('prog-dep-code'),
  progDest: document.getElementById('prog-dest-code'),
  progPercent: document.getElementById('prog-percent'),
  progFill: document.getElementById('progress-fill'),
  progPlane: document.getElementById('progress-plane'),
  
  statDist: document.getElementById('stat-dist'),
  statElapsed: document.getElementById('stat-elapsed'),
  
  arriveDest: document.getElementById('arrive-dest'),
  arriveTime: document.getElementById('arrive-time'),
  arriveDist: document.getElementById('arrive-dist'),
  
  toastContainer: document.getElementById('toast-container')
};

// --- 4. INITIALIZATION ---
function init() {
  lucide.createIcons();
  loadAirportsData();
  initStarfield();
  generateSeatMap();
  
  // Event Listeners
  dom.btnBeginJourney.addEventListener('click', () => switchScreen('route'));
  
  dom.selDep.addEventListener('change', updateRouteData);
  dom.selDest.addEventListener('change', updateRouteData);
  dom.btnSwapRoute.addEventListener('click', swapRoutes);
  
  dom.btnTimeMinus.addEventListener('click', () => adjustTime(-15));
  dom.btnTimePlus.addEventListener('click', () => adjustTime(15));
  
  dom.btnSelectSeat.addEventListener('click', () => switchScreen('seat'));
  dom.btnConfirmSeat.addEventListener('click', generateBoardingPass);
  dom.btnChangeRoute.addEventListener('click', () => switchScreen('route'));
  dom.btnBeginBoarding.addEventListener('click', startFlight);
  
  dom.btnAbortFlight.addEventListener('click', () => {
    if(confirm('Abort flight? Session will be lost.')) abortFlight();
  });
  
  dom.btnNextFlight.addEventListener('click', () => switchScreen('route'));
  
  dom.btnToggleAudio.addEventListener('click', toggleAudio);
  
  document.getElementById('btn-share-pass').addEventListener('click', shareBoardingPass);
  document.getElementById('btn-view-log').addEventListener('click', viewFlightLog);

  updateTimeDisplay();
}

// --- 5. NAVIGATION & STATE ---
function switchScreen(newScreen) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[newScreen].classList.add('active');
  state.screen = newScreen;
  
  if (newScreen === 'flight') {
    document.querySelector('.aurora-glow').style.opacity = '0';
  } else {
    document.querySelector('.aurora-glow').style.opacity = '1';
  }
}

// --- 6. ROUTE SELECTION LOGIC ---
async function loadAirportsData() {
  try {
    const res = await fetch('data/airports.dat');
    const text = await res.text();
    const lines = text.split('\n');
    
    let optionsHtml = '';
    
    lines.forEach(line => {
      if(!line.trim()) return;
      const p = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
      if(p.length < 8) return;
      
      const iata = p[4] ? p[4].replace(/"/g, '') : '';
      if (iata && iata !== '\\N' && iata.length === 3) {
        const name = p[1].replace(/"/g, '');
        const city = p[2].replace(/"/g, '');
        // Note: Longitude is usually p[7], Latitude is p[6] in OpenFlights airports.dat
        const lat = parseFloat(p[6]);
        const lon = parseFloat(p[7]);
        
        const label = `${iata} - ${city} (${name})`;
        airportsData[label] = {
          code: iata,
          name: name,
          city: city,
          coords: [lon, lat]
        };
        optionsHtml += `<option value="${label}"></option>`;
        
        if (!defaultDeparture && iata === 'JFK') {
            defaultDeparture = airportsData[label];
            state.departure = defaultDeparture;
            dom.selDep.value = label;
        }
      }
    });
    
    document.getElementById('airports-list').innerHTML = optionsHtml;
    
    if (!defaultDeparture && Object.keys(airportsData).length > 0) {
        const firstLabel = Object.keys(airportsData)[0];
        defaultDeparture = airportsData[firstLabel];
        state.departure = defaultDeparture;
        dom.selDep.value = firstLabel;
    }
  } catch (e) {
    console.error("Failed to load airports.dat", e);
    showToast("Failed to load airports database.", "error");
  }
}

function swapRoutes() {
  const temp = dom.selDep.value;
  dom.selDep.value = dom.selDest.value;
  dom.selDest.value = temp;
  updateRouteData();
}

function findAirportObj(val) {
  if (!val) return null;
  if (airportsData[val]) return airportsData[val];
  
  const searchVal = val.toLowerCase().trim();
  const found = Object.values(airportsData).find(a => 
    a.code.toLowerCase() === searchVal || 
    a.city.toLowerCase() === searchVal || 
    a.name.toLowerCase() === searchVal ||
    a.city.toLowerCase().includes(searchVal)
  );
  return found || null;
}

function updateRouteData() {
  const depVal = dom.selDep.value;
  const destVal = dom.selDest.value;
  
  if (!depVal || !destVal) {
      dom.btnSelectSeat.classList.add('disabled');
      dom.flightDataRow.classList.add('hidden');
      return;
  }
  
  const depObj = findAirportObj(depVal);
  const destObj = findAirportObj(destVal);
  
  if (!depObj || !destObj) {
      dom.btnSelectSeat.classList.add('disabled');
      dom.flightDataRow.classList.add('hidden');
      return;
  }
  
  // Auto-fill full label if matched by partial search
  if (depObj && !airportsData[depVal]) {
      dom.selDep.value = `${depObj.code} - ${depObj.city} (${depObj.name})`;
  }
  if (destObj && !airportsData[destVal]) {
      dom.selDest.value = `${destObj.code} - ${destObj.city} (${destObj.name})`;
  }
  
  state.departure = depObj;
  state.destination = destObj;
  
  if (state.departure.code === state.destination.code) {
    showToast("Departure and Destination cannot be the same.", "error");
    dom.btnSelectSeat.classList.add('disabled');
    dom.flightDataRow.classList.add('hidden');
    return;
  }
  
  // Calculate Great Circle Distance
  state.distance = Math.round(haversineDistance(state.departure.coords, state.destination.coords));
  
  // Estimate time (avg commercial speed ~800 km/h)
  const hours = state.distance / 800;
  state.estFlightTimeMins = Math.round(hours * 60);
  
  // Suggest focus time rounded to nearest 15 mins based on flight time
  state.focusTimeMins = Math.max(15, Math.round(state.estFlightTimeMins / 15) * 15);
  // Cap at 12 hours for practical focus session
  if (state.focusTimeMins > 720) state.focusTimeMins = 720;
  
  animateValue(dom.dispDist, 0, state.distance, 1000);
  dom.dispEstTime.textContent = formatMins(state.estFlightTimeMins);
  updateTimeDisplay();
  
  dom.flightDataRow.classList.remove('hidden');
  dom.btnSelectSeat.classList.remove('disabled');
}

function adjustTime(delta) {
  state.focusTimeMins += delta;
  if (state.focusTimeMins < 15) state.focusTimeMins = 15;
  if (state.focusTimeMins > 1440) state.focusTimeMins = 1440; // max 24h
  updateTimeDisplay();
}

function updateTimeDisplay() {
  dom.dispFocusTime.textContent = formatMins(state.focusTimeMins);
}

// --- 6.5. SEAT SELECTION ---
function generateSeatMap() {
  const rows = 12; // 12 rows of 3-3 to keep it simple but realistic
  let html = '';
  for (let r = 1; r <= rows; r++) {
    html += `<div class="seat-row">`;
    ['A', 'B', 'C'].forEach(letter => {
        const occupied = Math.random() < 0.4 ? 'occupied' : '';
        html += `<div class="seat ${occupied}" data-seat="${r}${letter}">${r}${letter}</div>`;
    });
    html += `<div class="seat-aisle">${r}</div>`;
    ['D', 'E', 'F'].forEach(letter => {
        const occupied = Math.random() < 0.4 ? 'occupied' : '';
        html += `<div class="seat ${occupied}" data-seat="${r}${letter}">${r}${letter}</div>`;
    });
    html += `</div>`;
  }
  dom.seatMap.innerHTML = html;
  
  // Add click listeners
  dom.seatMap.querySelectorAll('.seat').forEach(seat => {
    seat.addEventListener('click', (e) => {
      if (e.target.classList.contains('occupied')) return;
      
      // Deselect previous
      dom.seatMap.querySelectorAll('.seat.selected').forEach(s => s.classList.remove('selected'));
      
      // Select new
      e.target.classList.add('selected');
      state.seat = e.target.getAttribute('data-seat');
      dom.btnConfirmSeat.classList.remove('disabled');
    });
  });
}

// --- 7. BOARDING PASS ---
function generateBoardingPass() {
  dom.passDepCode.textContent = state.departure.code;
  dom.passDestCode.textContent = state.destination.code;
  dom.passDepCity.textContent = state.departure.name;
  dom.passDestCity.textContent = state.destination.name;
  dom.passDuration.textContent = formatMins(state.focusTimeMins);
  dom.passSeat.textContent = state.seat;
  
  dom.boardingStamp.classList.add('hidden');
  
  // Generate simple SVG barcode
  const svg = document.getElementById('barcode-svg');
  let bars = '';
  for(let i=0; i<40; i++) {
    const w = Math.random() > 0.5 ? 2 : 4;
    const x = i * 6;
    bars += `<rect x="${x}" y="0" width="${w}" height="40" fill="var(--cockpit-navy)"></rect>`;
  }
  svg.innerHTML = bars;
  
  switchScreen('pass');
  
  // Animation Sequence
  setTimeout(() => {
    dom.boardingStamp.classList.remove('hidden');
    dom.boardingStamp.style.animation = 'stamp-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
  }, 1000);
}

function shareBoardingPass() {
  const passCard = document.getElementById('boarding-pass-card');
  const btn = document.getElementById('btn-share-pass');
  const originalText = btn.innerHTML;
  btn.innerHTML = `<i data-lucide="loader" class="w-4 h-4 inline animate-spin"></i> Generating...`;
  
  html2canvas(passCard, { backgroundColor: null, scale: 2 }).then(canvas => {
    const link = document.createElement('a');
    link.download = `focus-flight-${state.departure.code}-${state.destination.code}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    btn.innerHTML = originalText;
    lucide.createIcons();
  });
}

// --- 8. FLIGHT MODE (TIMER) ---
function startFlight() {
  state.session.active = true;
  state.session.totalMs = state.focusTimeMins * 60 * 1000;
  state.session.elapsedMs = 0;
  state.session.startTime = Date.now();
  
  dom.hudDep.textContent = state.departure.code;
  dom.hudDest.textContent = state.destination.code;
  dom.progDep.textContent = state.departure.code;
  dom.progDest.textContent = state.destination.code;
  dom.statDist.textContent = state.distance;
  
  switchScreen('flight');
  showToast("🛫 Takeoff complete. Focus mode engaged.", "info");
  
  if (!state.audio.active) toggleAudio(); // auto-start audio on boarding
  
  drawFlightMap();
  cancelAnimationFrame(animationFrameId);
  updateFlightLoop();
}

function updateFlightLoop() {
  if (!state.session.active) return;
  
  const now = Date.now();
  state.session.elapsedMs = now - state.session.startTime;
  
  const remainingMs = Math.max(0, state.session.totalMs - state.session.elapsedMs);
  const percent = Math.min(100, (state.session.elapsedMs / state.session.totalMs) * 100);
  
  // Update DOM Timer
  const totalSecs = Math.floor(remainingMs / 1000);
  const h = Math.floor(totalSecs / 3600).toString().padStart(2, '0');
  const m = Math.floor((totalSecs % 3600) / 60).toString().padStart(2, '0');
  const s = (totalSecs % 60).toString().padStart(2, '0');
  dom.flightCountdown.textContent = `${h}:${m}:${s}`;
  
  // Update Progress
  dom.progPercent.textContent = `${Math.floor(percent)}%`;
  dom.progFill.style.width = `${percent}%`;
  dom.progPlane.style.left = `calc(${percent}% - 12px)`;
  
  if (typeof updateMapPlane === 'function') updateMapPlane(percent);
  
  // Update Stats
  const elapsedSecs = Math.floor(state.session.elapsedMs / 1000);
  const eh = Math.floor(elapsedSecs / 3600).toString().padStart(2, '0');
  const em = Math.floor((elapsedSecs % 3600) / 60).toString().padStart(2, '0');
  dom.statElapsed.textContent = `${eh}:${em}`;
  
  if (remainingMs <= 0) {
    arriveDestination();
  } else {
    animationFrameId = requestAnimationFrame(updateFlightLoop);
  }
}

function abortFlight() {
  state.session.active = false;
  if(state.audio.active) toggleAudio();
  switchScreen('route');
}

function arriveDestination() {
  state.session.active = false;
  
  dom.arriveDest.textContent = state.destination.name;
  dom.arriveTime.textContent = formatMins(state.focusTimeMins);
  dom.arriveDist.textContent = state.distance;
  dom.arriveDest.style.textShadow = `0 0 30px var(--altitude-cyan)`;
  
  switchScreen('arrived');
  showToast("🛬 Arrived! Session complete. Excellent focus.", "success");
  
  saveFlightLog();
  
  // Fire confetti
  fireConfetti();
}

function saveFlightLog() {
  let logs = JSON.parse(localStorage.getItem('focusFlightLogs') || '[]');
  logs.push({
    date: new Date().toISOString(),
    departure: state.departure.code,
    destination: state.destination.code,
    distance: state.distance,
    durationMins: state.focusTimeMins
  });
  localStorage.setItem('focusFlightLogs', JSON.stringify(logs));
  
  // Calculate XP (1 xp per km)
  dom.arriveDist.parentElement.nextElementSibling.querySelector('#arrive-xp').textContent = state.distance;
}

function viewFlightLog() {
  let logs = JSON.parse(localStorage.getItem('focusFlightLogs') || '[]');
  const totalKm = logs.reduce((sum, log) => sum + log.distance, 0);
  const totalMins = logs.reduce((sum, log) => sum + log.durationMins, 0);
  
  alert(`FLIGHT LOG\nTotal Flights: ${logs.length}\nDistance Traveled: ${totalKm} km\nTotal Focus Time: ${Math.floor(totalMins/60)}h ${totalMins%60}m`);
}

// --- 9. MAP VISUALIZATION ---
let mapProjection = null;

function drawFlightMap() {
  const svg = d3.select('#flight-map-svg');
  svg.selectAll("*").remove(); // clear existing
  
  const width = 1000;
  const height = 500;
  
  const mapGroup = svg.append("g").attr("id", "map-world-group");
  
  // Equirectangular projection mapped to perfectly fit a 2:1 aspect ratio map image
  mapProjection = d3.geoEquirectangular()
                    .scale(width / (2 * Math.PI))
                    .translate([width / 2, height / 2]);
                    
  const path = d3.geoPath().projection(mapProjection);

  // Draw Background Map Image
  mapGroup.append("image")
     .attr("href", "data/map-2048.png")
     .attr("width", width)
     .attr("height", height)
     .attr("x", 0)
     .attr("y", 0)
     .attr("preserveAspectRatio", "none")
     .attr("opacity", 0.5); // Dimmed to match UI aesthetics
     
  // Draw Flight Arc (Great Circle)
  const route = {
    type: "LineString",
    coordinates: [state.departure.coords, state.destination.coords]
  };
  
  mapGroup.append("path")
     .datum(route)
     .attr("d", path)
     .attr("fill", "none")
     .attr("stroke", "var(--altitude-cyan)")
     .attr("stroke-width", 1.5)
     .attr("stroke-dasharray", "4,4")
     .attr("opacity", 0.8);
     
  // Departure Point
  const p1 = mapProjection(state.departure.coords);
  mapGroup.append("circle")
     .attr("cx", p1[0]).attr("cy", p1[1])
     .attr("r", 3).attr("fill", "var(--mist-gray)");
  mapGroup.append("text")
     .attr("x", p1[0]).attr("y", p1[1] - 8)
     .attr("fill", "var(--mist-gray)").attr("font-family", "Space Mono")
     .attr("font-size", "10").attr("text-anchor", "middle")
     .text(state.departure.code);
     
  // Destination Point
  const p2 = mapProjection(state.destination.coords);
  mapGroup.append("circle")
     .attr("cx", p2[0]).attr("cy", p2[1])
     .attr("r", 3).attr("fill", "var(--altitude-cyan)");
  mapGroup.append("text")
     .attr("x", p2[0]).attr("y", p2[1] - 8)
     .attr("fill", "var(--altitude-cyan)").attr("font-family", "Space Mono")
     .attr("font-size", "10").attr("text-anchor", "middle")
     .text(state.destination.code);
     
  // Map Plane Cursor (Stays in center of viewport, not mapGroup)
  const planeGroup = svg.append("g").attr("id", "map-plane-group");
  planeGroup.append("text")
            .attr("text-anchor", "middle")
            .attr("dominant-baseline", "central")
            .attr("font-size", "22")
            .attr("fill", "white")
            .style("filter", "drop-shadow(0 0 10px var(--altitude-cyan))")
            .text("✈");
            
  updateMapPlane(0);
}

function updateMapPlane(percent) {
  if (!mapProjection) return;
  const interpolator = d3.geoInterpolate(state.departure.coords, state.destination.coords);
  const currentGeo = interpolator(percent / 100);
  const pos = mapProjection(currentGeo);
  
  // Calculate orientation
  const nextGeo = interpolator(Math.min(1, (percent + 1) / 100));
  const nextPos = mapProjection(nextGeo);
  const angle = Math.atan2(nextPos[1] - pos[1], nextPos[0] - pos[0]) * 180 / Math.PI;
  
  const plane = d3.select("#map-plane-group");
  const mapGroup = d3.select("#map-world-group");
  
  if (pos && !isNaN(pos[0]) && !isNaN(pos[1])) {
     const cx = 500;
     const cy = 250;
     const scale = 2.2; // Radar zoom level
     
     const tx = cx - (pos[0] * scale);
     const ty = cy - (pos[1] * scale);
     
     // Pan and scale the background map
     mapGroup.attr("transform", `translate(${tx}, ${ty}) scale(${scale})`);
     
     // Plane stays centered in the viewport
     plane.attr("transform", `translate(${cx}, ${cy}) rotate(${angle + 45})`);
  }
}

// --- 9. AUDIO ENGINE (Web Audio API Synthesizer) ---
function toggleAudio() {
  if (!state.audio.audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    state.audio.audioCtx = new AudioContext();
  }
  
  const ctx = state.audio.audioCtx;
  
  if (state.audio.active) {
    // Turn off
    if (state.audio.engineNode) {
      state.audio.engineNode.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
      setTimeout(() => ctx.suspend(), 600);
    }
    state.audio.active = false;
    document.getElementById('icon-volume').setAttribute('data-lucide', 'volume-x');
    lucide.createIcons();
  } else {
    // Turn on
    ctx.resume().then(() => {
      if (!state.audio.engineNode) {
        state.audio.engineNode = createCabinEngine(ctx);
      }
      state.audio.engineNode.gain.setTargetAtTime(0.5, ctx.currentTime, 1);
      state.audio.active = true;
      document.getElementById('icon-volume').setAttribute('data-lucide', 'volume-2');
      lucide.createIcons();
    });
  }
}

function createCabinEngine(ctx) {
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(ctx.destination);
  
  // Brown Noise for wind/rumble
  const bufferSize = ctx.sampleRate * 2; // 2 seconds
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = output[i];
    output[i] *= 3.5; 
  }
  
  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop = true;
  
  // Lowpass filter to muffle it (cabin walls)
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 300;
  
  noiseSource.connect(lowpass);
  lowpass.connect(masterGain);
  noiseSource.start();
  
  // Low-frequency oscillator for engine hum
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = 85; // Deep hum
  
  const oscGain = ctx.createGain();
  oscGain.gain.value = 0.2;
  
  osc.connect(oscGain);
  oscGain.connect(masterGain);
  osc.start();
  
  return masterGain;
}

// --- 10. UTILS & HELPERS ---
function haversineDistance(coords1, coords2) {
  // coords = [lon, lat]
  const R = 6371; // km
  const dLat = (coords2[1] - coords1[1]) * Math.PI / 180;
  const dLon = (coords2[0] - coords1[0]) * Math.PI / 180;
  const lat1 = coords1[1] * Math.PI / 180;
  const lat2 = coords2[1] * Math.PI / 180;

  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.sin(dLon/2) * Math.sin(dLon/2) * Math.cos(lat1) * Math.cos(lat2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c;
}

function formatMins(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
}

function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    // easeOutQuad
    const easeProgress = progress * (2 - progress);
    obj.innerHTML = Math.floor(easeProgress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function showToast(message, type="info") {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<i data-lucide="${type === 'error' ? 'alert-circle' : 'info'}"></i> <span>${message}</span>`;
  dom.toastContainer.appendChild(t);
  lucide.createIcons();
  
  requestAnimationFrame(() => {
    t.style.transform = 'translateY(0)';
    t.style.opacity = '1';
  });
  
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(-20px)';
    setTimeout(() => t.remove(), 300);
  }, 4000);
}

// --- 11. VISUAL EFFECTS ---
function initStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  const ctx = canvas.getContext('2d');
  
  let w, h;
  const stars = [];
  
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resize);
  resize();
  
  for(let i=0; i<300; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 1.5,
      speed: Math.random() * 0.05,
      opacity: Math.random()
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F0F4FF';
    
    // Parallax effect based on mouse (optional add later)
    
    stars.forEach(s => {
      ctx.globalAlpha = s.opacity;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      
      s.y -= s.speed;
      s.opacity += (Math.random() - 0.5) * 0.05;
      if (s.opacity < 0) s.opacity = 0;
      if (s.opacity > 1) s.opacity = 1;
      
      if (s.y < 0) s.y = h;
    });
    
    requestAnimationFrame(animate);
  }
  animate();
}

function fireConfetti() {
  // Simple canvas-based confetti overlay
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const colors = ['#2563EB', '#6366F1', '#22D3EE', '#F0F4FF'];
  
  for(let i=0; i<150; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.5) * 20,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  }
  
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    
    particles.forEach(p => {
      if(p.life <= 0) return;
      alive = true;
      
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.5; // gravity
      p.life -= 0.01;
      
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    
    if (alive) {
      requestAnimationFrame(loop);
    } else {
      canvas.remove();
    }
  }
  loop();
}

// Start
init();
