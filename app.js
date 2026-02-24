// WakeBand App - Complete Interactive Application

// ==================== STATE ====================
const state = {
  currentScreen: 'homeScreen',
  device: {
    name: 'WakeBand Pro',
    connected: true,
    battery: 78,
    firmware: 'v2.4.1'
  },
  sleep: {
    hours: 7.8,
    quality: 87,
    avgHours: 8.0,
    bedtime: '23:30',
    wakeTime: '07:18',
    duration: '7h 48m',
    cycles: 4,
    idealBedtime: '23:00',
    phases: { awake: 8, rem: 20, light: 47, deep: 25 }
  },
  // Weekly sleep history (0=Mon .. 6=Sun); today is index 4 (Fri) for demo
  sleepHistory: [
    { label: 'Lun', short: 'L', quality: 75, bedtime: '23:45', wakeTime: '07:00', duration: '7h 15m', cycles: 3, phases: { awake: 10, rem: 18, light: 48, deep: 24 } },
    { label: 'Mar', short: 'M', quality: 82, bedtime: '23:20', wakeTime: '07:15', duration: '7h 55m', cycles: 4, phases: { awake: 6, rem: 22, light: 45, deep: 27 } },
    { label: 'Mié', short: 'X', quality: 68, bedtime: '00:10', wakeTime: '06:50', duration: '6h 40m', cycles: 3, phases: { awake: 12, rem: 15, light: 52, deep: 21 } },
    { label: 'Jue', short: 'J', quality: 90, bedtime: '23:00', wakeTime: '07:20', duration: '8h 20m', cycles: 4, phases: { awake: 5, rem: 22, light: 43, deep: 30 } },
    { label: 'Vie', short: 'V', quality: 87, bedtime: '23:30', wakeTime: '07:18', duration: '7h 48m', cycles: 4, phases: { awake: 8, rem: 20, light: 47, deep: 25 } },
    { label: 'Sáb', short: 'S', quality: 95, bedtime: '00:00', wakeTime: '08:30', duration: '8h 30m', cycles: 5, phases: { awake: 4, rem: 24, light: 42, deep: 30 } },
    { label: 'Dom', short: 'D', quality: 88, bedtime: '23:15', wakeTime: '07:45', duration: '8h 30m', cycles: 4, phases: { awake: 6, rem: 21, light: 46, deep: 27 } }
  ],
  selectedDayIndex: 4,
  activity: {
    steps: 7800,
    stepsGoal: 10000,
    calories: 320,
    caloriesGoal: 500,
    activeMinutes: 25,
    activeMinutesGoal: 30,
    distance: 5.9,
    avgBpm: 67,
    currentHR: 72,
    minHR: 58,
    maxHR: 124,
    bodyTemp: 36.2
  },
  events: [
    { id: 1, name: 'Advanced Mathematics', time: '09:00', isNext: true },
    { id: 2, name: 'Team Standup', time: '11:30', isNext: false },
    { id: 3, name: 'Lunch Break', time: '13:00', isNext: false }
  ],
  alarms: [
    { id: 1, time: '07:30', days: 'Weekdays', label: 'HCI Class', type: 'dynamic', active: true },
    { id: 2, time: '09:00', days: 'Weekends', label: '', type: 'gentle', active: false }
  ],
  sounds: [
    { id: 'ocean', name: 'Ocean Waves', icon: 'wave', selected: true },
    { id: 'forest', name: 'Forest', icon: 'tree', selected: false },
    { id: 'birds', name: 'Birds', icon: 'bird', selected: false },
    { id: 'rain', name: 'Rain', icon: 'rain', selected: false }
  ],
  apps: [
    { id: 1, name: 'WhatsApp', icon: 'chat', selected: true },
    { id: 2, name: 'Spotify', icon: 'music', selected: true },
    { id: 3, name: 'Calendar', icon: 'calendar', selected: true },
    { id: 4, name: 'Weather', icon: 'cloud', selected: false },
    { id: 5, name: 'News', icon: 'doc', selected: false }
  ],
  routine: [
    { id: 1, time: '-5 min', icon: 'light', action: 'Lights at 20%' },
    { id: 2, time: '0 min', icon: 'alarm', action: 'Alarm sounds' },
    { id: 3, time: '+2 min', icon: 'blinds', action: 'Blinds open' },
    { id: 4, time: '+5 min', icon: 'coffee', action: 'Coffee starts' }
  ],
  availableDevices: [
    { id: 1, name: 'Bedroom Lights', icon: 'light', selected: true },
    { id: 2, name: 'Blinds', icon: 'blinds', selected: true },
    { id: 3, name: 'Coffee Machine', icon: 'coffee', selected: true },
    { id: 4, name: 'Thermostat', icon: 'thermo', selected: false },
    { id: 5, name: 'Speaker', icon: 'speaker', selected: false }
  ],
  settings: {
    dnd: true,
    airplane: false,
    filterCalls: true,
    autoLearn: true,
    validateEvents: true,
    contextualAlarm: true,
    progressiveVolume: true,
    microVariations: true,
    earlyWakeDetection: true,
    routineEnabled: true,
    googleHome: true,
    alexa: false
  }
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
  console.log('WakeBand App initializing...');
  
  initNavigation();
  initBackButtons();
  initModal();
  renderAll();
  updateTime();
  setupEventListeners();
  initActivityRingsHover();
  renderWeeklyTrend();
  
  setInterval(updateTime, 1000);
  setInterval(simulateData, 5000);
  
  console.log('WakeBand App ready!');
});

