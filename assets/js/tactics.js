var currentLang = 'en';
var rfCurStep = 1;
var rfAutoInterval = null;

function setTacticsL(lang) {
  currentLang = lang;
  var d = (typeof T !== 'undefined' && T[lang]) ? T[lang] : null;
  if (!d) return;

  // Render Tactics Grid
  var tGridContainer = document.getElementById('tacticsGridContainer');
  if (tGridContainer && d.tacticsList) {
    tGridContainer.innerHTML = d.tacticsList.map(function(t) {
      return '<div class="t-card">' +
               '<div class="t-icon">' + t.icon + '</div>' +
               '<div class="t-content">' +
                 '<h4>' + t.title + '</h4>' +
                 '<p>' + t.desc + '</p>' +
               '</div>' +
             '</div>';
    }).join('');
  }

  // Update Reinforcement explanation text if step is active
  updateRfExplText();
}

function showBuildingOverlay(bldKey) {
  var d = (typeof T !== 'undefined' && T[currentLang]) ? T[currentLang] : null;
  if (!d || !d.buildings || !d.buildings[bldKey]) return;
  
  var bld = d.buildings[bldKey];
  var overlay = document.getElementById('mo-overlay');
  var mapWrap = document.querySelector('.mg-map-wrap');
  
  // Basic Info
  document.getElementById('mo-title').innerText = bld.title;
  document.getElementById('mo-income').innerText = bld.income;
  document.getElementById('mo-desc').innerText = bld.desc;
  
  // Extra Stats
  document.getElementById('mo-val-phase').innerText = bld.phase || '-';
  document.getElementById('mo-val-fc').innerText = bld.fc || '-';
  document.getElementById('mo-val-hold').innerText = bld.hold || '-';
  document.getElementById('mo-val-bonus').innerText = bld.bonus || '-';
  
  // Update Labels (Translations)
  if (d.labelPhase) document.getElementById('mo-lbl-phase').innerText = d.labelPhase;
  if (d.labelFC) document.getElementById('mo-lbl-fc').innerText = d.labelFC;
  if (d.labelHold) document.getElementById('mo-lbl-hold').innerText = d.labelHold;
  
  if (overlay) overlay.classList.add('active');
  if (mapWrap) mapWrap.classList.add('has-overlay');
}

function hideBuildingOverlay() {
  var overlay = document.getElementById('mo-overlay');
  var mapWrap = document.querySelector('.mg-map-wrap');
  if (overlay) overlay.classList.remove('active');
  if (mapWrap) mapWrap.classList.remove('has-overlay');
}

/* ═══ REINFORCEMENT ANIMATION CONTROLLER ═══ */
function setRfStep(step) {
  rfCurStep = step;
  var stage = document.getElementById('rfStage');
  if (stage) stage.setAttribute('data-step', step);

  for (var i = 1; i <= 3; i++) {
    var btn = document.getElementById('rfBtn' + i);
    if (btn) btn.classList.toggle('active', i === step);
  }

  updateRfExplText();
}

function updateRfExplText() {
  var expl = document.getElementById('rfExplText');
  var icon = document.getElementById('rfExplIcon');
  if (!expl) return;

  var d = (typeof T !== 'undefined' && T[currentLang]) ? T[currentLang] : (typeof T !== 'undefined' ? T['en'] : null);

  if (rfCurStep === 1) {
    if (icon) icon.innerHTML = '⚡';
    expl.innerHTML = (d && d.rfStep1Expl) ? d.rfStep1Expl : '<strong>Step 1: Simultaneous Teleport</strong> — All 3 assigned combatants teleport immediately in close formation near the designated building.';
  } else if (rfCurStep === 2) {
    if (icon) icon.innerHTML = '🛡️';
    expl.innerHTML = (d && d.rfStep2Expl) ? d.rfStep2Expl : '<strong>Step 2 (CRITICAL): 3-Way Mutual Reinforcements</strong> — Before attacking, every player sends defensive marches to BOTH teammates (Neil ⇄ Maxi, Neil ⇄ Natalia, Maxi ⇄ Natalia). Mutual reinforcement locks in total garrison shield protection so nobody can be individually sniped!';
  } else if (rfCurStep === 3) {
    if (icon) icon.innerHTML = '⚔️';
    expl.innerHTML = (d && d.rfStep3Expl) ? d.rfStep3Expl : '<strong>Step 3: Coordinated Assault</strong> — With all bases fully reinforced and protected, all 3 players launch simultaneous attacks to overpower the garrison and secure the building!';
  }
}

function startRfAuto() {
  if (rfAutoInterval) clearInterval(rfAutoInterval);
  rfAutoInterval = setInterval(function() {
    var next = (rfCurStep % 3) + 1;
    setRfStep(next);
  }, 4000);
}

function toggleRfAuto() {
  var autoBtn = document.getElementById('rfAutoTxt');
  var d = (typeof T !== 'undefined' && T[currentLang]) ? T[currentLang] : null;

  if (rfAutoInterval) {
    clearInterval(rfAutoInterval);
    rfAutoInterval = null;
    if (autoBtn) autoBtn.innerText = (currentLang === 'tr' ? 'Otomatik Oynat: KAPALI' : 'Auto-Play: OFF');
    var b = document.getElementById('rfBtnAuto');
    if (b) b.style.opacity = '0.6';
  } else {
    startRfAuto();
    if (autoBtn) autoBtn.innerText = (d && d.rfAutoBtn) ? d.rfAutoBtn : 'Auto-Play: ON';
    var b = document.getElementById('rfBtnAuto');
    if (b) b.style.opacity = '1';
  }
}

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.lbtn').forEach(function(b) {
    b.addEventListener('click', function() {
      setTacticsL(b.dataset.l);
    });
  });

  // Building Click Logic
  document.querySelectorAll('.rm-node').forEach(function(node) {
    node.addEventListener('click', function(e) {
      e.stopPropagation();
      var bldKey = node.getAttribute('data-bld');
      if (bldKey) showBuildingOverlay(bldKey);
    });
  });

  // Close Overlay logic
  var closeBtn = document.getElementById('mo-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      hideBuildingOverlay();
    });
  }

  // Hide on click outside
  document.addEventListener('click', function(e) {
    var overlay = document.getElementById('mo-overlay');
    if (overlay && overlay.classList.contains('active')) {
      if (!overlay.contains(e.target)) {
        hideBuildingOverlay();
      }
    }
  });

  // Initial load
  setTacticsL('en');
  startRfAuto();
});
