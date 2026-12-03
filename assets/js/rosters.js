(function () {
  'use strict';

  var labels = {
    en: { hero: 'Hero Power', total: 'Total Power', war: 'War Power', combat: 'Combatants', reserve: 'Reserves', commander: 'Commander', warrior: 'Warrior', engineer: 'Engineer', captain: 'CAPTAIN', engineerHeader: '🔨 ENGINEERS', reserveHeader: '🔵 RESERVE — Entry after match start', missing: '—' },
    tr: { hero: 'Kahraman Gücü', total: 'Toplam Güç', war: 'Savaş Gücü', combat: 'Savaşçılar', reserve: 'Yedekler', commander: 'Komutan', warrior: 'Savaşçı', engineer: 'Mühendis', captain: 'KAPTAN', engineerHeader: '🔨 MÜHENDİSLER', reserveHeader: '🔵 YEDEKLER — Maç başladıktan sonra giriş', missing: '—' },
    ru: { hero: 'Сила героев', total: 'Общая мощь', war: 'Боевая мощь', combat: 'Участники', reserve: 'Резерв', commander: 'Командир', warrior: 'Воин', engineer: 'Инженер', captain: 'КАПИТАН', engineerHeader: '🔨 ИНЖЕНЕРЫ', reserveHeader: '🔵 РЕЗЕРВ — Вход после начала матча', missing: '—' },
    ja: { hero: '英雄戦力', total: '総戦力', war: '戦争戦力', combat: '戦闘員', reserve: '予備', commander: '司令官', warrior: '戦士', engineer: 'エンジニア', captain: '隊長', engineerHeader: '🔨 エンジニア', reserveHeader: '🔵 予備 — 試合開始後に入場', missing: '—' },
    de: { hero: 'Heldenmacht', total: 'Gesamtmacht', war: 'Kriegsmacht', combat: 'Kämpfer', reserve: 'Reserve', commander: 'Kommandant', warrior: 'Krieger', engineer: 'Ingenieur', captain: 'KAPITÄN', engineerHeader: '🔨 INGENIEURE', reserveHeader: '🔵 RESERVE — Eintritt nach Spielbeginn', missing: '—' },
    es: { hero: 'Poder de héroes', total: 'Poder total', war: 'Poder de guerra', combat: 'Combatientes', reserve: 'Reservas', commander: 'Comandante', warrior: 'Guerrero', engineer: 'Ingeniero', captain: 'CAPITÁN', engineerHeader: '🔨 INGENIEROS', reserveHeader: '🔵 RESERVA — Entrada después del inicio', missing: '—' },
    ko: { hero: '영웅 전투력', total: '총 전투력', war: '전쟁 전투력', combat: '전투원', reserve: '예비 인원', commander: '지휘관', warrior: '전사', engineer: '엔지니어', captain: '대장', engineerHeader: '🔨 엔지니어', reserveHeader: '🔵 예비 인원 — 경기 시작 후 입장', missing: '—' },
    fr: { hero: 'Puissance des héros', total: 'Puissance totale', war: 'Puissance de guerre', combat: 'Combattants', reserve: 'Réserves', commander: 'Commandant', warrior: 'Guerrier', engineer: 'Ingénieur', captain: 'CAPITAINE', engineerHeader: '🔨 INGÉNIEURS', reserveHeader: '🔵 RÉSERVE — Entrée après le début du match', missing: '—' },
    id: { hero: 'Kekuatan Hero', total: 'Kekuatan Total', war: 'Kekuatan Perang', combat: 'Pejuang', reserve: 'Cadangan', commander: 'Komandan', warrior: 'Prajurit', engineer: 'Insinyur', captain: 'KAPTEN', engineerHeader: '🔨 INSINYUR', reserveHeader: '🔵 CADANGAN — Masuk setelah pertandingan dimulai', missing: '—' },
    ar: { hero: 'قوة الأبطال', total: 'القوة الإجمالية', war: 'قوة الحرب', combat: 'المقاتلون', reserve: 'الاحتياط', commander: 'القائد', warrior: 'المحارب', engineer: 'المهندس', captain: 'الكابتن', engineerHeader: '🔨 المهندسون', reserveHeader: '🔵 الاحتياط — الدخول بعد بدء المباراة', missing: '—' },
    th: { hero: 'พลังฮีโร่', total: 'พลังรวม', war: 'พลังสงคราม', combat: 'ผู้เข้ารบ', reserve: 'กองหนุน', commander: 'ผู้บัญชาการ', warrior: 'นักรบ', engineer: 'วิศวกร', captain: 'กัปตัน', engineerHeader: '🔨 วิศวกร', reserveHeader: '🔵 กองหนุน — เข้าหลังการแข่งขันเริ่ม', missing: '—' }
  };

  var phaseCopy = {
    en: { descL1: '{fighters} Commanders and Warriors are assigned by Hero Power; War Power and Total Power break ties. The player with the highest Hero Power in each group is LEAD. {engineers} Engineers do not capture buildings: from 0:00 they spread out to collect Crystal Shards. Be online at the start and immediately march to your assigned target.', descL2: '{fighters} Commanders and Warriors are assigned by Total Power; Hero Power and War Power break ties. The player with the highest Total Power in each group is LEAD. {engineers} Engineers do not capture buildings: from 0:00 they spread out to collect Crystal Shards. Be online at the start and immediately march to your assigned target.', lead: 'LEAD', sweepTitle: '🔨 Crystal Engineers — Sweep Team (DO NOT capture buildings)', sweepDesc: 'Spread out from 0:00 and collect Crystal Shards in separate map sectors.' },
    tr: { descL1: '{fighters} Komutan ve Savaşçı Kahraman Gücüne göre atanır; eşitlikte Savaş Gücü ve Toplam Güç kullanılır. Her grupta Kahraman Gücü en yüksek oyuncu LİDER olur. {engineers} Mühendis bina ele geçirmez; 0:00’dan itibaren Kristal Parçaları toplamak için dağılır. Başlangıçta çevrimiçi olun ve hemen hedefinize yürüyün.', descL2: '{fighters} Komutan ve Savaşçı Toplam Güce göre atanır; eşitlikte Kahraman Gücü ve Savaş Gücü kullanılır. Her grupta Toplam Gücü en yüksek oyuncu LİDER olur. {engineers} Mühendis bina ele geçirmez; 0:00’dan itibaren Kristal Parçaları toplamak için dağılır. Başlangıçta çevrimiçi olun ve hemen hedefinize yürüyün.', lead: 'LİDER', sweepTitle: '🔨 Kristal Mühendisleri — Toplama Ekibi (bina ele geçirmez)', sweepDesc: '0:00’dan itibaren farklı harita bölgelerine dağılıp Kristal Parçaları toplayın.' },
    ru: { descL1: '{fighters} командиров и воинов распределены по Силе героев; при равенстве учитываются Боевая и Общая мощь. Игрок с наибольшей Силой героев в каждой группе назначается ЛИДЕРОМ. {engineers} инженеров не захватывают здания: с 0:00 они расходятся по карте и собирают осколки. Будьте онлайн к началу и немедленно отправляйтесь к назначенной цели.', descL2: '{fighters} командиров и воинов распределены по Общей мощи; при равенстве учитываются Сила героев и Боевая мощь. Игрок с наибольшей Общей мощью в каждой группе назначается ЛИДЕРОМ. {engineers} инженеров не захватывают здания: с 0:00 они расходятся по карте и собирают осколки. Будьте онлайн к началу и немедленно отправляйтесь к назначенной цели.', lead: 'ЛИДЕР', sweepTitle: '🔨 Кристальные инженеры — группа зачистки (НЕ захватывать здания)', sweepDesc: 'С 0:00 разойтись по разным секторам карты и собирать кристальные осколки.' },
    ja: { descL1: '司令官と戦士{fighters}名を英雄戦力順に配置し、同値の場合は戦争戦力と総戦力で決定します。各グループで英雄戦力が最も高いプレイヤーがリーダーです。エンジニア{engineers}名は建物を占領せず、0:00から各区域でクリスタル破片を回収します。開始時にオンラインで、直ちに指定目標へ進軍してください。', descL2: '司令官と戦士{fighters}名を総戦力順に配置し、同値の場合は英雄戦力と戦争戦力で決定します。各グループで総戦力が最も高いプレイヤーがリーダーです。エンジニア{engineers}名は建物を占領せず、0:00から各区域でクリスタル破片を回収します。開始時にオンラインで、直ちに指定目標へ進軍してください。', lead: 'リーダー', sweepTitle: '🔨 クリスタルエンジニア — 回収隊（建物を占領しない）', sweepDesc: '0:00から別々の区域へ展開し、クリスタル破片を回収します。' },
    de: { descL1: '{fighters} Kommandanten und Krieger werden nach Heldenmacht zugeteilt; bei Gleichstand entscheiden Kriegsmacht und Gesamtmacht. Der Spieler mit der höchsten Heldenmacht jeder Gruppe übernimmt die LEITUNG. {engineers} Ingenieure erobern keine Gebäude, sondern sammeln ab 0:00 Kristallsplitter. Seid zum Start online und marschiert sofort zum Ziel.', descL2: '{fighters} Kommandanten und Krieger werden nach Gesamtmacht zugeteilt; bei Gleichstand entscheiden Heldenmacht und Kriegsmacht. Der Spieler mit der höchsten Gesamtmacht jeder Gruppe übernimmt die LEITUNG. {engineers} Ingenieure erobern keine Gebäude, sondern sammeln ab 0:00 Kristallsplitter. Seid zum Start online und marschiert sofort zum Ziel.', lead: 'LEITUNG', sweepTitle: '🔨 Kristall-Ingenieure — Sammelteam (keine Gebäude erobern)', sweepDesc: 'Ab 0:00 auf verschiedene Kartensektoren verteilen und Kristallsplitter sammeln.' },
    es: { descL1: '{fighters} comandantes y guerreros se asignan por Poder de héroes; Poder de guerra y Poder total desempatan. El jugador con mayor Poder de héroes de cada grupo será LÍDER. {engineers} ingenieros no capturan edificios: desde 0:00 se dispersan para recoger fragmentos. Conéctate al inicio y marcha de inmediato a tu objetivo.', descL2: '{fighters} comandantes y guerreros se asignan por Poder total; Poder de héroes y Poder de guerra desempatan. El jugador con mayor Poder total de cada grupo será LÍDER. {engineers} ingenieros no capturan edificios: desde 0:00 se dispersan para recoger fragmentos. Conéctate al inicio y marcha de inmediato a tu objetivo.', lead: 'LÍDER', sweepTitle: '🔨 Ingenieros de cristal — Equipo de recolección (NO capturar edificios)', sweepDesc: 'Desde 0:00, repartirse por sectores distintos y recoger fragmentos de cristal.' },
    ko: { descL1: '지휘관과 전사 {fighters}명은 영웅 전투력순으로 배정하며, 동률이면 전쟁 전투력과 총 전투력으로 결정합니다. 각 조에서 영웅 전투력이 가장 높은 플레이어가 리더입니다. 엔지니어 {engineers}명은 건물을 점령하지 않고 0:00부터 흩어져 크리스탈 조각을 수집합니다. 시작 전에 접속하여 즉시 지정 목표로 이동하세요.', descL2: '지휘관과 전사 {fighters}명은 총 전투력순으로 배정하며, 동률이면 영웅 전투력과 전쟁 전투력으로 결정합니다. 각 조에서 총 전투력이 가장 높은 플레이어가 리더입니다. 엔지니어 {engineers}명은 건물을 점령하지 않고 0:00부터 흩어져 크리스탈 조각을 수집합니다. 시작 전에 접속하여 즉시 지정 목표로 이동하세요.', lead: '리더', sweepTitle: '🔨 크리스탈 엔지니어 — 수집팀 (건물 점령 금지)', sweepDesc: '0:00부터 서로 다른 구역으로 흩어져 크리스탈 조각을 수집합니다.' },
    fr: { descL1: '{fighters} commandants et guerriers sont assignés selon la Puissance des héros ; la Puissance de guerre et la Puissance totale départagent les égalités. Le joueur ayant la plus forte Puissance des héros de chaque groupe devient CHEF. {engineers} ingénieurs ne capturent pas de bâtiments : dès 0:00, ils collectent les éclats. Soyez en ligne au départ et marchez immédiatement vers votre cible.', descL2: '{fighters} commandants et guerriers sont assignés selon la Puissance totale ; la Puissance des héros et la Puissance de guerre départagent les égalités. Le joueur ayant la plus forte Puissance totale de chaque groupe devient CHEF. {engineers} ingénieurs ne capturent pas de bâtiments : dès 0:00, ils collectent les éclats. Soyez en ligne au départ et marchez immédiatement vers votre cible.', lead: 'CHEF', sweepTitle: '🔨 Ingénieurs de cristal — Équipe de collecte (ne pas capturer)', sweepDesc: 'Dès 0:00, se répartir dans différents secteurs et collecter les éclats de cristal.' },
    id: { descL1: '{fighters} Komandan dan Prajurit ditugaskan berdasarkan Kekuatan Hero; Kekuatan Perang dan Kekuatan Total menjadi penentu jika sama. Pemain dengan Kekuatan Hero tertinggi di setiap grup menjadi PEMIMPIN. {engineers} Insinyur tidak merebut bangunan; sejak 0:00 mereka menyebar mengumpulkan Pecahan Kristal. Online saat mulai dan segera bergerak ke target.', descL2: '{fighters} Komandan dan Prajurit ditugaskan berdasarkan Kekuatan Total; Kekuatan Hero dan Kekuatan Perang menjadi penentu jika sama. Pemain dengan Kekuatan Total tertinggi di setiap grup menjadi PEMIMPIN. {engineers} Insinyur tidak merebut bangunan; sejak 0:00 mereka menyebar mengumpulkan Pecahan Kristal. Online saat mulai dan segera bergerak ke target.', lead: 'PEMIMPIN', sweepTitle: '🔨 Insinyur Kristal — Tim Penyapu (JANGAN rebut bangunan)', sweepDesc: 'Mulai 0:00, menyebar ke sektor berbeda dan kumpulkan Pecahan Kristal.' },
    ar: { descL1: 'تم تعيين {fighters} من القادة والمحاربين حسب قوة الأبطال؛ وعند التعادل تُستخدم قوة الحرب والقوة الإجمالية. يصبح صاحب أعلى قوة أبطال في كل مجموعة هو القائد. لا يستولي المهندسون وعددهم {engineers} على المباني؛ بل ينتشرون منذ 0:00 لجمع شظايا الكريستال. كن متصلاً عند البداية وتحرك فورًا إلى هدفك.', descL2: 'تم تعيين {fighters} من القادة والمحاربين حسب القوة الإجمالية؛ وعند التعادل تُستخدم قوة الأبطال وقوة الحرب. يصبح صاحب أعلى قوة إجمالية في كل مجموعة هو القائد. لا يستولي المهندسون وعددهم {engineers} على المباني؛ بل ينتشرون منذ 0:00 لجمع شظايا الكريستال. كن متصلاً عند البداية وتحرك فورًا إلى هدفك.', lead: 'القائد', sweepTitle: '🔨 مهندسو الكريستال — فريق الجمع (لا تستولوا على المباني)', sweepDesc: 'انتشروا منذ 0:00 في قطاعات مختلفة واجمعوا شظايا الكريستال.' },
    th: { descL1: 'ผู้บัญชาการและนักรบ {fighters} คนถูกจัดตามพลังฮีโร่ หากเท่ากันใช้พลังสงครามและพลังรวมตัดสิน ผู้เล่นที่มีพลังฮีโร่สูงสุดในแต่ละกลุ่มเป็นผู้นำ วิศวกร {engineers} คนไม่ยึดอาคาร แต่กระจายเก็บเศษคริสตัลตั้งแต่ 0:00 ออนไลน์ให้พร้อมและเดินทัพไปยังเป้าหมายทันที', descL2: 'ผู้บัญชาการและนักรบ {fighters} คนถูกจัดตามพลังรวม หากเท่ากันใช้พลังฮีโร่และพลังสงครามตัดสิน ผู้เล่นที่มีพลังรวมสูงสุดในแต่ละกลุ่มเป็นผู้นำ วิศวกร {engineers} คนไม่ยึดอาคาร แต่กระจายเก็บเศษคริสตัลตั้งแต่ 0:00 ออนไลน์ให้พร้อมและเดินทัพไปยังเป้าหมายทันที', lead: 'ผู้นำ', sweepTitle: '🔨 วิศวกรคริสตัล — ทีมเก็บกวาด (ห้ามยึดอาคาร)', sweepDesc: 'ตั้งแต่ 0:00 ให้แยกไปคนละพื้นที่และเก็บเศษคริสตัล' }
  };

  Object.keys(phaseCopy).forEach(function (lang) {
    phaseCopy[lang].descWar = {
      en: '{fighters} Commanders and Warriors are assigned by War Power; Hero Power and Total Power break ties. The player with the highest War Power in each group is LEAD. {engineers} Engineers do not capture buildings: from 0:00 they spread out to collect Crystal Shards. Be online at the start and immediately march to your assigned target.',
      tr: '{fighters} Komutan ve Savaşçı Savaş Gücüne göre atanır; eşitlikte Kahraman Gücü ve Toplam Güç kullanılır. Her grupta Savaş Gücü en yüksek oyuncu LİDER olur. {engineers} Mühendis bina ele geçirmez; 0:00’dan itibaren Kristal Parçaları toplamak için dağılır. Başlangıçta çevrimiçi olun ve hemen hedefinize yürüyün.',
      ru: '{fighters} Командиры и воины распределены по Боевой мощи; при равенстве учитываются Мощь героев и Общая мощь. Игрок с наибольшей Боевой мощью в каждой группе получает метку ЛИДЕР. {engineers} Инженеры не захватывают здания: с 0:00 они расходятся по карте и собирают осколки кристаллов. Будьте онлайн к началу и сразу отправляйтесь к назначенной цели.',
      ja: '{fighters} 名の司令官と戦士は戦闘力順に配置され、同値の場合は英雄パワー、総合パワーの順で決定します。各グループで戦闘力が最も高いプレイヤーがリーダーです。{engineers} 名のエンジニアは建物を占領せず、0:00から分散してクリスタルの欠片を回収します。開始時にオンラインになり、直ちに指定目標へ進軍してください。',
      de: '{fighters} Kommandanten und Krieger werden nach Kriegsmacht zugeteilt; bei Gleichstand entscheiden Heldenmacht und Gesamtmacht. Der Spieler mit der höchsten Kriegsmacht jeder Gruppe übernimmt die LEITUNG. {engineers} Ingenieure erobern keine Gebäude, sondern sammeln ab 0:00 Kristallsplitter. Seid zum Start online und marschiert sofort zum Ziel.',
      es: '{fighters} comandantes y guerreros se asignan por Poder de guerra; Poder de héroes y Poder total desempatan. El jugador con mayor Poder de guerra de cada grupo será LÍDER. {engineers} ingenieros no capturan edificios: desde 0:00 se dispersan para recoger fragmentos. Conéctate al inicio y marcha de inmediato a tu objetivo.',
      ko: '{fighters}명의 지휘관과 전사는 전쟁 전투력 순으로 배치하며, 동률이면 영웅 전투력과 총 전투력으로 결정합니다. 각 그룹에서 전쟁 전투력이 가장 높은 플레이어가 리더입니다. {engineers}명의 엔지니어는 건물을 점령하지 않고 0:00부터 흩어져 크리스탈 조각을 수집합니다. 시작 시간에 접속하여 즉시 지정 목표로 이동하세요.',
      fr: '{fighters} commandants et guerriers sont assignés selon la Puissance de guerre ; la Puissance des héros et la Puissance totale départagent les égalités. Le joueur ayant la plus forte Puissance de guerre de chaque groupe devient CHEF. {engineers} ingénieurs ne capturent pas de bâtiments : dès 0:00, ils collectent les éclats. Soyez en ligne au départ et marchez immédiatement vers votre cible.',
      id: '{fighters} Komandan dan Prajurit ditugaskan berdasarkan Kekuatan Perang; Kekuatan Hero dan Kekuatan Total menjadi penentu jika sama. Pemain dengan Kekuatan Perang tertinggi di setiap grup menjadi PEMIMPIN. {engineers} Insinyur tidak merebut bangunan; sejak 0:00 mereka menyebar mengumpulkan Pecahan Kristal. Online saat mulai dan segera bergerak ke target.',
      ar: 'يتم توزيع {fighters} من القادة والمحاربين حسب قوة الحرب؛ وعند التعادل تُستخدم قوة الأبطال ثم القوة الإجمالية. اللاعب صاحب أعلى قوة حرب في كل مجموعة يصبح القائد. لا يستولي {engineers} من المهندسين على المباني؛ بل ينتشرون منذ 0:00 لجمع شظايا الكريستال. كن متصلاً عند البداية وتحرك فوراً إلى هدفك المحدد.',
      th: 'ผู้บัญชาการและนักรบ {fighters} คนถูกจัดตามพลังสงคราม หากเท่ากันจะใช้พลังฮีโร่และพลังรวมตัดสิน ผู้เล่นที่มีพลังสงครามสูงสุดในแต่ละกลุ่มจะเป็นผู้นำ วิศวกร {engineers} คนจะไม่ยึดอาคาร แต่จะแยกกันเก็บเศษคริสตัลตั้งแต่ 0:00 โปรดออนไลน์ตั้งแต่เริ่มและเดินทัพไปยังเป้าหมายทันที'
    }[lang] || phaseCopy.en.descWar;
  });

  var rosterCopy = {
    en: {
      heroSub: 'R5 Strategic Command for [LEO] vs [5cs] StarSeekers (#359)',
      l1Desc: '30 combatants split by power: 6 Commanders / 19 Warriors / 5 Engineers (including the Sweep Captain). 9 reserves assigned as 7 Warriors and 2 Engineers.',
      l2Desc: '30 combatants split by power: 6 Commanders / 19 Warriors / 5 Engineers. 10 reserves assigned as 2 Commanders, 5 Warriors and 3 Engineers.'
    },
    tr: {
      heroSub: '[LEO] ile [5cs] StarSeekers (#359) için R5 Stratejik Komuta',
      l1Desc: 'Güce göre dağıtılmış 30 savaşçı: 6 Komutan / 19 Savaşçı / 5 Mühendis (Süpürme Kaptanı dahil). 9 Yedek: 7 Savaşçı ve 2 Mühendis.',
      l2Desc: 'Güce göre dağıtılmış 30 savaşçı: 6 Komutan / 19 Savaşçı / 5 Mühendis. 10 Yedek: 2 Komutan, 5 Savaşçı ve 3 Mühendis.'
    },
    ru: {
      heroSub: 'Стратегическое командование R5 для [LEO] против [5cs] StarSeekers (#359)',
      l1Desc: '30 бойцов распределены по силе: 6 командиров / 19 воинов / 5 инженеров (включая капитана зачистки). 9 резервистов назначены как 7 воинов и 2 инженера.',
      l2Desc: '30 бойцов распределены по силе: 6 командиров / 19 воинов / 5 инженеров. 10 резервистов назначены как 2 командира, 5 воинов и 3 инженера.'
    },
    ja: {
      heroSub: '[LEO] 対 [5cs] StarSeekers (#359) のR5戦略指揮',
      l1Desc: '戦力順に30名を司令官6名／戦士19名／エンジニア5名（回収隊長を含む）に編成。予備9名は戦士7名とエンジニア2名。',
      l2Desc: '戦力順に30名を司令官6名／戦士19名／エンジニア5名に編成。予備10名は司令官2名、戦士5名、エンジニア3名。'
    },
    de: {
      heroSub: 'Strategisches R5-Kommando für [LEO] gegen [5cs] StarSeekers (#359)',
      l1Desc: '30 Kämpfer nach Stärke verteilt: 6 Kommandanten / 19 Krieger / 5 Ingenieure (einschließlich Räum-Kapitän). 9 Reservisten: 7 Krieger und 2 Ingenieure.',
      l2Desc: '30 Kämpfer nach Stärke verteilt: 6 Kommandanten / 19 Krieger / 5 Ingenieure. 10 Reservisten: 2 Kommandanten, 5 Krieger und 3 Ingenieure.'
    },
    es: {
      heroSub: 'Mando Estratégico R5 para [LEO] contra [5cs] StarSeekers (#359)',
      l1Desc: '30 combatientes distribuidos por poder: 6 comandantes / 19 guerreros / 5 ingenieros (incluido el capitán de barrido). 9 reservas: 7 guerreros y 2 ingenieros.',
      l2Desc: '30 combatientes distribuidos por poder: 6 comandantes / 19 guerreros / 5 ingenieros. 10 reservas: 2 comandantes, 5 guerreros y 3 ingenieros.'
    },
    ko: {
      heroSub: '[LEO] 대 [5cs] StarSeekers (#359) R5 전략 지휘',
      l1Desc: '전투력에 따라 전투원 30명 배정: 지휘관 6명 / 전사 19명 / 엔지니어 5명(수집 대장 포함). 예비 9명: 전사 7명, 엔지니어 2명.',
      l2Desc: '전투력에 따라 전투원 30명 배정: 지휘관 6명 / 전사 19명 / 엔지니어 5명. 예비 10명: 지휘관 2명, 전사 5명, 엔지니어 3명.'
    },
    fr: {
      heroSub: 'Commandement stratégique R5 pour [LEO] contre [5cs] StarSeekers (#359)',
      l1Desc: '30 combattants répartis par puissance : 6 commandants / 19 guerriers / 5 ingénieurs (dont le capitaine de balayage). 9 réservistes : 7 guerriers et 2 ingénieurs.',
      l2Desc: '30 combattants répartis par puissance : 6 commandants / 19 guerriers / 5 ingénieurs. 10 réservistes : 2 commandants, 5 guerriers et 3 ingénieurs.'
    },
    id: {
      heroSub: 'Komando Strategis R5 untuk [LEO] melawan [5cs] StarSeekers (#359)',
      l1Desc: '30 pejuang dibagi berdasarkan kekuatan: 6 Komandan / 19 Prajurit / 5 Insinyur (termasuk Kapten Penyapu). 9 Cadangan: 7 Prajurit dan 2 Insinyur.',
      l2Desc: '30 pejuang dibagi berdasarkan kekuatan: 6 Komandan / 19 Prajurit / 5 Insinyur. 10 Cadangan: 2 Komandan, 5 Prajurit, dan 3 Insinyur.'
    },
    ar: {
      heroSub: 'القيادة الاستراتيجية R5 لـ [LEO] ضد [5cs] StarSeekers (#359)',
      l1Desc: '30 مقاتلًا موزعين حسب القوة: 6 قادة / 19 محاربًا / 5 مهندسين (بما في ذلك كابتن الكنس). 9 احتياطيين: 7 محاربين ومهندسان.',
      l2Desc: '30 مقاتلًا موزعين حسب القوة: 6 قادة / 19 محاربًا / 5 مهندسين. 10 احتياطيين: قائدان و5 محاربين و3 مهندسين.'
    },
    th: {
      heroSub: 'กองบัญชาการยุทธศาสตร์ R5 สำหรับ [LEO] พบ [5cs] StarSeekers (#359)',
      l1Desc: 'นักรบ 30 คนแบ่งตามพลัง: ผู้บัญชาการ 6 / นักรบ 19 / วิศวกร 5 (รวมกัปตันเก็บกวาด) กองหนุน 9 คน: นักรบ 7 และวิศวกร 2',
      l2Desc: 'นักรบ 30 คนแบ่งตามพลัง: ผู้บัญชาการ 6 / นักรบ 19 / วิศวกร 5 กองหนุน 10 คน: ผู้บัญชาการ 2 นักรบ 5 และวิศวกร 3'
    }
  };

  var battlePhaseCopy = {
    en: {
      daPhaseTitle: '🗓 BATTLE PHASE PREDICTION — VICTORY PLAN',
      daP1Title: 'Phase 1 (0:00–15:00) · Opening — Fast Capture and Flank Control',
      daP1Desc: 'XXMAXIMUSSXX and Ivana lead the attack on the opponent-side Crystal Ironhold, while Malenia and Moon secure our-side Ironhold. Natalia, Susbko, and Avl immediately take the Refinement Center for the 50% capture-time reduction. The remaining Warriors take the Energy Hub and four Crystal Prisons. Engineers split into separate sectors and collect shards from 0:00. The goal is to secure both flanks and deny ZanoZa an early breakthrough.',
      daP2Title: 'Phase 2 (15:00–35:00) · Pillbox Battle — Decisive Army Buff',
      daP2Desc: 'At 15:00, XXMAXIMUSSXX leads the push on Pillbox, Ivana provides the main reinforcement, and Malenia remains the mobile reserve. The main [5cs] threat is ZanoZa, supported by Last Dance, Rogue Wolf, Inferno, and EUSE. LEO’s top five hold about 23.5% more combined Hero Power than the enemy top five. Use that advantage through coordinated rallies without abandoning both Ironholds or the Refinement Center.',
      daP3Title: 'Phase 3 (35:00–60:00) · Final Assault — Ironprison and Shards',
      daP3Desc: 'When Ironprison opens, XXMAXIMUSSXX, Ivana, and Malenia coordinate consecutive rallies and center defense. Moon and Natalia reinforce key buildings or join the central fight. Never attack ZanoZa’s garrison with isolated marches: rally together, fill the captured building immediately, and prepare for the counterattack. Engineers collect shards after every major fight and split up for Crystal Depots. Victory requires Pillbox control, coordinated rallies, at least one Ironhold, and continuous shard collection.'
    },
    tr: {
      daPhaseTitle: '🗓 SAVAŞ AŞAMALARI TAHMİNİ — ZAFER PLANI',
      daP1Title: 'Aşama 1 (0:00–15:00) · Açılış — Hızlı İşgal ve Kanat Kontrolü',
      daP1Desc: 'XXMAXIMUSSXX ve Ivana rakip taraftaki Kristal Demir Kale saldırısına liderlik ederken Malenia ve Moon bizim taraftaki kaleyi güvenceye alır. Natalia, Susbko ve Avl, işgal süresini %50 azaltmak için Arıtma Merkezini hemen alır. Kalan Savaşçılar Enerji Merkezini ve dört Kristal Hapishaneyi ele geçirir. Mühendisler 0:00’dan itibaren ayrı bölgelere dağılıp parça toplar. Hedef iki kanadı da tutmak ve ZanoZa’nın erken bir yarma yapmasını engellemektir.',
      daP2Title: 'Aşama 2 (15:00–35:00) · Pillbox Savaşı — Belirleyici Ordu Bonusu',
      daP2Desc: '15:00’te XXMAXIMUSSXX Pillbox taarruzunu yönetir, Ivana ana takviyeyi sağlar ve Malenia hareketli yedek olarak kalır. [5cs] tarafındaki ana tehdit Last Dance, Rogue Wolf, Inferno ve EUSE tarafından desteklenen ZanoZa’dır. LEO’nun en güçlü beşlisinin toplam Kahraman Gücü rakibin en güçlü beşlisinden yaklaşık %23,5 fazladır. Bu üstünlüğü iki Demir Kaleyi ve Arıtma Merkezini boş bırakmadan koordineli rallilerle kullanın.',
      daP3Title: 'Aşama 3 (35:00–60:00) · Son Taarruz — Demir Hapishane ve Parçalar',
      daP3Desc: 'Demir Hapishane açıldığında XXMAXIMUSSXX, Ivana ve Malenia ardışık rallileri ve merkez savunmasını koordine eder. Moon ve Natalia önemli binaları güçlendirir veya merkez savaşına katılır. ZanoZa’nın garnizonuna tekli yürüyüşlerle saldırmayın: birlikte ralli kurun, alınan binayı hemen doldurun ve karşı saldırıya hazırlanın. Mühendisler her büyük savaştan sonra parçaları toplar ve Kristal Depolar için ayrılır. Zafer; Pillbox kontrolü, koordineli ralliler, en az bir Demir Kale ve sürekli parça toplamaya bağlıdır.'
    },
    ru: {
      daPhaseTitle: '🗓 ПРОГНОЗ ФАЗ БИТВЫ — ПЛАН ПОБЕДЫ',
      daP1Title: 'Фаза 1 (0:00–15:00) · Старт — быстрый захват и контроль флангов',
      daP1Desc: 'XXMAXIMUSSXX и Ivana возглавляют захват Цитадели на стороне противника, а Malenia и Moon удерживают нашу Цитадель. Natalia, Susbko и Avl немедленно берут Центр обработки, чтобы сократить время дальнейших захватов на 50%. Остальные воины занимают Энергетический узел и четыре Кристальные тюрьмы. Инженеры расходятся по разным секторам и с 0:00 собирают осколки. Главная задача — закрепиться на обоих флангах и не дать ZanoZa организовать ранний прорыв.',
      daP2Title: 'Фаза 2 (15:00–35:00) · Битва за Дзот — решающее усиление армии',
      daP2Desc: 'В 15:00 XXMAXIMUSSXX возглавляет атаку на Дзот, Ivana обеспечивает основное усиление, а Malenia остаётся мобильным резервом. Главная угроза [5cs] — ZanoZa при поддержке Last Dance, Rogue Wolf, Inferno и EUSE. Пять сильнейших игроков LEO имеют примерно на 23,5% больше суммарной Силы героев, чем пятёрка противника. Это преимущество нужно реализовать через совместные сборы, не оставляя без защиты обе Цитадели и Центр обработки.',
      daP3Title: 'Фаза 3 (35:00–60:00) · Финальный штурм — Железная тюрьма и осколки',
      daP3Desc: 'После открытия Железной тюрьмы XXMAXIMUSSXX, Ivana и Malenia координируют последовательные сборы и защиту центра. Moon и Natalia усиливают ключевые здания или подключаются к центральному бою. Не атакуйте гарнизон ZanoZa одиночными маршами: только общий сбор, немедленное заполнение захваченного здания и подготовка к контратаке. Инженеры собирают осколки после каждого боя и разделяют Кристальные склады. Победа зависит от удержания Дзота, согласованных сборов, сохранения хотя бы одной Цитадели и непрерывного сбора осколков.'
    },
    ja: {
      daPhaseTitle: '🗓 戦闘フェーズ予測 — 勝利プラン',
      daP1Title: 'フェーズ1（0:00–15:00）· 開幕 — 迅速な占領と両翼支配',
      daP1Desc: 'XXMAXIMUSSXXとIvanaが敵側クリスタルアイアンホールドを攻め、MaleniaとMoonが味方側を確保します。Natalia、Susbko、Avlは占領時間を50%短縮するため精錬所を直ちに確保。残る戦士はエネルギーハブと4つのクリスタルプリズンへ向かいます。エンジニアは0:00から別々の区域で破片を回収。両翼を固め、ZanoZaの早期突破を阻止します。',
      daP2Title: 'フェーズ2（15:00–35:00）· ピルボックス戦 — 決定的な全軍強化',
      daP2Desc: '15:00にXXMAXIMUSSXXがピルボックス攻撃を指揮し、Ivanaが主力増援、Maleniaが機動予備となります。[5cs]の最大脅威はLast Dance、Rogue Wolf、Inferno、EUSEが支援するZanoZaです。LEO上位5名の英雄戦力合計は敵上位5名より約23.5%上です。両アイアンホールドと精錬所を無防備にせず、連携ラリーで優位を活かします。',
      daP3Title: 'フェーズ3（35:00–60:00）· 最終攻撃 — アイアンプリズンと破片',
      daP3Desc: 'アイアンプリズン解放後、XXMAXIMUSSXX、Ivana、Maleniaが連続ラリーと中央防衛を調整します。MoonとNataliaは重要施設を増援するか中央戦に参加。ZanoZaの守備隊へ単独進軍せず、合同ラリー、占領直後の増援、反撃準備を徹底します。エンジニアは各戦闘後の破片を回収し、クリスタルデポを分担。勝利にはピルボックス、連携ラリー、最低1つのアイアンホールド、継続的な破片回収が必要です。'
    },
    de: {
      daPhaseTitle: '🗓 KAMPFPHASEN-PROGNOSE — SIEGESPLAN',
      daP1Title: 'Phase 1 (0:00–15:00) · Auftakt — Schnelle Eroberung und Flankenkontrolle',
      daP1Desc: 'XXMAXIMUSSXX und Ivana führen den Angriff auf die gegnerische Kristallfestung, während Malenia und Moon unsere Festung sichern. Natalia, Susbko und Avl nehmen sofort das Veredelungszentrum für 50% kürzere Eroberungszeit. Die übrigen Krieger besetzen Energie-Hub und vier Kristallgefängnisse. Ingenieure verteilen sich ab 0:00 und sammeln Splitter. Ziel ist die Kontrolle beider Flanken und das Verhindern eines frühen Durchbruchs von ZanoZa.',
      daP2Title: 'Phase 2 (15:00–35:00) · Pillbox-Kampf — Entscheidender Armeebonus',
      daP2Desc: 'Um 15:00 führt XXMAXIMUSSXX den Angriff auf die Pillbox, Ivana stellt die Hauptverstärkung und Malenia bleibt mobile Reserve. Die größte [5cs]-Bedrohung ist ZanoZa mit Last Dance, Rogue Wolf, Inferno und EUSE. Die fünf stärksten LEO-Spieler besitzen zusammen etwa 23,5% mehr Heldenmacht als die gegnerischen Top 5. Nutzt diesen Vorteil mit koordinierten Rallyes, ohne beide Festungen oder das Veredelungszentrum aufzugeben.',
      daP3Title: 'Phase 3 (35:00–60:00) · Finalangriff — Eisengefängnis und Splitter',
      daP3Desc: 'Nach Öffnung des Eisengefängnisses koordinieren XXMAXIMUSSXX, Ivana und Malenia aufeinanderfolgende Rallyes und die Zentrumsverteidigung. Moon und Natalia verstärken Schlüsselgebäude oder kämpfen im Zentrum. ZanoZas Garnison niemals einzeln angreifen: gemeinsam sammeln, das eroberte Gebäude sofort füllen und den Gegenangriff vorbereiten. Ingenieure sammeln nach jedem Kampf Splitter und teilen Kristalldepots auf. Der Sieg erfordert Pillbox-Kontrolle, koordinierte Rallyes, mindestens eine Festung und ständiges Sammeln.'
    },
    es: {
      daPhaseTitle: '🗓 PREDICCIÓN DE FASES DE BATALLA — PLAN DE VICTORIA',
      daP1Title: 'Fase 1 (0:00–15:00) · Apertura — Captura rápida y control de flancos',
      daP1Desc: 'XXMAXIMUSSXX e Ivana lideran el ataque a la Fortaleza de Cristal enemiga, mientras Malenia y Moon aseguran la nuestra. Natalia, Susbko y Avl toman de inmediato el Centro de Refinamiento para reducir un 50% el tiempo de captura. Los demás Guerreros ocupan el Centro de Energía y las cuatro Prisiones de Cristal. Los Ingenieros se separan y recogen fragmentos desde 0:00. El objetivo es asegurar ambos flancos e impedir una ruptura temprana de ZanoZa.',
      daP2Title: 'Fase 2 (15:00–35:00) · Batalla por el Fortín — Mejora decisiva',
      daP2Desc: 'A las 15:00, XXMAXIMUSSXX lidera el ataque al Fortín, Ivana aporta el refuerzo principal y Malenia queda como reserva móvil. La mayor amenaza de [5cs] es ZanoZa, apoyado por Last Dance, Rogue Wolf, Inferno y EUSE. Los cinco mejores de LEO suman aproximadamente un 23,5% más de Poder de héroes que los cinco mejores enemigos. Hay que aprovecharlo con rallies coordinados sin abandonar las dos Fortalezas ni el Centro de Refinamiento.',
      daP3Title: 'Fase 3 (35:00–60:00) · Asalto final — Prisión de Hierro y fragmentos',
      daP3Desc: 'Al abrirse la Prisión de Hierro, XXMAXIMUSSXX, Ivana y Malenia coordinan rallies consecutivos y la defensa central. Moon y Natalia refuerzan edificios clave o se suman al centro. Nunca ataquéis la guarnición de ZanoZa con marchas aisladas: rally conjunto, refuerzo inmediato del edificio y preparación contra el contraataque. Los Ingenieros recogen fragmentos tras cada batalla y se reparten los Depósitos. La victoria exige controlar el Fortín, coordinar rallies, conservar una Fortaleza y recoger fragmentos continuamente.'
    },
    ko: {
      daPhaseTitle: '🗓 전투 단계 예측 — 승리 계획',
      daP1Title: '1단계 (0:00–15:00) · 초반 — 신속 점령과 측면 통제',
      daP1Desc: 'XXMAXIMUSSXX와 Ivana는 적 측 크리스탈 요새 공격을 이끌고, Malenia와 Moon은 아군 측 요새를 확보합니다. Natalia, Susbko, Avl은 점령 시간을 50% 줄이기 위해 정제 센터를 즉시 점령합니다. 나머지 전사는 에너지 허브와 크리스탈 감옥 4곳을 맡습니다. 엔지니어는 0:00부터 구역별로 흩어져 조각을 수집합니다. 양쪽 측면을 확보하고 ZanoZa의 초반 돌파를 막는 것이 목표입니다.',
      daP2Title: '2단계 (15:00–35:00) · 필박스 전투 — 결정적 아군 강화',
      daP2Desc: '15:00에 XXMAXIMUSSXX가 필박스 공격을 지휘하고 Ivana가 주력 증원을, Malenia가 기동 예비대를 맡습니다. [5cs]의 핵심 위협은 Last Dance, Rogue Wolf, Inferno, EUSE의 지원을 받는 ZanoZa입니다. LEO 상위 5명의 영웅 전투력 합계는 적 상위 5명보다 약 23.5% 높습니다. 양쪽 요새와 정제 센터를 비우지 말고 연합 랠리로 이 우위를 활용해야 합니다.',
      daP3Title: '3단계 (35:00–60:00) · 최종 공세 — 아이언프리즌과 조각',
      daP3Desc: '아이언프리즌이 열리면 XXMAXIMUSSXX, Ivana, Malenia가 연속 랠리와 중앙 방어를 조율합니다. Moon과 Natalia는 핵심 건물을 증원하거나 중앙전에 참여합니다. ZanoZa의 수비대를 단독 행군으로 공격하지 말고, 공동 랠리 후 점령 건물을 즉시 채우며 반격에 대비합니다. 엔지니어는 전투 후 조각을 수집하고 크리스탈 저장소를 나눠 맡습니다. 승리하려면 필박스, 연합 랠리, 최소 한 요새, 지속적인 조각 수집이 필요합니다.'
    },
    fr: {
      daPhaseTitle: '🗓 PRÉVISION DES PHASES — PLAN DE VICTOIRE',
      daP1Title: 'Phase 1 (0:00–15:00) · Ouverture — Capture rapide et contrôle des flancs',
      daP1Desc: 'XXMAXIMUSSXX et Ivana mènent l’attaque sur la Forteresse de cristal adverse, tandis que Malenia et Moon sécurisent la nôtre. Natalia, Susbko et Avl prennent immédiatement le Centre de raffinage pour réduire le temps de capture de 50%. Les autres Guerriers occupent le Hub énergétique et les quatre Prisons de cristal. Les Ingénieurs se dispersent dès 0:00 pour collecter les éclats. Objectif : tenir les deux flancs et empêcher une percée précoce de ZanoZa.',
      daP2Title: 'Phase 2 (15:00–35:00) · Bataille du Bunker — Bonus décisif',
      daP2Desc: 'À 15:00, XXMAXIMUSSXX dirige l’assaut sur le Bunker, Ivana fournit le renfort principal et Malenia reste en réserve mobile. La principale menace de [5cs] est ZanoZa, soutenu par Last Dance, Rogue Wolf, Inferno et EUSE. Les cinq meilleurs de LEO totalisent environ 23,5% de Puissance des héros de plus que les cinq meilleurs ennemis. Cet avantage doit être exploité par des ralliements coordonnés sans abandonner les deux Forteresses ni le Centre de raffinage.',
      daP3Title: 'Phase 3 (35:00–60:00) · Assaut final — Prison de fer et éclats',
      daP3Desc: 'À l’ouverture de la Prison de fer, XXMAXIMUSSXX, Ivana et Malenia coordonnent les ralliements successifs et la défense centrale. Moon et Natalia renforcent les bâtiments clés ou rejoignent le centre. N’attaquez jamais la garnison de ZanoZa par marches isolées : ralliement commun, remplissage immédiat du bâtiment capturé et préparation de la contre-attaque. Les Ingénieurs collectent après chaque bataille et se partagent les Dépôts. La victoire exige le Bunker, des ralliements coordonnés, au moins une Forteresse et une collecte continue.'
    },
    id: {
      daPhaseTitle: '🗓 PREDIKSI FASE PERTEMPURAN — RENCANA KEMENANGAN',
      daP1Title: 'Fase 1 (0:00–15:00) · Pembuka — Perebutan cepat dan kontrol sayap',
      daP1Desc: 'XXMAXIMUSSXX dan Ivana memimpin serangan ke Benteng Kristal sisi lawan, sementara Malenia dan Moon mengamankan sisi kita. Natalia, Susbko, dan Avl segera merebut Pusat Pemurnian untuk mengurangi waktu perebutan 50%. Prajurit lain mengambil Hub Energi dan empat Penjara Kristal. Insinyur menyebar ke sektor berbeda dan mengumpulkan pecahan sejak 0:00. Tujuannya menguasai kedua sayap dan mencegah terobosan awal ZanoZa.',
      daP2Title: 'Fase 2 (15:00–35:00) · Pertempuran Bunker — Buff pasukan penentu',
      daP2Desc: 'Pada 15:00, XXMAXIMUSSXX memimpin serangan ke Bunker, Ivana memberi bala bantuan utama, dan Malenia menjadi cadangan bergerak. Ancaman utama [5cs] adalah ZanoZa dengan dukungan Last Dance, Rogue Wolf, Inferno, dan EUSE. Total Kekuatan Hero lima besar LEO sekitar 23,5% lebih tinggi daripada lima besar musuh. Gunakan keunggulan ini melalui reli terkoordinasi tanpa meninggalkan kedua Benteng atau Pusat Pemurnian.',
      daP3Title: 'Fase 3 (35:00–60:00) · Serangan akhir — Penjara Besi dan pecahan',
      daP3Desc: 'Saat Penjara Besi terbuka, XXMAXIMUSSXX, Ivana, dan Malenia mengatur reli beruntun serta pertahanan tengah. Moon dan Natalia memperkuat bangunan penting atau bergabung di tengah. Jangan menyerang garnisun ZanoZa dengan mars terpisah: buat reli bersama, segera isi bangunan yang direbut, dan bersiap menghadapi serangan balik. Insinyur mengumpulkan pecahan setelah setiap pertempuran dan membagi Depot Kristal. Kemenangan membutuhkan kontrol Bunker, reli terkoordinasi, minimal satu Benteng, dan pengumpulan berkelanjutan.'
    },
    ar: {
      daPhaseTitle: '🗓 توقع مراحل المعركة — خطة النصر',
      daP1Title: 'المرحلة 1 (0:00–15:00) · البداية — استيلاء سريع وسيطرة على الجناحين',
      daP1Desc: 'يقود XXMAXIMUSSXX وIvana الهجوم على حصن الكريستال في جهة الخصم، بينما يؤمّن Malenia وMoon حصن جهتنا. يستولي Natalia وSusbko وAvl فورًا على مركز التكرير لتقليل زمن الاستيلاء بنسبة 50%. يتولى المحاربون الباقون مركز الطاقة وسجون الكريستال الأربعة. ينتشر المهندسون منذ 0:00 لجمع الشظايا. الهدف هو تثبيت الجناحين ومنع ZanoZa من تحقيق اختراق مبكر.',
      daP2Title: 'المرحلة 2 (15:00–35:00) · معركة التحصين — تعزيز الجيش الحاسم',
      daP2Desc: 'عند 15:00 يقود XXMAXIMUSSXX الهجوم على التحصين، ويوفر Ivana التعزيز الرئيسي، ويبقى Malenia احتياطًا متحركًا. أخطر لاعب لدى [5cs] هو ZanoZa بدعم Last Dance وRogue Wolf وInferno وEUSE. مجموع قوة أبطال أفضل خمسة لدى LEO أعلى بنحو 23.5% من أفضل خمسة لدى الخصم. يجب استغلال التفوق عبر تجمعات منسقة دون ترك الحصنين أو مركز التكرير بلا دفاع.',
      daP3Title: 'المرحلة 3 (35:00–60:00) · الهجوم الأخير — السجن الحديدي والشظايا',
      daP3Desc: 'عند فتح السجن الحديدي ينسق XXMAXIMUSSXX وIvana وMalenia التجمعات المتتالية ودفاع الوسط. يعزز Moon وNatalia المباني المهمة أو ينضمان إلى معركة الوسط. لا تهاجموا حامية ZanoZa بمسيرات منفردة: تجمع مشترك، وتعزيز فوري للمبنى بعد احتلاله، واستعداد للهجوم المضاد. يجمع المهندسون الشظايا بعد كل معركة ويتقاسمون مستودعات الكريستال. يتطلب النصر السيطرة على التحصين، وتجمعات منسقة، وحصنًا واحدًا على الأقل، وجمعًا مستمرًا للشظايا.'
    },
    th: {
      daPhaseTitle: '🗓 คาดการณ์ช่วงการรบ — แผนสู่ชัยชนะ',
      daP1Title: 'ช่วงที่ 1 (0:00–15:00) · เปิดศึก — ยึดอย่างรวดเร็วและคุมปีก',
      daP1Desc: 'XXMAXIMUSSXX และ Ivana นำการโจมตีป้อมคริสตัลฝั่งศัตรู ส่วน Malenia และ Moon คุมป้อมฝั่งเรา Natalia, Susbko และ Avl ยึดศูนย์กลั่นทันทีเพื่อลดเวลายึด 50% นักรบที่เหลือยึดศูนย์พลังงานและคุกคริสตัลทั้งสี่ วิศวกรแยกไปคนละพื้นที่เพื่อเก็บเศษตั้งแต่ 0:00 เป้าหมายคือคุมทั้งสองปีกและหยุด ZanoZa ไม่ให้เจาะแนวได้ตั้งแต่ต้น',
      daP2Title: 'ช่วงที่ 2 (15:00–35:00) · ศึกชิงป้อมปืน — บัฟกองทัพชี้ขาด',
      daP2Desc: 'เวลา 15:00 XXMAXIMUSSXX นำการบุกป้อมปืน Ivana เป็นกำลังเสริมหลัก และ Malenia เป็นกำลังสำรองเคลื่อนที่ ภัยหลักของ [5cs] คือ ZanoZa ซึ่งมี Last Dance, Rogue Wolf, Inferno และ EUSE สนับสนุน พลังฮีโร่รวมของ 5 อันดับแรก LEO สูงกว่าฝ่ายตรงข้ามประมาณ 23.5% ใช้ข้อได้เปรียบนี้ผ่านการรวมพลที่ประสานกัน โดยไม่ทิ้งป้อมทั้งสองหรือศูนย์กลั่น',
      daP3Title: 'ช่วงที่ 3 (35:00–60:00) · บุกสุดท้าย — คุกเหล็กและเศษคริสตัล',
      daP3Desc: 'เมื่อคุกเหล็กเปิด XXMAXIMUSSXX, Ivana และ Malenia ประสานการรวมพลต่อเนื่องและป้องกันกลาง Moon และ Natalia เสริมอาคารสำคัญหรือเข้ารบกลาง ห้ามโจมตีกองรักษาการณ์ของ ZanoZa แบบเดี่ยว ให้รวมพลร่วมกัน เติมกำลังในอาคารที่ยึดได้ทันที และเตรียมรับการโต้กลับ วิศวกรเก็บเศษหลังทุกการรบและแบ่งพื้นที่คลังคริสตัล ชัยชนะต้องอาศัยการคุมป้อมปืน การรวมพลที่ประสานกัน ป้อมคริสตัลอย่างน้อยหนึ่งแห่ง และการเก็บเศษต่อเนื่อง'
    }
  };

  var rosters = {};
  var currentLanguage = 'en';

  function parseCsv(text) {
    var lines = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
    var headers = lines.shift().split(',');
    return lines.map(function (line) {
      var values = line.split(',');
      var row = {};
      headers.forEach(function (header, index) { row[header.trim()] = (values[index] || '').trim(); });
      return row;
    });
  }

  function number(value) {
    if (!value || value === '—') return 0;
    return Number(value.replace(/[ .]/g, '')) || 0;
  }

  function compact(value) {
    if (value >= 1000000000) return (value / 1000000000).toFixed(2).replace(/\.00$/, '') + 'B';
    if (value >= 1000000) return (value / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (value >= 1000) return (value / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(value);
  }

  function displayPower(value) {
    if (!value || value === '—') return '—';
    return number(value).toLocaleString('en-US');
  }

  function compareHeroPower(a, b) {
    return number(b['Heroes Power']) - number(a['Heroes Power']) ||
      number(b['War Power']) - number(a['War Power']) ||
      number(b['Total Power']) - number(a['Total Power']);
  }

  function compareTotalPower(a, b) {
    return number(b['Total Power']) - number(a['Total Power']) ||
      number(b['Heroes Power']) - number(a['Heroes Power']) ||
      number(b['War Power']) - number(a['War Power']);
  }

  function compareWarPower(a, b) {
    return number(b['War Power']) - number(a['War Power']) ||
      number(b['Heroes Power']) - number(a['Heroes Power']) ||
      number(b['Total Power']) - number(a['Total Power']);
  }

  function roleClass(role) {
    return role === 'Commander' ? 'gold' : role === 'Engineer' ? 'green' : 'blue';
  }

  function roleIcon(role) {
    return role === 'Commander' ? '⭐' : role === 'Warrior' ? '⚔' : role === 'Engineer' ? '🔨' : '';
  }

  function statusClass(status) {
    return status === 'RESERVE' ? 'rsv' : 'cbt';
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function translated(key, fallback, lang) {
    return typeof T !== 'undefined' && T[lang] && T[lang][key] !== undefined ? T[lang][key] : fallback;
  }

  function phasePlayer(row, isLead, copy) {
    var commander = row['Assigned Role'] === 'Commander';
    var engineer = row['Assigned Role'] === 'Engineer';
    var background = commander ? 'var(--gold)' : engineer ? 'rgba(16,185,129,.15)' : 'rgba(59,130,246,.2)';
    var color = commander ? '#000' : engineer ? '#10b981' : 'var(--cyan)';
    var border = commander ? 'none' : '1px solid ' + (engineer ? 'rgba(16,185,129,.4)' : 'rgba(59,130,246,.4)');
    return '<span style="background:' + background + ';color:' + color + ';border:' + border + ';padding:4px 10px;border-radius:12px;font-size:.75rem;font-weight:700">' +
      roleIcon(row['Assigned Role']) + ' ' + escapeHtml(row.Warden) + (isLead ? ' (' + copy.lead + ')' : '') + '</span>';
  }

  function phaseCard(title, description, players, important, copy, comparePower) {
    var rankedPlayers = players.slice().sort(comparePower);
    return '<div style="background:' + (important ? 'rgba(251,191,36,.05)' : 'var(--card)') + ';border:1px solid ' + (important ? 'rgba(251,191,36,.2)' : 'var(--bdr)') + ';border-radius:10px;padding:16px">' +
      '<div style="font-weight:800;color:' + (important ? 'var(--gold)' : 'var(--t1)') + ';margin-bottom:4px;font-size:1.05rem">' + title + '</div>' +
      '<div style="font-size:.8rem;color:var(--t3);margin-bottom:12px">' + description + '</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' + rankedPlayers.map(function (row, index) { return phasePlayer(row, index === 0, copy); }).join('') + '</div></div>';
  }

  function renderPhaseAssignments(tabId, rows, lang) {
    var tab = document.getElementById(tabId);
    if (!tab) return;
    var titleElement = tab.querySelector('[data-t="fcTitle"]');
    var block = titleElement ? titleElement.closest('.lr') : null;
    if (!block) return;

    var copy = phaseCopy[lang] || phaseCopy.en;
    var comparePower = compareWarPower;
    var active = rows.filter(function (row) { return row.Status !== 'RESERVE'; });
    var commanders = active.filter(function (row) { return row['Assigned Role'] === 'Commander'; }).sort(comparePower);
    var warriors = active.filter(function (row) { return row['Assigned Role'] === 'Warrior'; }).sort(comparePower);
    var engineers = active.filter(function (row) { return row['Assigned Role'] === 'Engineer'; }).sort(comparePower);
    var groups = [
      commanders.slice(0, 2).concat(warriors.slice(0, 2)),
      commanders.slice(2, 4).concat(warriors.slice(2, 4)),
      commanders.slice(4, 6).concat(warriors.slice(4, 5)),
      warriors.slice(5, 8), warriors.slice(8, 11), warriors.slice(11, 14),
      warriors.slice(14, 17), warriors.slice(17, 19)
    ];
    var buildings = [
      ['fcB7', '🔷 Crystal Ironhold (Opponent Side)', 'fcB7Desc', 'Most Important: Massive 1,600 CP/min generation', true],
      ['fcB8', '🔷 Crystal Ironhold (Our Side)', 'fcB8Desc', 'Most Important: Massive 1,600 CP/min generation', true],
      ['fcB1', '⚡ Refinement Center', 'fcB1Desc', 'First Capture: Cuts all future capture times by 50%', true],
      ['fcB2', '⚡ Energy Hub', 'fcB2Desc', 'First Capture: Halves Teleport cooldown', true],
      ['fcB3', '⛓ Crystal Prison 1 (Top Left)', 'fcBxDesc', 'First Capture: Instant CP Bonus', false],
      ['fcB4', '⛓ Crystal Prison 2 (Top Right)', 'fcBxDesc', 'First Capture: Instant CP Bonus', false],
      ['fcB5', '⛓ Crystal Prison 3 (Bottom Left)', 'fcBxDesc', 'First Capture: Instant CP Bonus', false],
      ['fcB6', '⛓ Crystal Prison 4 (Bottom Right)', 'fcBxDesc', 'First Capture: Instant CP Bonus', false]
    ];
    var descriptionTemplate = copy.descWar || copy.descL1;
    var description = descriptionTemplate.replace('{fighters}', commanders.length + warriors.length).replace('{engineers}', engineers.length);
    var cards = buildings.map(function (building, index) {
      return phaseCard(translated(building[0], building[1], lang), translated(building[2], building[3], lang), groups[index], building[4], copy, comparePower);
    }).join('');
    var sweep = '<div style="background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.25);border-radius:10px;padding:16px;margin-top:10px">' +
      '<div style="font-weight:800;color:#10b981;margin-bottom:8px;font-size:1.05rem">' + copy.sweepTitle + '</div>' +
      '<div style="font-size:.8rem;color:var(--t3);margin-bottom:12px">' + copy.sweepDesc + '</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' + engineers.map(function (row) { return phasePlayer(row, row.Status === 'CAPTAIN', copy); }).join('') + '</div></div>';

    block.innerHTML = '<div class="st"><span class="ic" style="background:rgba(251,191,36,.12)">🚩</span><span data-t="fcTitle">' +
      translated('fcTitle', 'Phase 1: First Capture Assignments (0:00)', lang) + '</span></div><p class="sd">' + description +
      '</p><div class="phase-assignment-grid">' + cards + '</div>' + sweep;
  }

  function renderSummary(tab, rows, lang) {
    var summary = tab.querySelector('.lr-summary');
    if (!summary) return;
    var t = labels[lang] || labels.en;
    var total = rows.reduce(function (sum, row) { return sum + number(row['Total Power']); }, 0);
    var war = rows.reduce(function (sum, row) { return sum + number(row['War Power']); }, 0);
    var hero = rows.reduce(function (sum, row) { return sum + number(row['Heroes Power']); }, 0);
    var reserves = rows.filter(function (row) { return row.Status === 'RESERVE'; }).length;
    var combatants = rows.length - reserves;
    summary.innerHTML =
      '<div class="lr-sum-item"><span class="lr-sum-val">' + compact(total) + '</span><span class="lr-sum-lbl">' + t.total + '</span></div>' +
      '<div class="lr-sum-item"><span class="lr-sum-val">' + compact(war) + '</span><span class="lr-sum-lbl">' + t.war + '</span></div>' +
      '<div class="lr-sum-item"><span class="lr-sum-val">' + compact(hero) + '</span><span class="lr-sum-lbl">' + t.hero + '</span></div>' +
      '<div class="lr-sum-item"><span class="lr-sum-val">' + combatants + '</span><span class="lr-sum-lbl">' + t.combat + '</span></div>' +
      '<div class="lr-sum-item"><span class="lr-sum-val">' + reserves + '</span><span class="lr-sum-lbl">' + t.reserve + '</span></div>';
  }

  function renderRoster(id, rows, lang) {
    var body = document.getElementById(id);
    if (!body) return;
    var tab = body.closest('.tab-pane');
    var table = body.closest('table');
    var t = labels[lang] || labels.en;
    table.querySelector('thead').innerHTML = '<tr><th data-t="thRank">Rank</th><th data-t="thWarden">Warden</th><th>' + t.total + '</th><th>' + t.war + '</th><th>' + t.hero + '</th><th data-t="thStatus">Status</th><th data-t="thRole">Assigned Role</th></tr>';
    var engineerHeaderAdded = false;
    var reserveHeaderAdded = false;
    body.innerHTML = rows.map(function (row, index) {
      var sectionHeader = '';
      if (!reserveHeaderAdded && row.Status === 'RESERVE') {
        reserveHeaderAdded = true;
        sectionHeader = '<tr><td colspan="7" class="lr-section-header lr-section-reserve">' + t.reserveHeader + '</td></tr>';
      } else if (!engineerHeaderAdded && row['Assigned Role'] === 'Engineer') {
        engineerHeaderAdded = true;
        sectionHeader = '<tr><td colspan="7" class="lr-section-header lr-section-engineer">' + t.engineerHeader + '</td></tr>';
      }
      var top = index < 5 ? ' top' : '';
      var translatedRole = roleIcon(row['Assigned Role']) + ' ' + (t[row['Assigned Role'].toLowerCase()] || row['Assigned Role']);
      var translatedStatus = row.Status === 'CAPTAIN' ? t.captain : row.Status;
      var statusStyle = row.Status === 'CAPTAIN' ? ' style="font-weight:900;font-size:10px;letter-spacing:1.2px;box-shadow:0 0 10px rgba(16,185,129,.25)"' : '';
      return sectionHeader + '<tr>' +
        '<td><span class="lr-rank-num' + top + '">' + (index + 1) + '</span></td>' +
        '<td><span class="lr-name">' + row.Warden + '</span></td>' +
        '<td><span class="lr-power">' + displayPower(row['Total Power']) + '</span></td>' +
        '<td><span class="lr-power" style="color:var(--cyan)">' + displayPower(row['War Power']) + '</span></td>' +
        '<td><span class="lr-power" style="color:var(--gold)">' + displayPower(row['Heroes Power']) + '</span></td>' +
        '<td><span class="lr-status ' + statusClass(row.Status) + '"' + statusStyle + '>' + translatedStatus + '</span></td>' +
        '<td><span class="lr-role-assign ' + roleClass(row['Assigned Role']) + '">' + translatedRole + '</span></td>' +
      '</tr>';
    }).join('');
    renderSummary(tab, rows, lang);
  }

  function applyRosterCopy(lang) {
    var copy = rosterCopy[lang] || rosterCopy.en;
    if (typeof T !== 'undefined') {
      if (!T[lang]) T[lang] = {};
      T[lang].heroSub = copy.heroSub;
      T[lang].l1Desc = copy.l1Desc;
      T[lang].l2Desc = copy.l2Desc;
    }
    Object.keys(copy).forEach(function (key) {
      document.querySelectorAll('[data-t="' + key + '"]').forEach(function (element) {
        element.innerHTML = copy[key];
      });
    });
  }

  function applyBattlePhaseCopy(lang) {
    var copy = battlePhaseCopy[lang] || battlePhaseCopy.en;
    if (typeof T !== 'undefined') {
      if (!T[lang]) T[lang] = {};
      Object.keys(copy).forEach(function (key) { T[lang][key] = copy[key]; });
    }
    Object.keys(copy).forEach(function (key) {
      document.querySelectorAll('[data-t="' + key + '"]').forEach(function (element) {
        element.innerHTML = copy[key];
      });
    });
  }

  function renderAll(lang) {
    currentLanguage = labels[lang] ? lang : 'en';
    applyRosterCopy(currentLanguage);
    applyBattlePhaseCopy(currentLanguage);
    if (rosters.legion1) {
      renderRoster('legion1-roster', rosters.legion1, currentLanguage);
      renderPhaseAssignments('tab-legion1', rosters.legion1, currentLanguage);
    }
    if (rosters.legion2) {
      renderRoster('legion2-roster', rosters.legion2, currentLanguage);
      renderPhaseAssignments('tab-legion2', rosters.legion2, currentLanguage);
    }
  }

  var initialButton = document.querySelector('.lbtn.on');
  var initialLanguage = initialButton ? initialButton.getAttribute('data-l') : 'en';
  applyRosterCopy(initialLanguage);
  applyBattlePhaseCopy(initialLanguage);

  Promise.all([
    fetch('assets/data/legion_1.csv?v=20261025').then(function (response) { return response.text(); }),
    fetch('assets/data/legion_2.csv?v=20261027').then(function (response) { return response.text(); })
  ]).then(function (files) {
    rosters.legion1 = parseCsv(files[0]);
    rosters.legion2 = parseCsv(files[1]);
    var active = document.querySelector('.lbtn.on');
    renderAll(active ? active.getAttribute('data-l') : 'en');
  }).catch(function (error) {
    console.error('Unable to load legion rosters:', error);
  });

  document.querySelectorAll('.lbtn').forEach(function (button) {
    button.addEventListener('click', function () { renderAll(button.getAttribute('data-l')); });
  });
})();