// ==================== RENDER FUNCTIONS ====================
const iconSVG = {
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12c.5-2 2.5-4 5-4s4.5 2 5 4c.5-2 2.5-4 5-4s4.5 2 5 4M2 16c.5-2 2.5-4 5-4s4.5 2 5 4c.5-2 2.5-4 5-4s4.5 2 5 4"/></svg>',
  tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22v-4M12 18c-3-2-4-5-4-8a4 4 0 118 0c0 3-1 6-4 8zM8 14H5c-1 0-2-1-2-2s1-2 2-2h1M16 14h1c1 0 2-1 2-2s-1-2-2-2h-1"/></svg>',
  bird: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 7h.01M12 20a8 8 0 100-16 8 8 0 000 16z"/><path d="M20 9c0 2-1.5 4-4 4"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 6.34L4.93 4.93M19.07 19.07l-1.41-1.41M8 12l2 4 2-4 2 4"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18h6M9 14a4 4 0 104 4v-4H9z"/><path d="M12 2v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 6.34L4.93 4.93M19.07 19.07l-1.41-1.41"/></svg>',
  alarm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3L2 6M22 6l-3-3"/></svg>',
  blinds: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M12 3v18"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><path d="M6 2v2M10 2v2M14 2v2"/></svg>',
  thermo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M10 11v6M14 11v6M8 6v-1M16 6v-1"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>'
};

function renderAll() {
  renderEvents();
  renderAlarms();
  renderSounds();
  renderApps();
  renderRoutine();
  renderAvailableDevices();
  renderSleepHistory();
  updateDisplays();
}

function updateDisplays() {
  const id = (x) => document.getElementById(x);
  // Home screen
  if (id('sleepHours')) id('sleepHours').textContent = state.sleep.hours + 'h';
  if (id('sleepQuality')) id('sleepQuality').textContent = state.sleep.quality;
  if (id('sleepAvg')) id('sleepAvg').textContent = state.sleep.avgHours;
  if (id('stepsCount')) id('stepsCount').textContent = formatNumber(state.activity.steps);
  if (id('distanceWalked')) id('distanceWalked').textContent = state.activity.distance;
  if (id('avgBpm')) id('avgBpm').textContent = state.activity.avgBpm;
  if (id('deviceBattery')) id('deviceBattery').textContent = state.device.battery;
  const bandTimeEl = id('bandTimeDisplay');
  if (bandTimeEl) bandTimeEl.textContent = state.alarms[0]?.time || '07:30';
  
  // Sleep screen: use selected day from weekly history
  updateSleepScreenForDay(state.selectedDayIndex);
  if (id('idealBedtime')) id('idealBedtime').textContent = state.sleep.idealBedtime;
  
  // Activity screen
  if (id('activitySteps')) id('activitySteps').textContent = state.activity.steps.toLocaleString();
  if (id('activityCalories')) id('activityCalories').textContent = state.activity.calories;
  if (id('activityMinutes')) id('activityMinutes').textContent = state.activity.activeMinutes;
  if (id('currentHR')) id('currentHR').textContent = state.activity.currentHR;
  if (id('minHR')) id('minHR').textContent = state.activity.minHR;
  if (id('maxHR')) id('maxHR').textContent = state.activity.maxHR;
  if (id('bodyTemp')) id('bodyTemp').textContent = state.activity.bodyTemp;
  
  updateActivityRings();
  
  // Device screen
  if (id('deviceBatterySettings')) id('deviceBatterySettings').textContent = state.device.battery;
  if (id('batteryPercent')) id('batteryPercent').textContent = state.device.battery + '%';
  if (id('firmwareVersion')) id('firmwareVersion').textContent = state.device.firmware;
  
  // Toggles (restore state)
  const toggles = [
    ['dndToggle', 'dnd'], ['airplaneToggle', 'airplane'], ['filterCallsToggle', 'filterCalls'],
    ['autoLearnToggle', 'autoLearn'], ['validateEventsToggle', 'validateEvents'],
    ['contextualAlarmToggle', 'contextualAlarm'], ['progressiveVolumeToggle', 'progressiveVolume'],
    ['microVariationsToggle', 'microVariations'], ['earlyWakeToggle', 'earlyWakeDetection'],
    ['eventValidationToggle', 'validateEvents'], ['routineEnabledToggle', 'routineEnabled']
  ];
  toggles.forEach(([elId, key]) => {
    const el = id(elId);
    if (el && typeof state.settings[key] !== 'undefined') el.checked = state.settings[key];
  });
}

function updateActivityRings() {
  const stepsRing = document.getElementById('stepsRing');
  const caloriesRing = document.getElementById('caloriesRing');
  const activeRing = document.getElementById('activeRing');
  
  if (stepsRing) {
    const stepsOffset = 327 - (327 * Math.min(state.activity.steps / state.activity.stepsGoal, 1));
    stepsRing.style.strokeDashoffset = stepsOffset;
  }
  if (caloriesRing) {
    const calOffset = 251 - (251 * Math.min(state.activity.calories / state.activity.caloriesGoal, 1));
    caloriesRing.style.strokeDashoffset = calOffset;
  }
  if (activeRing) {
    const activeOffset = 176 - (176 * Math.min(state.activity.activeMinutes / state.activity.activeMinutesGoal, 1));
    activeRing.style.strokeDashoffset = activeOffset;
  }
}

function renderEvents() {
  const eventsList = document.getElementById('eventsList');
  if (!eventsList) return;
  const mainEvent = state.events.find(e => e.isNext);
  
  if (mainEvent) {
    const nameEl = document.getElementById('nextEventName');
    const timeEl = document.getElementById('nextEventTime');
    if (nameEl) nameEl.textContent = mainEvent.name;
    if (timeEl) timeEl.textContent = mainEvent.time;
  }
  
  const otherEvents = state.events.filter(e => !e.isNext);
  eventsList.innerHTML = otherEvents.map(event => `
    <div class="event-item" data-id="${event.id}">
      <span class="event-name">${event.name}</span>
      <span class="event-time">${event.time}</span>
      <button class="event-delete" onclick="deleteEvent(${event.id})">×</button>
    </div>
  `).join('');
}

function renderAlarms() {
  const alarmsList = document.getElementById('alarmsList');
  if (!alarmsList) return;
  alarmsList.innerHTML = state.alarms.map(alarm => `
    <div class="alarm-card ${alarm.active ? 'active' : ''}" data-id="${alarm.id}">
      <button class="alarm-delete" onclick="deleteAlarm(${alarm.id}); event.stopPropagation();" aria-label="Eliminar">${iconSVG.trash}</button>
      <div class="alarm-info" onclick="editAlarm(${alarm.id})">
        <span class="alarm-time">${alarm.time}</span>
        <span class="alarm-label">${alarm.days}${alarm.label ? ' · ' + alarm.label : ''}</span>
        <span class="alarm-type">${alarm.type === 'dynamic' ? 'Dynamic wake' : 'Gentle wake'}</span>
      </div>
      <label class="toggle" onclick="event.stopPropagation();">
        <input type="checkbox" ${alarm.active ? 'checked' : ''} onchange="toggleAlarm(${alarm.id}, this.checked)">
        <span class="toggle-slider"></span>
      </label>
    </div>
  `).join('');
}

