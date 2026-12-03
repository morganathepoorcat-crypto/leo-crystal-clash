(function () {
  'use strict';

  var translations = {
    en: {
      daFinalTitle: '⚔ FINAL VERDICT',
      daFinalSub: 'LEO LEADS AT THE TOP — COORDINATION AND OBJECTIVE CONTROL WILL DECIDE',
      daFinalDesc: 'LEO enters the match with a clear Hero Power advantage among the leading players. The top five total 375.7M versus 304.1M for [5cs], an advantage of about 23.5%. ZanoZa (76.0M) is the main enemy threat, but XXMAXIMUSSXX (86.4M), Ivana (81.1M), and Malenia (79.4M) all rank higher. The advantage narrows to 11.1% across the top 10, 6.8% across the top 15, and 3.0% across the top 25, so this is not an easy match. LEO is favored if it avoids isolated attacks on ZanoZa, uses fully coordinated rallies, holds at least one Crystal Ironhold and the Refinement Center, controls Pillbox, and collects shards continuously.',
      daFinalBox1: 'Top 5 Hero Power',
      daFinalBox2: 'Main [5cs] Threat',
      daFinalBox3: 'Top 10 Hero Power',
      daFinalBox4: 'Top 25 Hero Power'
    },
    tr: {
      daFinalTitle: '⚔ NİHAİ KARAR',
      daFinalSub: 'LEO ZİRVEDE ÖNDE — KOORDİNASYON VE HEDEF KONTROLÜ BELİRLEYECEK',
      daFinalDesc: 'LEO maça üst sıralardaki oyuncular arasında belirgin bir Kahraman Gücü avantajıyla giriyor. İlk beşin toplamı LEO için 375,7M, [5cs] için 304,1M; fark yaklaşık %23,5. Ana düşman tehdidi ZanoZa (76,0M), ancak XXMAXIMUSSXX (86,4M), Ivana (81,1M) ve Malenia (79,4M) daha yüksek sırada. Avantaj ilk 10 oyuncuda %11,1’e, ilk 15’te %6,8’e ve ilk 25’te %3,0’a düştüğü için maç kolay değildir. LEO; ZanoZa’ya tekli saldırılardan kaçınır, tam koordineli ralliler kurar, en az bir Kristal Demir Kale ile Arıtma Merkezini tutar, Pillbox’ı kontrol eder ve sürekli parça toplarsa favoridir.',
      daFinalBox1: 'İlk 5 Kahraman Gücü',
      daFinalBox2: 'Ana [5cs] Tehdidi',
      daFinalBox3: 'İlk 10 Kahraman Gücü',
      daFinalBox4: 'İlk 25 Kahraman Gücü'
    },
    ru: {
      daFinalTitle: '⚔ ИТОГОВЫЙ ВЕРДИКТ',
      daFinalSub: 'LEO СИЛЬНЕЕ НА ВЕРШИНЕ — РЕШАТ КООРДИНАЦИЯ И КОНТРОЛЬ ОБЪЕКТОВ',
      daFinalDesc: 'LEO подходит к матчу с заметным преимуществом в силе героев среди ведущих игроков. Первая пятёрка LEO имеет суммарно 375,7 млн против 304,1 млн у [5cs] — преимущество около 23,5%. Главная угроза противника — ZanoZa (76,0 млн), но XXMAXIMUSSXX (86,4 млн), Ivana (81,1 млн) и Malenia (79,4 млн) превосходят его. Разрыв сокращается до 11,1% среди топ-10, 6,8% среди топ-15 и 3,0% среди топ-25, поэтому лёгким матч не будет. LEO является фаворитом, если исключит одиночные атаки на ZanoZa, будет проводить полностью скоординированные сборы, удержит минимум один Кристальный форт и Центр очистки, проконтролирует Pillbox и обеспечит непрерывный сбор осколков.',
      daFinalBox1: 'Сила героев — топ-5',
      daFinalBox2: 'Главная угроза [5cs]',
      daFinalBox3: 'Сила героев — топ-10',
      daFinalBox4: 'Сила героев — топ-25'
    },
    ja: {
      daFinalTitle: '⚔ 最終評価',
      daFinalSub: '上位層はLEOが優勢 — 連携と拠点管理が勝敗を決める',
      daFinalDesc: 'LEOは上位選手の英雄戦力で明確な優位を持って試合に臨みます。上位5名の合計はLEOが375.7M、[5cs]が304.1Mで、約23.5%の優位です。最大の脅威はZanoZa（76.0M）ですが、XXMAXIMUSSXX（86.4M）、Ivana（81.1M）、Malenia（79.4M）が上回ります。ただし差は上位10名で11.1%、上位15名で6.8%、上位25名で3.0%まで縮まるため、簡単な試合ではありません。ZanoZaへの単独攻撃を避け、完全に連携したラリーを行い、少なくとも1つのCrystal IronholdとRefinement Centerを維持し、Pillboxを支配して継続的に欠片を集めれば、LEOが有利です。',
      daFinalBox1: '上位5名の英雄戦力',
      daFinalBox2: '[5cs]最大の脅威',
      daFinalBox3: '上位10名の英雄戦力',
      daFinalBox4: '上位25名の英雄戦力'
    },
    de: {
      daFinalTitle: '⚔ ENDGÜLTIGES URTEIL',
      daFinalSub: 'LEO FÜHRT AN DER SPITZE — KOORDINATION UND OBJEKTKONTROLLE ENTSCHEIDEN',
      daFinalDesc: 'LEO geht mit einem klaren Heldenmacht-Vorteil bei den Spitzenspielern in das Match. Die Top 5 erreichen zusammen 375,7M gegenüber 304,1M bei [5cs], ein Vorteil von rund 23,5%. ZanoZa (76,0M) ist die größte gegnerische Bedrohung, doch XXMAXIMUSSXX (86,4M), Ivana (81,1M) und Malenia (79,4M) liegen darüber. Der Vorteil sinkt bei den Top 10 auf 11,1%, bei den Top 15 auf 6,8% und bei den Top 25 auf 3,0%; das Match wird daher nicht leicht. LEO ist Favorit, wenn Einzelangriffe auf ZanoZa vermieden, vollständig koordinierte Rallyes geführt, mindestens eine Kristallfestung und das Veredelungszentrum gehalten, die Pillbox kontrolliert und durchgehend Splitter gesammelt werden.',
      daFinalBox1: 'Heldenmacht Top 5',
      daFinalBox2: 'Größte [5cs]-Bedrohung',
      daFinalBox3: 'Heldenmacht Top 10',
      daFinalBox4: 'Heldenmacht Top 25'
    },
    es: {
      daFinalTitle: '⚔ VEREDICTO FINAL',
      daFinalSub: 'LEO DOMINA EN LA CIMA — LA COORDINACIÓN Y EL CONTROL DE OBJETIVOS DECIDIRÁN',
      daFinalDesc: 'LEO entra al combate con una clara ventaja de Poder de Héroes entre los jugadores principales. Los cinco mejores suman 375,7M frente a 304,1M de [5cs], una ventaja aproximada del 23,5%. ZanoZa (76,0M) es la principal amenaza enemiga, pero XXMAXIMUSSXX (86,4M), Ivana (81,1M) y Malenia (79,4M) lo superan. La ventaja baja al 11,1% en el top 10, al 6,8% en el top 15 y al 3,0% en el top 25, así que no será un combate fácil. LEO es favorito si evita ataques aislados contra ZanoZa, realiza rallies totalmente coordinados, conserva al menos una Fortaleza de Cristal y el Centro de Refinación, controla Pillbox y recoge fragmentos sin interrupción.',
      daFinalBox1: 'Poder de Héroes — top 5',
      daFinalBox2: 'Principal amenaza [5cs]',
      daFinalBox3: 'Poder de Héroes — top 10',
      daFinalBox4: 'Poder de Héroes — top 25'
    },
    ko: {
      daFinalTitle: '⚔ 최종 평가',
      daFinalSub: '상위권은 LEO 우세 — 협동과 거점 통제가 승부를 결정한다',
      daFinalDesc: 'LEO는 상위 플레이어의 영웅 전투력에서 확실한 우위를 가지고 경기에 들어갑니다. 상위 5명의 합계는 LEO 375.7M, [5cs] 304.1M으로 약 23.5% 우세합니다. 가장 큰 적 위협은 ZanoZa(76.0M)이지만 XXMAXIMUSSXX(86.4M), Ivana(81.1M), Malenia(79.4M)가 모두 더 높습니다. 격차는 상위 10명에서 11.1%, 상위 15명에서 6.8%, 상위 25명에서 3.0%로 줄어들기 때문에 쉬운 경기는 아닙니다. ZanoZa에 대한 단독 공격을 피하고, 완전히 조율된 집결을 사용하며, 최소 하나의 Crystal Ironhold와 Refinement Center를 유지하고, Pillbox를 통제하면서 계속 파편을 수집한다면 LEO가 유리합니다.',
      daFinalBox1: '상위 5명 영웅 전투력',
      daFinalBox2: '[5cs] 최대 위협',
      daFinalBox3: '상위 10명 영웅 전투력',
      daFinalBox4: '상위 25명 영웅 전투력'
    },
    fr: {
      daFinalTitle: '⚔ VERDICT FINAL',
      daFinalSub: 'LEO DOMINE AU SOMMET — COORDINATION ET CONTRÔLE DES OBJECTIFS DÉCIDERONT',
      daFinalDesc: 'LEO aborde le match avec un net avantage de Puissance des héros parmi les meilleurs joueurs. Le top 5 totalise 375,7M contre 304,1M pour [5cs], soit environ 23,5% d’avance. ZanoZa (76,0M) est la principale menace ennemie, mais XXMAXIMUSSXX (86,4M), Ivana (81,1M) et Malenia (79,4M) le dépassent. L’avantage tombe à 11,1% sur le top 10, 6,8% sur le top 15 et 3,0% sur le top 25 : le match ne sera donc pas facile. LEO est favori à condition d’éviter les attaques isolées contre ZanoZa, de lancer des rallies totalement coordonnés, de conserver au moins un Crystal Ironhold et le Refinement Center, de contrôler Pillbox et de collecter les éclats en continu.',
      daFinalBox1: 'Puissance des héros — top 5',
      daFinalBox2: 'Menace principale [5cs]',
      daFinalBox3: 'Puissance des héros — top 10',
      daFinalBox4: 'Puissance des héros — top 25'
    },
    id: {
      daFinalTitle: '⚔ PUTUSAN AKHIR',
      daFinalSub: 'LEO UNGGUL DI PUNCAK — KOORDINASI DAN KONTROL OBJEKTIF MENENTUKAN',
      daFinalDesc: 'LEO memasuki pertandingan dengan keunggulan Kekuatan Hero yang jelas di antara pemain teratas. Total lima besar adalah 375,7M untuk LEO melawan 304,1M untuk [5cs], unggul sekitar 23,5%. Ancaman utama musuh adalah ZanoZa (76,0M), tetapi XXMAXIMUSSXX (86,4M), Ivana (81,1M), dan Malenia (79,4M) semuanya lebih tinggi. Keunggulan menyusut menjadi 11,1% pada 10 besar, 6,8% pada 15 besar, dan 3,0% pada 25 besar, jadi pertandingan ini tidak mudah. LEO diunggulkan jika menghindari serangan tunggal ke ZanoZa, menggunakan reli yang sepenuhnya terkoordinasi, mempertahankan setidaknya satu Crystal Ironhold dan Refinement Center, menguasai Pillbox, serta terus mengumpulkan pecahan.',
      daFinalBox1: 'Kekuatan Hero — 5 besar',
      daFinalBox2: 'Ancaman utama [5cs]',
      daFinalBox3: 'Kekuatan Hero — 10 besar',
      daFinalBox4: 'Kekuatan Hero — 25 besar'
    },
    ar: {
      daFinalTitle: '⚔ الحكم النهائي',
      daFinalSub: 'LEO تتفوق في القمة — التنسيق والسيطرة على الأهداف سيحسمان النتيجة',
      daFinalDesc: 'تدخل LEO المباراة بأفضلية واضحة في قوة الأبطال بين أقوى اللاعبين. يبلغ مجموع أفضل خمسة لاعبين 375.7M لدى LEO مقابل 304.1M لدى [5cs]، أي أفضلية تقارب 23.5%. يمثل ZanoZa بقوة 76.0M التهديد الرئيسي، لكن XXMAXIMUSSXX بقوة 86.4M وIvana بقوة 81.1M وMalenia بقوة 79.4M يتفوقون عليه. تنخفض الأفضلية إلى 11.1% ضمن أفضل 10، و6.8% ضمن أفضل 15، و3.0% ضمن أفضل 25، لذلك لن تكون المباراة سهلة. تكون LEO المرشحة للفوز إذا تجنبت الهجمات الفردية على ZanoZa، واستخدمت حشودًا منسقة بالكامل، وحافظت على Crystal Ironhold واحد على الأقل وRefinement Center، وسيطرت على Pillbox، وواصلت جمع الشظايا.',
      daFinalBox1: 'قوة الأبطال — أفضل 5',
      daFinalBox2: 'تهديد [5cs] الرئيسي',
      daFinalBox3: 'قوة الأبطال — أفضل 10',
      daFinalBox4: 'قوة الأبطال — أفضل 25'
    },
    th: {
      daFinalTitle: '⚔ บทสรุปสุดท้าย',
      daFinalSub: 'LEO เหนือกว่าในกลุ่มผู้นำ — การประสานงานและการคุมเป้าหมายจะตัดสินชัยชนะ',
      daFinalDesc: 'LEO เข้าสู่การแข่งขันด้วยความได้เปรียบด้านพลังฮีโร่อย่างชัดเจนในกลุ่มผู้เล่นระดับสูง ผู้เล่น 5 อันดับแรกของ LEO มีพลังรวม 375.7M เทียบกับ 304.1M ของ [5cs] หรือได้เปรียบประมาณ 23.5% ภัยคุกคามหลักคือ ZanoZa (76.0M) แต่ XXMAXIMUSSXX (86.4M), Ivana (81.1M) และ Malenia (79.4M) สูงกว่า ความได้เปรียบลดลงเหลือ 11.1% ใน 10 อันดับแรก 6.8% ใน 15 อันดับแรก และ 3.0% ใน 25 อันดับแรก ดังนั้นนี่ไม่ใช่งานง่าย LEO เป็นฝ่ายได้เปรียบหากหลีกเลี่ยงการโจมตี ZanoZa แบบเดี่ยว ใช้แรลลี่ที่ประสานงานเต็มรูปแบบ รักษา Crystal Ironhold อย่างน้อยหนึ่งแห่งและ Refinement Center ควบคุม Pillbox และเก็บชิ้นส่วนอย่างต่อเนื่อง',
      daFinalBox1: 'พลังฮีโร่ 5 อันดับแรก',
      daFinalBox2: 'ภัยคุกคามหลักของ [5cs]',
      daFinalBox3: 'พลังฮีโร่ 10 อันดับแรก',
      daFinalBox4: 'พลังฮีโร่ 25 อันดับแรก'
    }
  };

  function apply(lang) {
    var copy = translations[lang] || translations.en;
    if (typeof T !== 'undefined') {
      if (!T[lang]) T[lang] = {};
      Object.keys(copy).forEach(function (key) {
        T[lang][key] = copy[key];
      });
    }
    Object.keys(copy).forEach(function (key) {
      document.querySelectorAll('[data-t="' + key + '"]').forEach(function (element) {
        element.textContent = copy[key];
      });
    });
  }

  var activeButton = document.querySelector('.lbtn.on');
  apply(activeButton ? activeButton.getAttribute('data-l') : 'en');

  document.querySelectorAll('.lbtn').forEach(function (button) {
    button.addEventListener('click', function () {
      apply(button.getAttribute('data-l'));
    });
  });
})();
