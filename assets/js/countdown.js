(function(){
  // Battle start: Oct 25 2026, 14:00 Server Time = 16:00 UTC = 19:00 Moscow (UTC+3)
  var target = new Date(Date.UTC(2026, 9, 25, 16, 0, 0)); // Month is 0-indexed (9 = October)
  
  function pad(n){return n<10?'0'+n:n}
  function tick(){
    var diff = target - new Date();
    if(diff <= 0){
      var dEl = document.getElementById('cd-d');
      if (dEl) {
        document.getElementById('cd-d').textContent='00';
        document.getElementById('cd-h').textContent='00';
        document.getElementById('cd-m').textContent='00';
        document.getElementById('cd-s').textContent='00';
      }
      return;
    }
    var d = Math.floor(diff/86400000);
    var h = Math.floor((diff%86400000)/3600000);
    var m = Math.floor((diff%3600000)/60000);
    var s = Math.floor((diff%60000)/1000);
    var dEl = document.getElementById('cd-d');
    if (dEl) {
      document.getElementById('cd-d').textContent=pad(d);
      document.getElementById('cd-h').textContent=pad(h);
      document.getElementById('cd-m').textContent=pad(m);
      document.getElementById('cd-s').textContent=pad(s);
    }
  }
  tick();
  setInterval(tick,1000);

  var legion2Warnings = {
    en: 'WARNING: Legion 2 match time: 12:00 ST',
    tr: 'DİKKAT: Lejyon 2 maç saati: 12:00 ST',
    ru: 'ВНИМАНИЕ: Время матча Легиона 2: 12:00 ST',
    ja: '注意：第2軍団の試合時間：12:00 ST',
    de: 'ACHTUNG: Spielzeit von Legion 2: 12:00 ST',
    es: 'ADVERTENCIA: Hora del partido de la Legión 2: 12:00 ST',
    ko: '주의: 군단 2 경기 시간: 12:00 ST',
    fr: 'ATTENTION : Heure du match de la Légion 2 : 12:00 ST',
    id: 'PERINGATAN: Waktu pertandingan Legiun 2: 12:00 ST',
    ar: 'تنبيه: موعد مباراة الفيلق 2: 12:00 ST',
    th: 'คำเตือน: เวลาแข่งขันของกองทัพที่ 2: 12:00 ST'
  };

  function setLegion2Warning(lang) {
    var warning = document.getElementById('legion2-time-warning');
    if (warning) {
      warning.textContent = '⚠ ' + (legion2Warnings[lang] || legion2Warnings.en);
    }
  }

  // Update DOM to show local time and the Legion 2 schedule warning.
  document.addEventListener('DOMContentLoaded', function() {
    var timerWrap = document.querySelector('.bc-timer-wrap');
    if (timerWrap) {
      var warning = document.createElement('div');
      warning.id = 'legion2-time-warning';
      warning.setAttribute('role', 'alert');
      warning.style.cssText = 'max-width:720px;margin:12px auto 0;padding:10px 14px;border:1px solid rgba(251,191,36,.55);border-radius:8px;background:rgba(251,191,36,.1);color:#fbbf24;font-family:Outfit,sans-serif;font-size:clamp(.85rem,2.5vw,1rem);font-weight:700;line-height:1.4;text-align:center;box-shadow:0 0 18px rgba(251,191,36,.08)';
      timerWrap.appendChild(warning);

      var activeButton = document.querySelector('.lbtn.on');
      setLegion2Warning(activeButton ? activeButton.getAttribute('data-l') : 'en');
      document.querySelectorAll('.lbtn').forEach(function(button) {
        button.addEventListener('click', function() {
          setLegion2Warning(button.getAttribute('data-l'));
        });
      });
    }

    var options = { hour: '2-digit', minute:'2-digit', hour12: false };
    var localTimeStr = target.toLocaleTimeString([], options);
    
    // Include the local date when the time-zone conversion moves the event to another day.
    // target.getDate() returns the day of the month in the visitor's local time.
    if (target.getDate() !== 25) {
      localTimeStr = target.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
    }

    var localEl = document.getElementById('local-time-display');
    if (localEl) {
      localEl.textContent = localTimeStr;
      // Adjust font size if it's long (date included)
      if (localTimeStr.length > 5) {
        localEl.style.fontSize = '1.6rem';
      }
    }

    // Add GMT offset to the label for 100% clarity
    var offset = -target.getTimezoneOffset();
    var diffH = Math.floor(Math.abs(offset) / 60);
    var diffM = Math.abs(offset) % 60;
    var tzStr = (offset >= 0 ? '+' : '-') + diffH + (diffM > 0 ? ':' + pad(diffM) : '');
    
    var localWrap = document.getElementById('local-block-wrap');
    if (localWrap) {
      var label = localWrap.querySelector('.bc-tz');
      if (label) {
        label.textContent += ' (GMT' + tzStr + ')';
      }
    }
  });
})();