function renderSounds() {
  const soundList = document.getElementById('soundList');
  if (!soundList) return;
  soundList.innerHTML = state.sounds.map(sound => `
    <button class="sound-option ${sound.selected ? 'active' : ''}" onclick="selectSound('${sound.id}')">
      <span class="sound-icon">${iconSVG[sound.icon] || ''}</span>
      <span class="sound-name">${sound.name}</span>
      <svg viewBox="0 0 24 24" fill="currentColor" class="check"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
    </button>
  `).join('');
}

function renderApps() {
  const appsList = document.getElementById('appsList');
  if (!appsList) return;
  appsList.innerHTML = state.apps.map(app => `
    <div class="app-chip ${app.selected ? 'selected' : ''}" onclick="toggleApp(${app.id})">
      <span class="app-icon">${iconSVG[app.icon] || ''}</span>
      ${app.name}
    </div>
  `).join('') + `<div class="app-chip add" onclick="addApp()">+ Add</div>`;
}

function renderRoutine() {
  const timeline = document.getElementById('routineTimeline');
  if (!timeline) return;
  timeline.innerHTML = state.routine.map(step => `
    <div class="routine-step" data-id="${step.id}">
      <span class="routine-time">${step.time}</span>
      <div class="routine-action">
        <span class="routine-icon">${iconSVG[step.icon] || ''}</span>
        <span class="routine-name">${step.action}</span>
      </div>
      <button class="routine-delete" onclick="deleteRoutineStep(${step.id})">×</button>
    </div>
  `).join('');
}

function renderAvailableDevices() {
  const container = document.getElementById('availableDevices');
  if (!container) return;
  container.innerHTML = state.availableDevices.map(device => `
    <div class="available-device ${device.selected ? 'selected' : ''}" onclick="toggleSmartDevice(${device.id})">
      <span class="device-icon-svg">${iconSVG[device.icon] || ''}</span>
      <span class="device-name">${device.name}</span>
      <span class="device-status">${device.selected ? 'Active' : 'Tap to add'}</span>
    </div>
  `).join('');
}

function renderSleepHistory() {
  const container = document.getElementById('sleepHistoryBars');
  if (!container) return;
  container.innerHTML = state.sleepHistory.map((d, i) => `
    <div class="history-bar ${i === state.selectedDayIndex ? 'active' : ''}" data-day-index="${i}" style="--height: ${d.quality}%" title="${d.label} - ${d.quality}%">
      <span>${d.short}</span>
    </div>
  `).join('');
  container.querySelectorAll('.history-bar').forEach(bar => {
    bar.addEventListener('click', function() {
      const idx = parseInt(this.getAttribute('data-day-index'), 10);
      state.selectedDayIndex = idx;
      renderSleepHistory();
      updateSleepScreenForDay(idx);
    });
  });
}

function durationToMinutes(s) {
  const match = (s || '').match(/(\d+)h\s*(\d*)m?/);
  if (!match) return 480;
  return parseInt(match[1], 10) * 60 + (parseInt(match[2], 10) || 0);
}

function durationToHoursDecimal(s) {
  const min = durationToMinutes(s);
  return Math.round((min / 60) * 10) / 10;
}

const dayLabelToEn = { Lun: 'Mon', Mar: 'Tue', Mié: 'Wed', Jue: 'Thu', Vie: 'Fri', Sáb: 'Sat', Dom: 'Sun' };

function formatPhaseDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return (h ? h + 'h ' : '') + (m ? m + 'm' : '');
}

let currentPhasesData = { phases: null, durations: {} };

function buildSleepPhasesPath(phases) {
  const W = 300, H = 80;
  const p = phases || { awake: 8, rem: 20, light: 47, deep: 25 };
  const depth = (v) => H - 6 - (v / 100) * (H - 12);
  const steps = 80;
  const segs = [
    { end: p.awake, y: depth(12) },
    { end: p.awake + p.rem, y: depth(38) },
    { end: p.awake + p.rem + p.light, y: depth(72) },
    { end: 100, y: depth(96) }
  ];
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * 100;
    let y = segs[0].y;
    if (t <= segs[0].end) y = segs[0].y;
    else if (t <= segs[1].end) y = segs[1].y;
    else if (t <= segs[2].end) y = segs[2].y;
    else y = segs[3].y;
    const px = (i / steps) * W;
    pts.push(px.toFixed(2) + ',' + y.toFixed(2));
  }
  const linePath = 'M' + pts.map((pt, i) => (i === 0 ? pt : ' L' + pt)).join('');
  const fillPath = 'M0,' + H + ' L' + pts.join(' L') + ' L' + W + ',' + H + ' Z';
  return { linePath, fillPath };
}

function getPhaseAtX(phases, xRatio) {
  const p = phases || {};
  const t = xRatio * 100;
  if (t <= p.awake) return { name: 'Awake', key: 'awake', pct: p.awake };
  if (t <= p.awake + p.rem) return { name: 'REM Sleep', key: 'rem', pct: p.rem };
  if (t <= p.awake + p.rem + p.light) return { name: 'Light Sleep', key: 'light', pct: p.light };
  return { name: 'Deep Sleep', key: 'deep', pct: p.deep };
}

