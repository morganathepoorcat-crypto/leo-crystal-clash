(function () {
  'use strict';

  var translations = {
    en: { title: 'Enemy Analysis — Top 25 Players by Power', desc: 'Top 25 players from [5cs] StarSeekers (#359), ranked by Hero Power.', player: 'Enemy Player', total: 'Total Power', hero: 'Hero Power', fc: 'Prison Level' },
    tr: { title: 'Düşman Analizi — Güce Göre İlk 25 Oyuncu', desc: '[5cs] StarSeekers (#359) ittifakının Kahraman Gücüne göre sıralanmış en güçlü 25 oyuncusu.', player: 'Düşman Oyuncu', total: 'Toplam Güç', hero: 'Kahraman Gücü', fc: 'Hapishane Seviyesi' },
    ru: { title: 'Анализ противника — 25 сильнейших игроков', desc: '25 сильнейших игроков [5cs] StarSeekers (#359), отсортированных по силе героев.', player: 'Игрок противника', total: 'Общая мощь', hero: 'Сила героев', fc: 'Уровень тюрьмы' },
    ja: { title: '敵分析 — 戦力上位25名', desc: '[5cs] StarSeekers（#359）の上位25名を英雄戦力順に表示。', player: '敵プレイヤー', total: '総戦力', hero: '英雄戦力', fc: '監獄レベル' },
    de: { title: 'Gegneranalyse — Top 25 Spieler nach Stärke', desc: 'Die 25 stärksten Spieler von [5cs] StarSeekers (#359), sortiert nach Heldenmacht.', player: 'Gegnerischer Spieler', total: 'Gesamtmacht', hero: 'Heldenmacht', fc: 'Gefängnisstufe' },
    es: { title: 'Análisis del enemigo — 25 jugadores más fuertes', desc: 'Los 25 jugadores más fuertes de [5cs] StarSeekers (#359), ordenados por poder de héroes.', player: 'Jugador enemigo', total: 'Poder total', hero: 'Poder de héroes', fc: 'Nivel de prisión' },
    ko: { title: '적 분석 — 전투력 상위 25명', desc: '[5cs] StarSeekers (#359)의 상위 25명을 영웅 전투력순으로 정렬했습니다.', player: '적 플레이어', total: '총 전투력', hero: '영웅 전투력', fc: '감옥 레벨' },
    fr: { title: 'Analyse ennemie — 25 joueurs les plus puissants', desc: 'Les 25 joueurs les plus puissants de [5cs] StarSeekers (#359), classés par puissance des héros.', player: 'Joueur ennemi', total: 'Puissance totale', hero: 'Puissance des héros', fc: 'Niveau de prison' },
    id: { title: 'Analisis Musuh — 25 Pemain Terkuat', desc: '25 pemain terkuat dari [5cs] StarSeekers (#359), diurutkan berdasarkan Kekuatan Hero.', player: 'Pemain Musuh', total: 'Kekuatan Total', hero: 'Kekuatan Hero', fc: 'Level Penjara' },
    ar: { title: 'تحليل العدو — أقوى 25 لاعبًا', desc: 'أقوى 25 لاعبًا من [5cs] StarSeekers (#359)، مرتبين حسب قوة الأبطال.', player: 'لاعب العدو', total: 'القوة الإجمالية', hero: 'قوة الأبطال', fc: 'مستوى السجن' },
    th: { title: 'วิเคราะห์ศัตรู — 25 ผู้เล่นที่แข็งแกร่งที่สุด', desc: '25 ผู้เล่นที่แข็งแกร่งที่สุดจาก [5cs] StarSeekers (#359) เรียงตามพลังฮีโร่', player: 'ผู้เล่นฝ่ายศัตรู', total: 'พลังรวม', hero: 'พลังฮีโร่', fc: 'ระดับเรือนจำ' }
  };

  var enemyRows = [];

  function parseCsv(text) {
    var lines = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
    var headers = lines.shift().split(',');
    return lines.map(function (line) {
      var values = line.split(',');
      var row = {};
      headers.forEach(function (header, index) {
        row[header.trim()] = (values[index] || '').trim();
      });
      return row;
    });
  }

  function heroPowerNumber(value) {
    if (!value || value === '—') return 0;
    return Number(value.replace(/[ .]/g, '')) || 0;
  }

  function formatHeroPower(value) {
    var power = heroPowerNumber(value);
    return power ? power.toLocaleString('en-US') : '—';
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function enemyTable() {
    var tab = document.getElementById('tab-enemy');
    return tab ? tab.querySelector('.lr table.lr-tbl') : null;
  }

  function updateText(lang) {
    var text = translations[lang] || translations.en;
    if (typeof T !== 'undefined') {
      if (!T[lang]) T[lang] = {};
      T[lang].enemyTitle = text.title;
      T[lang].enemyDesc = text.desc;
    }
    document.querySelectorAll('[data-t="enemyTitle"]').forEach(function (element) {
      element.textContent = text.title;
    });
    document.querySelectorAll('[data-t="enemyDesc"]').forEach(function (element) {
      element.textContent = text.desc;
    });
  }

  function render(lang) {
    var text = translations[lang] || translations.en;
    var table = enemyTable();
    updateText(lang);
    if (!table || !enemyRows.length) return;

    table.querySelector('thead').innerHTML = '<tr>' +
      '<th>#</th>' +
      '<th>' + text.player + '</th>' +
      '<th>' + text.total + '</th>' +
      '<th>' + text.hero + '</th>' +
      '<th>' + text.fc + '</th>' +
    '</tr>';

    table.querySelector('tbody').innerHTML = enemyRows.map(function (row, index) {
      var topClass = index < 5 ? ' top' : '';
      var nameStyle = index < 5 ? ' style="color:#ef4444;font-weight:900"' : '';
      return '<tr>' +
        '<td><span class="lr-rank-num' + topClass + '">' + (index + 1) + '</span></td>' +
        '<td><span class="lr-name"' + nameStyle + '>' + escapeHtml(row.Warden) + '</span></td>' +
        '<td><span class="lr-power">' + escapeHtml(row['Total Power']) + '</span></td>' +
        '<td><span class="lr-power" style="color:var(--gold)">' + formatHeroPower(row['Heroes Power']) + '</span></td>' +
        '<td><span class="lr-role-assign" style="color:var(--t3)">' + escapeHtml(row.FC) + '</span></td>' +
      '</tr>';
    }).join('');
  }

  var activeButton = document.querySelector('.lbtn.on');
  updateText(activeButton ? activeButton.getAttribute('data-l') : 'en');

  fetch('assets/data/enemy.csv?v=20261025').then(function (response) {
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.text();
  }).then(function (text) {
    enemyRows = parseCsv(text).sort(function (a, b) {
      return heroPowerNumber(b['Heroes Power']) - heroPowerNumber(a['Heroes Power']);
    });
    var active = document.querySelector('.lbtn.on');
    render(active ? active.getAttribute('data-l') : 'en');
  }).catch(function (error) {
    console.error('Unable to load enemy roster:', error);
  });

  document.querySelectorAll('.lbtn').forEach(function (button) {
    button.addEventListener('click', function () {
      render(button.getAttribute('data-l'));
    });
  });
})();