function updateSleepPhasesChart(phases, durationStr) {
  const totalMin = durationToMinutes(durationStr);
  const id = (x) => document.getElementById(x);
  const deepDur = formatPhaseDuration((phases.deep / 100) * totalMin);
  const lightDur = formatPhaseDuration((phases.light / 100) * totalMin);
  const remDur = formatPhaseDuration((phases.rem / 100) * totalMin);
  if (id('deepDuration')) id('deepDuration').textContent = deepDur;
  if (id('lightDuration')) id('lightDuration').textContent = lightDur;
  if (id('remDuration')) id('remDuration').textContent = remDur;
  var segDeep = id('phaseSegDeep'), segLight = id('phaseSegLight'), segRem = id('phaseSegRem'), segAwake = id('phaseSegAwake');
  if (segDeep) segDeep.style.width = phases.deep + '%';
  if (segLight) segLight.style.width = phases.light + '%';
  if (segRem) segRem.style.width = phases.rem + '%';
  if (segAwake) segAwake.style.width = (phases.awake || 0) + '%';
}

const WEEKLY_DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function renderWeeklyTrend() {
  const fillEl = document.getElementById('weeklyTrendFill');
  const lineEl = document.getElementById('weeklyTrendLine');
  if (!fillEl || !lineEl) return;
  const hours = state.sleepHistory.map(d => durationToHoursDecimal(d.duration));
  const W = 280, H = 100;
  const padding = { top: 10, right: 10, bottom: 20, left: 24 };
  const chartW = W - padding.left - padding.right;
  const chartH = H - padding.top - padding.bottom;
  const maxH = 10, minH = 0;
  const points = [];
  const pts = hours.map((h, i) => {
    const x = padding.left + (i / 6) * chartW;
    const y = padding.top + chartH - ((h - minH) / (maxH - minH)) * chartH;
    points.push({ x, y, h: hours[i] });
    return x + ',' + y;
  });
  const linePath = 'M' + pts.join(' L');
  const fillPath = 'M' + padding.left + ',' + (padding.top + chartH) + ' L' + pts.join(' L') + ' L' + (padding.left + chartW) + ',' + (padding.top + chartH) + ' Z';
  fillEl.setAttribute('d', fillPath);
  lineEl.setAttribute('d', linePath);
  const len = lineEl.getTotalLength();
  lineEl.style.strokeDasharray = len;
  lineEl.style.strokeDashoffset = len;
  lineEl.style.transition = 'stroke-dashoffset 1.2s ease-out';
  requestAnimationFrame(() => { lineEl.style.strokeDashoffset = '0'; });
  fillEl.style.opacity = '0';
  fillEl.style.transition = 'opacity 0.8s ease-out 0.3s';
  requestAnimationFrame(() => { fillEl.style.opacity = '1'; });
  state._weeklyTrendData = { dayLabels: WEEKLY_DAY_LABELS, hours, points, padding, chartW, chartH, W, H, maxH, minH };
  const avg = hours.reduce((a, b) => a + b, 0) / 7;
  const best = Math.max(...hours);
  const id = (x) => document.getElementById(x);
  if (id('weeklyAvg')) id('weeklyAvg').textContent = avg.toFixed(1) + 'h';
  if (id('weeklyBest')) id('weeklyBest').textContent = best.toFixed(1) + 'h';
  if (id('weeklyGoal')) id('weeklyGoal').textContent = '8.0h';
  initWeeklyTrendHover();
}

function initWeeklyTrendHover() {
  const chart = document.getElementById('weeklyTrendChart');
  const svg = chart?.querySelector('.trend-svg');
  const hoverLine = document.getElementById('weeklyTrendHoverLine');
  const hoverDot = document.getElementById('weeklyTrendHoverDot');
  const tooltip = document.getElementById('weeklyTrendTooltip');
  const data = state._weeklyTrendData;
  if (!chart || !svg || !hoverLine || !hoverDot || !tooltip || !data) return;
  if (chart.dataset.hoverBound === '1') return;
  chart.dataset.hoverBound = '1';
  chart.addEventListener('mousemove', function(e) {
    const rect = chart.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    const svgX = pct * data.W;
    const dayIndex = Math.max(0, Math.min(6, Math.round(((svgX - data.padding.left) / data.chartW) * 6)));
    const pt = data.points[dayIndex];
    if (!pt) return;
    hoverLine.setAttribute('x1', pt.x);
    hoverLine.setAttribute('x2', pt.x);
    hoverLine.setAttribute('y1', data.padding.top + data.chartH);
    hoverLine.setAttribute('y2', pt.y);
    hoverLine.setAttribute('opacity', '1');
    hoverDot.setAttribute('cx', pt.x);
    hoverDot.setAttribute('cy', pt.y);
    hoverDot.setAttribute('opacity', '1');
    tooltip.querySelector('.weekly-tooltip-day').textContent = data.dayLabels[dayIndex];
    tooltip.querySelector('.weekly-tooltip-hours').textContent = 'hours : ' + pt.h.toFixed(1);
    tooltip.style.opacity = '1';
    const dotPxX = (pt.x / data.W) * rect.width;
    const dotPxY = (pt.y / data.H) * rect.height;
    tooltip.style.left = (dotPxX + 10) + 'px';
    tooltip.style.top = (dotPxY - tooltip.offsetHeight / 2) + 'px';
  });
  chart.addEventListener('mouseleave', function() {
    hoverLine.setAttribute('opacity', '0');
    hoverDot.setAttribute('opacity', '0');
    tooltip.style.opacity = '0';
  });
}

function updateSleepScreenForDay(index) {
  const id = (x) => document.getElementById(x);
  const d = state.sleepHistory[index];
  if (!d) return;
  if (id('sleepScoreValue')) id('sleepScoreValue').textContent = d.quality + '%';
  if (id('bedtimeValue')) id('bedtimeValue').textContent = d.bedtime;
  if (id('wakeTimeValue')) id('wakeTimeValue').textContent = d.wakeTime;
  if (id('durationValue')) id('durationValue').textContent = d.duration;
  if (id('cyclesValue')) id('cyclesValue').textContent = d.cycles;
  const scoreCircle = id('sleepScoreCircle');
  if (scoreCircle) {
    scoreCircle.style.strokeDashoffset = 327 - (327 * d.quality / 100);
  }
  updateSleepPhasesChart(d.phases, d.duration);
}

function initActivityRingsHover() {
  const card = document.querySelector('.activity-rings-card');
  const items = document.querySelectorAll('.activity-legend-item[data-ring]');
  if (!card) return;
  items.forEach(item => {
    item.addEventListener('mouseenter', function() {
      const ring = this.getAttribute('data-ring');
      card.classList.remove('hover-steps', 'hover-calories', 'hover-active');
      if (ring) card.classList.add('hover-' + ring);
    });
    item.addEventListener('mouseleave', function() {
      card.classList.remove('hover-steps', 'hover-calories', 'hover-active');
    });
    item.addEventListener('focus', function() {
      const ring = this.getAttribute('data-ring');
      card.classList.remove('hover-steps', 'hover-calories', 'hover-active');
      if (ring) card.classList.add('hover-' + ring);
    });
    item.addEventListener('blur', function() {
      card.classList.remove('hover-steps', 'hover-calories', 'hover-active');
    });
  });
}

function initSleepPhasesHover() {
  const chart = document.getElementById('sleepPhasesChart');
  const svg = chart?.querySelector('.phases-svg');
  const linePath = document.getElementById('phasesLinePath');
  const hoverLine = document.getElementById('phasesHoverLine');
  const hoverDot = document.getElementById('phasesHoverDot');
  const tooltip = document.getElementById('phasesHoverTooltip');
  if (!chart || !svg || !linePath || !hoverLine || !hoverDot || !tooltip) return;
  const rect = chart.getBoundingClientRect();
  chart.addEventListener('mousemove', function(e) {
    const r = chart.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const pathLen = linePath.getTotalLength();
    if (pathLen <= 0) return;
    const len = x * pathLen;
    const pt = linePath.getPointAtLength(len);
    hoverLine.setAttribute('x1', pt.x);
    hoverLine.setAttribute('x2', pt.x);
    hoverLine.setAttribute('y1', 0);
    hoverLine.setAttribute('y2', 80);
    hoverLine.setAttribute('opacity', '1');
    hoverDot.setAttribute('cx', pt.x);
    hoverDot.setAttribute('cy', pt.y);
    hoverDot.setAttribute('opacity', '1');
    const tooltipDay = document.getElementById('phasesTooltipDay');
    const tooltipHours = document.getElementById('phasesTooltipHours');
    if (tooltipDay) tooltipDay.textContent = currentPhasesData.dayLabel || '—';
    if (tooltipHours) tooltipHours.textContent = 'hours : ' + (currentPhasesData.hoursDecimal != null ? currentPhasesData.hoursDecimal : '—');
    tooltip.style.left = (x * 100) + '%';
    tooltip.style.transform = 'translate(-50%, -10px)';
    tooltip.classList.add('visible');
  });
  chart.addEventListener('mouseleave', function() {
    hoverLine.setAttribute('opacity', '0');
    hoverDot.setAttribute('opacity', '0');
    tooltip.classList.remove('visible');
  });
}

// ==================== NAVIGATION ====================
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const targetScreen = this.getAttribute('data-screen');
      if (targetScreen) navigateToScreen(targetScreen);
    });
  });
}

function initBackButtons() {
  const backBtns = document.querySelectorAll('.back-btn');
  backBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const targetScreen = this.getAttribute('data-screen');
      if (targetScreen) navigateToScreen(targetScreen);
    });
  });
}

function navigateToScreen(screenId) {
  const allScreens = document.querySelectorAll('.screen');
  allScreens.forEach(screen => screen.classList.remove('active'));
  document.querySelectorAll('.screen-content').forEach(c => c.classList.remove('entrance'));

  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    state.currentScreen = screenId;

    const content = targetScreen.querySelector('.screen-content');
    if (content) {
      content.scrollTop = 0;
      content.classList.remove('entrance');
      void content.offsetHeight;
      content.classList.add('entrance');
      setTimeout(() => content.classList.remove('entrance'), 450);
    }

    if (screenId === 'sleepScreen') {
      const d = state.sleepHistory[state.selectedDayIndex];
      if (d) updateSleepPhasesChart(d.phases, d.duration);
      resetSleepScreenToEmpty();
      setTimeout(() => {
        playSleepScoreEntranceAnimation();
        playWeeklyTrendEntranceAnimation();
      }, 320);
    }
    if (screenId === 'activityScreen') {
      resetActivityRingsToEmpty();
      setTimeout(playActivityRingsEntranceAnimation, 320);
    }
  }

  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.toggle('active', item.getAttribute('data-screen') === screenId);
  });
}

function resetSleepScreenToEmpty() {
  const scoreCircle = document.getElementById('sleepScoreCircle');
  const lineEl = document.getElementById('weeklyTrendLine');
  const fillEl = document.getElementById('weeklyTrendFill');
  if (scoreCircle) {
    scoreCircle.style.transition = 'none';
    scoreCircle.style.strokeDashoffset = '327';
  }
  if (lineEl && fillEl) {
    const len = lineEl.getTotalLength();
    lineEl.style.transition = 'none';
    lineEl.style.strokeDasharray = len;
    lineEl.style.strokeDashoffset = len;
    fillEl.style.transition = 'none';
    fillEl.style.opacity = '0';
  }
}

function resetActivityRingsToEmpty() {
  const stepsRing = document.getElementById('stepsRing');
  const caloriesRing = document.getElementById('caloriesRing');
  const activeRing = document.getElementById('activeRing');
  [stepsRing, caloriesRing, activeRing].forEach(r => {
    if (r) {
      r.style.transition = 'none';
    }
  });
  if (stepsRing) stepsRing.style.strokeDashoffset = '327';
  if (caloriesRing) caloriesRing.style.strokeDashoffset = '251';
  if (activeRing) activeRing.style.strokeDashoffset = '176';
}

function playSleepScoreEntranceAnimation() {
  const scoreCircle = document.getElementById('sleepScoreCircle');
  const scoreValueEl = document.getElementById('sleepScoreValue');
  const d = state.sleepHistory[state.selectedDayIndex] || state.sleep;
  const quality = d.quality != null ? d.quality : 87;
  const targetOffset = 327 - (327 * quality / 100);
  if (!scoreCircle) return;
  if (scoreValueEl) scoreValueEl.textContent = quality + '%';
  scoreCircle.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.33, 1, 0.68, 1)';
  requestAnimationFrame(() => {
    scoreCircle.style.strokeDashoffset = String(targetOffset);
  });
}

function playWeeklyTrendEntranceAnimation() {
  const lineEl = document.getElementById('weeklyTrendLine');
  const fillEl = document.getElementById('weeklyTrendFill');
  if (!lineEl || !fillEl) return;
  lineEl.style.transition = 'stroke-dashoffset 1.3s cubic-bezier(0.33, 1, 0.68, 1)';
  fillEl.style.transition = 'opacity 0.9s ease-out 0.4s';
  requestAnimationFrame(() => {
    lineEl.style.strokeDashoffset = '0';
    fillEl.style.opacity = '1';
  });
}

function playActivityRingsEntranceAnimation() {
  const stepsRing = document.getElementById('stepsRing');
  const caloriesRing = document.getElementById('caloriesRing');
  const activeRing = document.getElementById('activeRing');
  if (!stepsRing || !caloriesRing || !activeRing) return;
  const stepsTarget = 327 - (327 * Math.min(state.activity.steps / state.activity.stepsGoal, 1));
  const calTarget = 251 - (251 * Math.min(state.activity.calories / state.activity.caloriesGoal, 1));
  const activeTarget = 176 - (176 * Math.min(state.activity.activeMinutes / state.activity.activeMinutesGoal, 1));
  const duration = '1.2s';
  const easing = 'cubic-bezier(0.33, 1, 0.68, 1)';
  [stepsRing, caloriesRing, activeRing].forEach(r => {
    r.style.transition = `stroke-dashoffset ${duration} ${easing}`;
  });
  requestAnimationFrame(() => {
    stepsRing.style.strokeDashoffset = String(stepsTarget);
    caloriesRing.style.strokeDashoffset = String(calTarget);
    activeRing.style.strokeDashoffset = String(activeTarget);
  });
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
  // Home cards
  document.getElementById('sleepStatCard')?.addEventListener('click', () => navigateToScreen('sleepScreen'));
  document.getElementById('activityStatCard')?.addEventListener('click', () => navigateToScreen('activityScreen'));
  document.getElementById('eventsCard')?.addEventListener('click', () => navigateToScreen('alarmScreen'));
  document.getElementById('bandCard')?.addEventListener('click', () => navigateToScreen('deviceScreen'));
  
  // Add buttons
  document.getElementById('addEventBtn')?.addEventListener('click', (e) => { e.stopPropagation(); showAddEventModal(); });
  document.getElementById('quickAlarmsBtns')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-alarm-btn');
    if (!btn) return;
    e.stopPropagation();
    const offset = parseInt(btn.getAttribute('data-offset'), 10);
    setQuickAlarm(offset);
  });
  document.getElementById('addAlarmBtn')?.addEventListener('click', showAddAlarmModal);
  document.getElementById('addRoutineStepBtn')?.addEventListener('click', showAddRoutineModal);
  
  // Settings items
  document.getElementById('deviceCard')?.addEventListener('click', () => navigateToScreen('deviceScreen'));
  document.getElementById('wakeRoutineItem')?.addEventListener('click', () => navigateToScreen('routineScreen'));
  document.getElementById('googleHomeItem')?.addEventListener('click', () => toggleSmartHomeConnection('google'));
  document.getElementById('alexaItem')?.addEventListener('click', () => toggleSmartHomeConnection('alexa'));
  
  // Sleep screen
  document.getElementById('idealBedtime')?.addEventListener('click', () => showEditModal('idealBedtime', 'Ideal Bedtime', state.sleep.idealBedtime));
  document.getElementById('useIdealBtn')?.addEventListener('click', useIdealBedtime);
  document.getElementById('keepCurrentBtn')?.addEventListener('click', keepCurrentBedtime);
  
  // Sleep stat items
  document.querySelectorAll('.sleep-stat-item[data-edit]').forEach(item => {
    item.addEventListener('click', () => {
      const field = item.getAttribute('data-edit');
      const value = state.sleep[field];
      showEditModal(field, item.querySelector('.stat-lbl').textContent, value);
    });
  });
  
  // Toggles
  setupToggleListeners();
  
  // Device disconnect
  document.getElementById('disconnectDeviceBtn')?.addEventListener('click', disconnectDevice);
}

function setupToggleListeners() {
  const toggleMappings = {
    'dndToggle': 'dnd',
    'airplaneToggle': 'airplane',
    'filterCallsToggle': 'filterCalls',
    'autoLearnToggle': 'autoLearn',
    'validateEventsToggle': 'validateEvents',
    'contextualAlarmToggle': 'contextualAlarm',
    'progressiveVolumeToggle': 'progressiveVolume',
    'microVariationsToggle': 'microVariations',
    'earlyWakeToggle': 'earlyWakeDetection',
    'eventValidationToggle': 'validateEvents',
    'routineEnabledToggle': 'routineEnabled'
  };
  
  Object.entries(toggleMappings).forEach(([elementId, stateKey]) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.addEventListener('change', function() {
        state.settings[stateKey] = this.checked;
        showToast(`${stateKey} ${this.checked ? 'enabled' : 'disabled'}`);
      });
    }
  });
}

// ==================== MODAL ====================
function initModal() {
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('modalCancel')?.addEventListener('click', closeModal);
  document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
}

function showModal(title, content, onSave) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalContent').innerHTML = content;
  document.getElementById('modalOverlay').classList.add('active');
  
  const saveBtn = document.getElementById('modalSave');
  saveBtn.onclick = () => {
    onSave();
    closeModal();
  };
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

// ==================== EVENTS ====================
function showAddEventModal() {
  const content = `
    <div class="form-group">
      <label class="form-label">Event Name</label>
      <input type="text" class="form-input" id="eventNameInput" placeholder="e.g. Team Meeting">
    </div>
    <div class="form-group">
      <label class="form-label">Time</label>
      <input type="time" class="form-input" id="eventTimeInput" value="09:00">
    </div>
  `;
  
  showModal('Add Event', content, () => {
    const name = document.getElementById('eventNameInput').value.trim();
    const time = document.getElementById('eventTimeInput').value;
    
    if (name && time) {
      const newEvent = {
        id: Date.now(),
        name,
        time,
        isNext: state.events.length === 0
      };
      state.events.push(newEvent);
      state.events.sort((a, b) => a.time.localeCompare(b.time));
      updateNextEvent();
      renderEvents();
      showToast('Event added');
    }
  });
}

function deleteEvent(id) {
  state.events = state.events.filter(e => e.id !== id);
  updateNextEvent();
  renderEvents();
  showToast('Event deleted');
}

function updateNextEvent() {
  if (state.events.length > 0) {
    state.events.forEach(e => e.isNext = false);
    state.events[0].isNext = true;
  }
}

// ==================== ALARMS ====================
function showAddAlarmModal() {
  const content = `
    <div class="form-group">
      <label class="form-label">Time</label>
      <input type="time" class="form-input" id="alarmTimeInput" value="07:30">
    </div>
    <div class="form-group">
      <label class="form-label">Label (optional)</label>
      <input type="text" class="form-input" id="alarmLabelInput" placeholder="e.g. Work">
    </div>
    <div class="form-group">
      <label class="form-label">Days</label>
      <select class="form-input" id="alarmDaysInput">
        <option value="Weekdays">Weekdays</option>
        <option value="Weekends">Weekends</option>
        <option value="Every day">Every day</option>
        <option value="Once">Once</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Wake Type</label>
      <select class="form-input" id="alarmTypeInput">
        <option value="dynamic">Dynamic (faster)</option>
        <option value="gentle">Gentle (gradual)</option>
      </select>
    </div>
  `;
  
  showModal('Add Alarm', content, () => {
    const time = document.getElementById('alarmTimeInput').value;
    const label = document.getElementById('alarmLabelInput').value.trim();
    const days = document.getElementById('alarmDaysInput').value;
    const type = document.getElementById('alarmTypeInput').value;
    
    if (time) {
      state.alarms.push({
        id: Date.now(),
        time,
        days,
        label,
        type,
        active: true
      });
      renderAlarms();
      showToast('Alarm added');
    }
  });
}

function editAlarm(id) {
  const alarm = state.alarms.find(a => a.id === id);
  if (!alarm) return;
  
  const content = `
    <div class="form-group">
      <label class="form-label">Time</label>
      <input type="time" class="form-input" id="alarmTimeInput" value="${alarm.time}">
    </div>
    <div class="form-group">
      <label class="form-label">Label</label>
      <input type="text" class="form-input" id="alarmLabelInput" value="${alarm.label}">
    </div>
    <div class="form-group">
      <label class="form-label">Days</label>
      <select class="form-input" id="alarmDaysInput">
        <option value="Weekdays" ${alarm.days === 'Weekdays' ? 'selected' : ''}>Weekdays</option>
        <option value="Weekends" ${alarm.days === 'Weekends' ? 'selected' : ''}>Weekends</option>
        <option value="Every day" ${alarm.days === 'Every day' ? 'selected' : ''}>Every day</option>
        <option value="Once" ${alarm.days === 'Once' ? 'selected' : ''}>Once</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Wake Type</label>
      <select class="form-input" id="alarmTypeInput">
        <option value="dynamic" ${alarm.type === 'dynamic' ? 'selected' : ''}>Dynamic</option>
        <option value="gentle" ${alarm.type === 'gentle' ? 'selected' : ''}>Gentle</option>
      </select>
    </div>
  `;
  
  showModal('Edit Alarm', content, () => {
    alarm.time = document.getElementById('alarmTimeInput').value;
    alarm.label = document.getElementById('alarmLabelInput').value.trim();
    alarm.days = document.getElementById('alarmDaysInput').value;
    alarm.type = document.getElementById('alarmTypeInput').value;
    renderAlarms();
    showToast('Alarm updated');
  });
}

function toggleAlarm(id, active) {
  const alarm = state.alarms.find(a => a.id === id);
  if (alarm) {
    alarm.active = active;
    renderAlarms();
  }
}

function deleteAlarm(id) {
  state.alarms = state.alarms.filter(a => a.id !== id);
  renderAlarms();
  showToast('Alarm deleted');
}

function setQuickAlarm(offsetMinutes) {
  const d = new Date();
  d.setMinutes(d.getMinutes() + offsetMinutes);
  const time = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  state.alarms.push({
    id: Date.now(),
    time,
    days: 'Once',
    label: 'Rápida',
    type: 'dynamic',
    active: true
  });
  renderAlarms();
  showToast('Alarma en ' + offsetMinutes + ' min');
}

// ==================== SOUNDS ====================
function selectSound(id) {
  state.sounds.forEach(s => s.selected = s.id === id);
  renderSounds();
  showToast('Sound changed');
}

// ==================== APPS ====================
function toggleApp(id) {
  const app = state.apps.find(a => a.id === id);
  if (app) {
    app.selected = !app.selected;
    renderApps();
  }
}

function addApp() {
  const content = `
    <div class="form-group">
      <label class="form-label">App Name</label>
      <input type="text" class="form-input" id="appNameInput" placeholder="e.g. Twitter">
    </div>
    <div class="form-group">
      <label class="form-label">Icon</label>
      <select class="form-input" id="appIconInput">
        <option value="chat">Chat</option>
        <option value="music">Music</option>
        <option value="calendar">Calendar</option>
        <option value="cloud">Weather</option>
        <option value="doc">Document</option>
      </select>
    </div>
  `;
  
  showModal('Add App', content, () => {
    const name = document.getElementById('appNameInput').value.trim();
    const icon = document.getElementById('appIconInput').value || 'chat';
    
    if (name) {
      state.apps.push({
        id: Date.now(),
        name,
        icon,
        selected: true
      });
      renderApps();
      showToast('App added');
    }
  });
}

// ==================== ROUTINE ====================
function showAddRoutineModal() {
  const content = `
    <div class="form-group">
      <label class="form-label">Time Offset</label>
      <select class="form-input" id="routineTimeInput">
        <option value="-10 min">-10 min</option>
        <option value="-5 min">-5 min</option>
        <option value="0 min">0 min (alarm)</option>
        <option value="+2 min">+2 min</option>
        <option value="+5 min">+5 min</option>
        <option value="+10 min">+10 min</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Action</label>
      <input type="text" class="form-input" id="routineActionInput" placeholder="e.g. Turn on TV">
    </div>
    <div class="form-group">
      <label class="form-label">Icon</label>
      <select class="form-input" id="routineIconInput">
        <option value="light">Light</option>
        <option value="alarm">Alarm</option>
        <option value="blinds">Blinds</option>
        <option value="coffee">Coffee</option>
        <option value="speaker">Speaker</option>
        <option value="thermo">Thermostat</option>
      </select>
    </div>
  `;
  
  showModal('Add Routine Step', content, () => {
    const time = document.getElementById('routineTimeInput').value;
    const action = document.getElementById('routineActionInput').value.trim();
    const icon = document.getElementById('routineIconInput').value || 'light';
    
    if (action) {
      state.routine.push({ id: Date.now(), time, icon, action });
      state.routine.sort((a, b) => {
        const parseTime = t => parseInt(t.replace(/[^\d-]/g, '')) || 0;
        return parseTime(a.time) - parseTime(b.time);
      });
      renderRoutine();
      showToast('Step added');
    }
  });
}

function deleteRoutineStep(id) {
  state.routine = state.routine.filter(s => s.id !== id);
  renderRoutine();
  showToast('Step deleted');
}

// ==================== SMART DEVICES ====================
function toggleSmartDevice(id) {
  const device = state.availableDevices.find(d => d.id === id);
  if (device) {
    device.selected = !device.selected;
    renderAvailableDevices();
    updateRoutineDevices();
  }
}

function updateRoutineDevices() {
  const selected = state.availableDevices.filter(d => d.selected).map(d => d.name);
  document.getElementById('routineDevices').textContent = selected.slice(0, 3).join(', ') || 'None configured';
}

function toggleSmartHomeConnection(service) {
  if (service === 'google') {
    state.settings.googleHome = !state.settings.googleHome;
    const status = document.getElementById('googleHomeStatus');
    status.textContent = state.settings.googleHome ? 'Connected' : 'Not connected';
    status.classList.toggle('connected', state.settings.googleHome);
  } else if (service === 'alexa') {
    state.settings.alexa = !state.settings.alexa;
    const status = document.getElementById('alexaStatus');
    status.textContent = state.settings.alexa ? 'Connected' : 'Not connected';
    status.classList.toggle('connected', state.settings.alexa);
  }
  showToast(`${service === 'google' ? 'Google Home' : 'Alexa'} ${state.settings[service === 'google' ? 'googleHome' : 'alexa'] ? 'connected' : 'disconnected'}`);
}

// ==================== SLEEP ====================
function showEditModal(field, label, currentValue) {
  const isTime = field.includes('time') || field.includes('Bedtime') || field.includes('bedtime');
  const inputType = isTime ? 'time' : 'text';
  
  const content = `
    <div class="form-group">
      <label class="form-label">${label}</label>
      <input type="${inputType}" class="form-input" id="editInput" value="${currentValue}">
    </div>
  `;
  
  showModal(`Edit ${label}`, content, () => {
    const value = document.getElementById('editInput').value;
    if (field === 'idealBedtime') {
      state.sleep.idealBedtime = value;
      document.getElementById('idealBedtime').textContent = value;
    } else if (state.sleep[field] !== undefined) {
      state.sleep[field] = value;
      updateDisplays();
    }
    showToast(`${label} updated`);
  });
}

function useIdealBedtime() {
  state.sleep.bedtime = state.sleep.idealBedtime;
  updateDisplays();
  showToast('Ideal bedtime applied');
}

function keepCurrentBedtime() {
  showToast('Keeping current schedule');
}

// ==================== DEVICE ====================
function disconnectDevice() {
  if (confirm('Are you sure you want to disconnect your WakeBand?')) {
    state.device.connected = false;
    const statusEl = document.getElementById('deviceStatus');
    const bandStatusEl = document.getElementById('bandStatus');
    if (statusEl) statusEl.textContent = 'Disconnected';
    if (bandStatusEl) bandStatusEl.textContent = 'Not connected';
    showToast('Device disconnected');
    navigateToScreen('settingsScreen');
  }
}

// ==================== UTILITIES ====================
function updateTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const el = document.getElementById('statusTime');
  if (el) el.textContent = `${hours}:${minutes}`;
}

function formatNumber(num) {
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
}

function simulateData() {
  state.activity.currentHR = 65 + Math.floor(Math.random() * 15);
  const hrEl = document.getElementById('currentHR');
  if (hrEl) hrEl.textContent = state.activity.currentHR;
  
  if (Math.random() > 0.7) {
    state.activity.steps += Math.floor(Math.random() * 50);
    const stepsEl = document.getElementById('stepsCount');
    const activityStepsEl = document.getElementById('activitySteps');
    if (stepsEl) stepsEl.textContent = formatNumber(state.activity.steps);
    if (activityStepsEl) activityStepsEl.textContent = state.activity.steps.toLocaleString();
    updateActivityRings();
  }
}

function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    padding: 12px 20px;
    border-radius: 20px;
    font-size: 14px;
    z-index: 300;
    animation: toastIn 0.3s ease;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// Add toast animations
const style = document.createElement('style');
style.textContent = `
  @keyframes toastIn {
    from { opacity: 0; transform: translateX(-50%) translateY(20px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
  @keyframes toastOut {
    from { opacity: 1; transform: translateX(-50%) translateY(0); }
    to { opacity: 0; transform: translateX(-50%) translateY(20px); }
  }
`;
document.head.appendChild(style);

// Expose functions for inline onclick handlers (dynamic content)
window.state = state;
window.navigateToScreen = navigateToScreen;
window.deleteEvent = deleteEvent;
window.deleteAlarm = deleteAlarm;
window.editAlarm = editAlarm;
window.toggleAlarm = toggleAlarm;
window.selectSound = selectSound;
window.toggleApp = toggleApp;
window.addApp = addApp;
window.deleteRoutineStep = deleteRoutineStep;
window.toggleSmartDevice = toggleSmartDevice;
