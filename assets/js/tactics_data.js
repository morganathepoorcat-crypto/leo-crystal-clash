var tacticsInfo = {
  "en": {
    "chkModalTitle": "Pre-Battle Checklist",
    "chkModalDesc": "Before entering Crystal Clash, you MUST complete these steps to ensure our alliance operates at 100% capacity.",
    "chkItems": [
      "I have activated City Buffs (ATK/DEF/March Cap).",
      "I have prepared my march presets (Combat, Speed, Gathering).",
      "My Hospital is completely empty.",
      "I am in the Discord Voice channel (muted or unmuted) for callouts."
    ],
    "chkBtnText": "I Confirm - Ready for Battle",
    "bcLocalLabel": "Your Local Time",
    "tacticsGridTitle": "🧠 Advanced Strategy & Mind Games",
    "tacticsGridDesc": "High-level rules to handle enemy rallies and optimize our map positioning.",
    "tacticsList": [
      {
        "icon": "⭕",
        "title": "Teleport Positioning",
        "desc": "The 'Ring' strategy. Commanders TP to the inner circle closest to the Ironprison. Flankers (Warriors) TP near East/West Ironholds. Engineers stay mobile on the outer rim."
      },
      {
        "icon": "🎭",
        "title": "Bait Rallies",
        "desc": "If an R4 starts a massive rally on a low-priority building (like a Prison) and asks not to fill, do not reinforce. We may cancel it and instantly rally the Pillbox once the enemy commits."
      },
      {
        "icon": "🛡️",
        "title": "Garrison Replacements",
        "desc": "Are you holding a building with low stats? When a high-stat Commander arrives, leave the garrison so they take Captain slot, then immediately rejoin to give them massive defense buffs."
      },
      {
        "icon": "👻",
        "title": "Airstrike Ghosting",
        "desc": "If Bomber Command targets your building, 'ghost' your troops by setting a fake rally right before the bomb hits to temporarily remove them from the building, taking 0 damage, then instantly cancel it."
      }
    ],
    "labelPhase": "Phase",
    "labelFC": "First Control (Alliance/Pers)",
    "labelHold": "Hold (Alliance/Pers)",
    "labelBonus": "Strategic Bonus",
    "buildings": {
      "pillbox": { "title": "Pillbox", "phase": "Phase 2", "income": "+320/min", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "+15% ATK & +15% DEF (ALL Troops)", "desc": "The single biggest force multiplier. Provides a permanent combat boost to your entire alliance's army across the map." },
      "command": { "title": "Bomber Command Center", "phase": "Phase 2", "income": "+320/min", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "Unlocks Airstrikes (Stacks x4)", "desc": "Launch remote airstrikes on enemy buildings to weaken their garrison's stats before sending your main rally." },
      "ironprison": { "title": "Crystal Ironprison", "phase": "Phase 2", "income": "+2400/min", "fc": "12,000 / 6,000", "hold": "2,400 / 1,200", "bonus": "Highest Point Production", "desc": "The dead-center objective. Holding this building is often the difference between victory and defeat." },
      "prison": { "title": "Crystal Prison", "phase": "Phase 1", "income": "+800/min", "fc": "4,000 / 2,000", "hold": "800 / 400", "bonus": "Steady Point Generation", "desc": "Scattered across the map. Essential for mid-power players to secure a consistent point lead while others fight for the center." },
      "ironhold": { "title": "Crystal Ironhold", "phase": "Phase 1", "income": "+1600/min", "fc": "8,000 / 4,000", "hold": "1,600 / 800", "bonus": "Critical Flank Objective", "desc": "East and West powerhouses. Securing at least one flank early is vital for map control and preventing enemy expansion." },
      "refine": { "title": "Refinement Center", "phase": "Phase 1", "income": "+320/min", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "-50% Capture Time", "desc": "Purifies crystals. Speeds up the capture of all future buildings, making snowballing much faster." },
      "energy": { "title": "Energy Hub", "phase": "Phase 1", "income": "+320/min", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "-50% Teleport Cooldown", "desc": "Grants high mobility. Allows your alliance to reposition and reinforce buildings twice as often." }
    }
  },
  "tr": {
    "chkModalTitle": "Savaş Öncesi Kontrol Listesi",
    "chkModalDesc": "Crystal Clash'e girmeden önce, ittifakımızın tam kapasite çalışabilmesi için bu adımları tamamlamak ZORUNDASINIZ.",
    "chkItems": [
      "Şehir Güçlendirmelerimi (SLD/DEF/Yürüyüş Kapasitesi) açtım.",
      "Yürüyüş şablonlarımı (Savaş, Hız, Toplama) ayarladım.",
      "Hastanem tamamen boş.",
      "Sesli aramalar için Discord kanalındayım (sessizde veya değil)."
    ],
    "chkBtnText": "Onaylıyorum - Savaşa Hazırım",
    "bcLocalLabel": "Yerel Saatiniz",
    "tacticsGridTitle": "🧠 Gelişmiş Strateji ve Taktikler",
    "tacticsGridDesc": "Düşman rallilerini savuşturmak ve harita konumumuzu optimize etmek için üst düzey kurallar.",
    "tacticsList": [
      {
        "icon": "⭕",
        "title": "Işınlanma ve Konumlanma",
        "desc": "'Halka' stratejisi. Komutanlar Ironprison'a en yakın iç çembere ışınlanır. Savaşçılar (Flankers) Doğu/Batı Ironhold'ların yanına ışınlanır. Mühendisler dış halkada hareketli kalır."
      },
      {
        "icon": "🎭",
        "title": "Yem Ralliler",
        "desc": "Bir R4 düşük öncelikli bir binaya (Prison gibi) büyük bir ralli başlatırsa, hemen katılmayın. Düşman savunmayı oraya yığdığında ralliyi iptal edip anında Pillbox'a ralli açabiliriz."
      },
      {
        "icon": "🛡️",
        "title": "Garnizon Değişimi",
        "desc": "Düşük istatistiklerle bir binayı mı tutuyorsunuz? Güçlü bir Komutan geldiğinde, Kaptan koltuğunu alması için garnizondan çıkın ve büyük savunma bonusu için hemen tekrar katılın."
      },
      {
        "icon": "👻",
        "title": "Hava Saldırısı Kaçırma (Ghosting)",
        "desc": "Bomber Command binanızı hedeflerse, bomba düşmeden hemen önce birlikleri geçici olarak binadan çıkarmak için sahte bir ralli açarak 'hayalet' yapın, sıfır hasar alırsınız, ardından anında iptal edin."
      }
    ],
    "labelPhase": "Faz",
    "labelFC": "İlk Kontrol (İttifak/Kişisel)",
    "labelHold": "Tutma (İttifak/Kişisel)",
    "labelBonus": "Stratejik Bonus",
    "buildings": {
      "pillbox": { "title": "Pillbox", "phase": "Faz 2", "income": "+320/dk", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "TÜM Birliklere +%15 SLD ve DEF", "desc": "En büyük güç çarpanı. Harita genelindeki tüm ittifak ordusuna kalıcı savaş desteği sağlar." },
      "command": { "title": "Bomber Komuta Merkezi", "phase": "Faz 2", "income": "+320/dk", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "Hava Saldırılarını Açar", "desc": "Düşman binalarını zayıflatır." },
      "ironprison": { "title": "Kristal Demir-Hapis", "phase": "Faz 2", "income": "+2400/dk", "fc": "12,000 / 6,000", "hold": "2,400 / 1,200", "bonus": "En Yüksek Puan", "desc": "Ana hedef." },
      "prison": { "title": "Kristal Hapishane", "phase": "Faz 1", "income": "+800/dk", "fc": "4,000 / 2,000", "hold": "800 / 400", "bonus": "Düzenli Puan", "desc": "Dağınık hapishaneler." },
      "ironhold": { "title": "Kristal Demir-Kale", "phase": "Faz 1", "income": "+1600/dk", "fc": "8,000 / 4,000", "hold": "1,600 / 800", "bonus": "Kritik Kanat", "desc": "Harita kontrolü." },
      "refine": { "title": "Arıtma Merkezi", "phase": "Faz 1", "income": "+320/dk", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "Süre -%50", "desc": "Hızlı ele geçirme." },
      "energy": { "title": "Enerji Merkezi", "phase": "Faz 1", "income": "+320/dk", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "TP Bekleme -%50", "desc": "Yüksek mobilite." }
    }
  },
  "ru": {
    "chkModalTitle": "Контрольный список перед боем",
    "chkModalDesc": "Перед входом в Crystal Clash вы ДОЛЖНЫ выполнить эти шаги.",
    "chkItems": [
      "Я активировал городские баффы (АТК/ЗАЩ/Limit).",
      "Я подготовил пресеты маршей.",
      "Мой госпиталь полностью пуст.",
      "Я в канале Discord (с микрофоном или без)."
    ],
    "chkBtnText": "Подтверждаю — Готов к бою",
    "bcLocalLabel": "Ваше местное время",
    "tacticsGridTitle": "🧠 Продвинутая стратегия и тактика",
    "tacticsGridDesc": "Правила высокого уровня для управления рейдами и позиционированием.",
    "tacticsList": [
      { "icon": "⭕", "title": "Позиционирование ТП", "desc": "Стратегия 'Кольцо'. Командиры ТП во внутренний круг к Тюрьме. Воины по флангам." },
      { "icon": "🎭", "title": "Ложные сборы", "desc": "Используем второстепенные цели, чтобы отвлечь врага от Pillbox." },
      { "icon": "🛡️", "title": "Замена гарнизона", "desc": "Выходите из здания, чтобы его занял Командир с лучшими статами." },
      { "icon": "👻", "title": "Уклонение от авиаудара", "desc": "Создайте фиктивный сбор перед ударом, чтобы не получить урон." }
    ],
    "labelPhase": "Фаза",
    "labelFC": "Первый захват",
    "labelHold": "Удержание",
    "labelBonus": "Бонус",
    "buildings": {
      "pillbox": { "title": "ДОТ (Pillbox)", "phase": "Фаза 2", "income": "+320/мин", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "+15% АТК/ЗАЩ ВСЕМ", "desc": "Умножитель силы." },
      "command": { "title": "Штаб бомбардировщиков", "phase": "Фаза 2", "income": "+320/мин", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "Авиаудары", "desc": "Ослабление врага." },
      "ironprison": { "title": "Железная Тюрьма", "phase": "Фаза 2", "income": "+2400/мин", "fc": "12,000 / 6,000", "hold": "2,400 / 1,200", "bonus": "Макс. очки", "desc": "Главная цель." },
      "prison": { "title": "Кристальная тюрьма", "phase": "Фаза 1", "income": "+800/мин", "fc": "4,000 / 2,000", "hold": "800 / 400", "bonus": "Очки", "desc": "Стабильный доход." },
      "ironhold": { "title": "Кристальный Форт", "phase": "Фаза 1", "income": "+1600/мин", "fc": "8,000 / 4,000", "hold": "1,600 / 800", "bonus": "Фланги", "desc": "Контроль карты." },
      "refine": { "title": "Центр очистки", "phase": "Фаза 1", "income": "+320/мин", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "-50% времени", "desc": "Быстрый захват." },
      "energy": { "title": "Энергоузел", "phase": "Фаза 1", "income": "+320/мин", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "-50% КД ТП", "desc": "Мобильность." }
    }
  },
  "ja": {
    "chkModalTitle": "戦闘前チェックリスト",
    "chkModalDesc": "Crystal Clashに参加する前に、これらを必ず完了してください。",
    "chkItems": [
      "都市バフ（攻撃/防御/進軍容量）を有効化しました。",
      "進軍プリセット（戦闘、速度、収集）を準備しました。",
      "病院は空の状態です。",
      "コールアウトのためにDiscordの音声チャンネルに参加しています。"
    ],
    "chkBtnText": "確認しました - 戦闘準備完了",
    "bcLocalLabel": "あなたの現地時間",
    "tacticsGridTitle": "🧠 高度な戦略と心理戦",
    "tacticsGridDesc": "敵のラリーに対処し、マップ上の配置を最適化するための高度なルール。",
    "tacticsList": [
      { "icon": "⭕", "title": "テレポート配置", "desc": "「リング」戦略。コマンダーは刑務所に近い内側の円に。ウォリアーは砦付近に。" },
      { "icon": "🎭", "title": "おとりラリー", "desc": "優先度の低い建物でおとりを出し、敵がコミットした瞬間に本命を攻めます。" },
      { "icon": "🛡️", "title": "駐屯の入れ替え", "desc": "高戦力のコマンダーが到着したら駐屯を譲り、即座に再加入してバフを付与します。" },
      { "icon": "👻", "title": "空爆のゴースティング", "desc": "空爆が当たる直前に一時的に部隊を外し、ダメージをゼロにします。" }
    ],
    "labelPhase": "フェーズ",
    "labelFC": "初回制圧",
    "labelHold": "保持",
    "labelBonus": "戦略ボーナス",
    "buildings": {
      "pillbox": { "title": "ピルボックス", "phase": "フェーズ 2", "income": "+320/分", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "攻防+15%（全部隊）", "desc": "最強の戦力倍増施設。" },
      "command": { "title": "爆撃司令センター", "phase": "フェーズ 2", "income": "+320/分", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "空爆解放", "desc": "敵を弱体化させます。" },
      "ironprison": { "title": "クリスタル大刑務所", "phase": "フェーズ 2", "income": "+2400/分", "fc": "12,000 / 6,000", "hold": "2,400 / 1,200", "bonus": "最高ポイント生産", "desc": "中央の目標。" },
      "prison": { "title": "クリスタル刑務所", "phase": "フェーズ 1", "income": "+800/分", "fc": "4,000 / 2,000", "hold": "800 / 400", "bonus": "ポイント生成", "desc": "分散配置。" },
      "ironhold": { "title": "クリスタル砦", "phase": "フェーズ 1", "income": "+1600/分", "fc": "8,000 / 4,000", "hold": "1,600 / 800", "bonus": "側面拠点", "desc": "マップ支配に不可欠。" },
      "refine": { "title": "精製センター", "phase": "フェーズ 1", "income": "+320/分", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "占領時間 -50%", "desc": "高速奪取。" },
      "energy": { "title": "エネルギーハブ", "phase": "フェーズ 1", "income": "+320/分", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "テレポートCD -50%", "desc": "高い移動力。" }
    }
  },
  "de": {
    "chkModalTitle": "Checkliste vor dem Kampf",
    "chkModalDesc": "Vor dem Eintritt müssen diese Schritte erledigt sein.",
    "chkItems": ["Stadtbuffs aktiv", "Presets bereit", "Hospital leer", "Discord aktiv"],
    "chkBtnText": "Bestätigt — Bereit",
    "tacticsList": [
      { "icon": "⭕", "title": "Teleport-Positionierung", "desc": "Strategie 'Der Ring'. Kommandanten innen, Krieger an den Flanken." },
      { "icon": "🎭", "title": "Köder-Versammlungen", "desc": "Den Feind ablenken, um Pillbox-Angriffe zu decken." }
    ],
    "labelPhase": "Phase",
    "labelFC": "Eroberung",
    "labelHold": "Halten",
    "labelBonus": "Bonus",
    "buildings": {
      "pillbox": { "title": "Bunker (Pillbox)", "phase": "Phase 2", "income": "+320/Min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "+15% ATK/DEF für ALLE", "desc": "Der größte Kraft-Multiplikator. Gibt allen Truppen permanent +15% Angriff und Verteidigung." },
      "command": { "title": "Bomber-Kommando", "phase": "Phase 2", "income": "+320/Min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Luftangriffe (×4 stapelbar)", "desc": "Startet Luftangriffe auf feindliche Gebäude und schwächt deren Garnisonen." },
      "ironprison": { "title": "Eisen-Gefängnis", "phase": "Phase 2", "income": "+2400/Min", "fc": "12.000 / 6.000", "hold": "2.400 / 1.200", "bonus": "Höchste Punkterzeugung", "desc": "Das zentrale Ziel. Den Kampf entscheidend." },
      "prison": { "title": "Kristall-Gefängnis", "phase": "Phase 1", "income": "+800/Min", "fc": "4.000 / 2.000", "hold": "800 / 400", "bonus": "Stetige Punkterzeugung", "desc": "Über die Karte verstreut. Ideal für mittlere Spieler." },
      "ironhold": { "title": "Kristall-Festung", "phase": "Phase 1", "income": "+1600/Min", "fc": "8.000 / 4.000", "hold": "1.600 / 800", "bonus": "Kritisches Flankenobjekt", "desc": "Ost- und West-Machtpositionen. Kartenkontrolle." },
      "refine": { "title": "Veredelung", "phase": "Phase 1", "income": "+320/Min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Eroberungszeit -50%", "desc": "Halbiert die Eroberungszeit aller Gebäude." },
      "energy": { "title": "Energie-Hub", "phase": "Phase 1", "income": "+320/Min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "TP-Cooldown -50%", "desc": "Halbiert den Teleport-Cooldown für maximale Mobilität." }
    }
  },
  "es": {
    "chkModalTitle": "Lista de Preparación",
    "chkModalDesc": "Antes de entrar, debes completar estos pasos.",
    "chkItems": ["Buffs activos", "Ajustes listos", "Hospital vacío", "Discord activo"],
    "chkBtnText": "Confirmado — Listo",
    "tacticsList": [
      { "icon": "⭕", "title": "Posicionamiento TP", "desc": "Comandantes al centro, guerreros a los flancos." },
      { "icon": "🎭", "title": "Rallies de Cebo", "desc": "Distraer al enemigo para asegurar Pillbox." }
    ],
    "labelPhase": "Fase",
    "labelFC": "Captura",
    "labelHold": "Mantener",
    "labelBonus": "Bono",
    "buildings": {
      "pillbox": { "title": "Pillbox", "phase": "Fase 2", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "+15% ATQ/DEF para TODOS", "desc": "El mayor multiplicador de fuerza. Impulso permanente de combate para toda la alianza." },
      "command": { "title": "Comando de Bombardeo", "phase": "Fase 2", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Ataques Aéreos (×4)", "desc": "Lanza ataques aéreos para debilitar las guarniciones enemigas." },
      "ironprison": { "title": "Prisión de Hierro", "phase": "Fase 2", "income": "+2400/min", "fc": "12.000 / 6.000", "hold": "2.400 / 1.200", "bonus": "Mayor Generación de Puntos", "desc": "El objetivo central. Mantenerlo decide la victoria." },
      "prison": { "title": "Prisión Cristalina", "phase": "Fase 1", "income": "+800/min", "fc": "4.000 / 2.000", "hold": "800 / 400", "bonus": "Generación Estable", "desc": "Dispersas por el mapa. Ideales para jugadores medios." },
      "ironhold": { "title": "Fortaleza Cristalina", "phase": "Fase 1", "income": "+1600/min", "fc": "8.000 / 4.000", "hold": "1.600 / 800", "bonus": "Objetivo de Flanco Crítico", "desc": "Posiciones de poder en el este y oeste. Control del mapa." },
      "refine": { "title": "Centro de Refinación", "phase": "Fase 1", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Tiempo de Captura -50%", "desc": "Reduce el tiempo de captura de todos los edificios a la mitad." },
      "energy": { "title": "Centro de Energía", "phase": "Fase 1", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "CD Teleporte -50%", "desc": "Máxima movilidad con cooldown reducido a la mitad." }
    }
  },
  "ko": {
    "chkModalTitle": "전투 준비 리스트",
    "chkItems": ["도시 버프 활성", "프리셋 준비", "병원 비움", "디스코드 접속"],
    "chkBtnText": "확인 — 준비됨",
    "tacticsList": [
      { "icon": "⭕", "title": "텔레포트 배치", "desc": "지휘관은 중앙으로, 전사는 측면으로 배치." },
      { "icon": "🎭", "title": "미끼 집결", "desc": "적군을 유인하여 핵심 건물을 확보." }
    ],
    "labelPhase": "단계",
    "labelFC": "첫 점령",
    "labelHold": "유지",
    "labelBonus": "보너스",
    "buildings": {
      "pillbox": { "title": "필박스", "phase": "2단계", "income": "+320/분", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "전 부대 ATK/DEF +15%", "desc": "최대 전력 배수기. 전체 동맹군에 영구 전투 버프 제공." },
      "command": { "title": "폭격 사령부", "phase": "2단계", "income": "+320/분", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "공습 해금 (×4 중첩)", "desc": "적 건물에 원격 공습을 가해 수비대를 약화시킵니다." },
      "ironprison": { "title": "대감옥", "phase": "2단계", "income": "+2400/분", "fc": "12,000 / 6,000", "hold": "2,400 / 1,200", "bonus": "최고 포인트 생산", "desc": "중앙 핵심 목표. 승패를 결정짓는 건물." },
      "prison": { "title": "크리스탈 감옥", "phase": "1단계", "income": "+800/분", "fc": "4,000 / 2,000", "hold": "800 / 400", "bonus": "안정적 포인트", "desc": "맵 전역 분포. 중위 플레이어에 적합." },
      "ironhold": { "title": "크리스탈 요새", "phase": "1단계", "income": "+1600/분", "fc": "8,000 / 4,000", "hold": "1,600 / 800", "bonus": "핵심 측면 거점", "desc": "동서 양쪽 파워 포지션. 맵 컨트롤 필수." },
      "refine": { "title": "정제 센터", "phase": "1단계", "income": "+320/분", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "점령 시간 -50%", "desc": "모든 건물 점령 시간을 절반으로 단축." },
      "energy": { "title": "에너지 허브", "phase": "1단계", "income": "+320/분", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "TP 쿨다운 -50%", "desc": "텔레포트 쿨다운 반감으로 최대 기동력." }
    }
  },
  "fr": {
    "chkModalTitle": "Checklist de Bataille",
    "chkItems": ["Buffs actifs", "Presets prêts", "Hôpital vide", "Discord actif"],
    "chkBtnText": "Confirmé — Prêt",
    "tacticsList": [
      { "icon": "⭕", "title": "Positionnement TP", "desc": "Commandants au centre, guerriers aux flancs." },
      { "icon": "🎭", "title": "Rallies d'Appât", "desc": "Distraire l'ennemi pour le Pillbox." }
    ],
    "labelPhase": "Phase",
    "labelFC": "Capture",
    "labelHold": "Maintien",
    "labelBonus": "Bonus",
    "buildings": {
      "pillbox": { "title": "Pillbox", "phase": "Phase 2", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "+15% ATQ/DEF pour TOUS", "desc": "Le plus grand multiplicateur. Boost permanent de combat pour toute l'alliance." },
      "command": { "title": "Commandement Bombardement", "phase": "Phase 2", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Frappes Aériennes (×4)", "desc": "Lance des frappes aériennes pour affaiblir les garnisons ennemies." },
      "ironprison": { "title": "Prison de Fer", "phase": "Phase 2", "income": "+2400/min", "fc": "12.000 / 6.000", "hold": "2.400 / 1.200", "bonus": "Production Max de Points", "desc": "L'objectif central. La clé de la victoire." },
      "prison": { "title": "Prison Cristalline", "phase": "Phase 1", "income": "+800/min", "fc": "4.000 / 2.000", "hold": "800 / 400", "bonus": "Génération Stable", "desc": "Dispersées sur la carte. Idéales pour les joueurs moyens." },
      "ironhold": { "title": "Forteresse Cristalline", "phase": "Phase 1", "income": "+1600/min", "fc": "8.000 / 4.000", "hold": "1.600 / 800", "bonus": "Objectif de Flanc Critique", "desc": "Positions de puissance est et ouest. Contrôle de la carte." },
      "refine": { "title": "Centre de Raffinage", "phase": "Phase 1", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Temps de Capture -50%", "desc": "Réduit le temps de capture de tous les bâtiments de moitié." },
      "energy": { "title": "Centre d'Énergie", "phase": "Phase 1", "income": "+320/min", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "CD Téléport -50%", "desc": "Mobilité maximale avec cooldown réduit de moitié." }
    }
  },
  "id": {
    "chkModalTitle": "Daftar Persiapan Pertempuran",
    "chkModalDesc": "Sebelum masuk Crystal Clash, kamu HARUS menyelesaikan langkah-langkah ini.",
    "chkItems": ["Buff kota aktif (ATK/DEF/Kapasitas)", "Preset mars siap", "Rumah sakit kosong", "Discord aktif"],
    "chkBtnText": "Konfirmasi — Siap Bertempur",
    "bcLocalLabel": "Waktu Lokal Kamu",
    "tacticsGridTitle": "🧠 Strategi Lanjutan & Permainan Pikiran",
    "tacticsGridDesc": "Aturan tingkat tinggi untuk menghadapi rally musuh dan mengoptimalkan posisi peta.",
    "tacticsList": [
      { "icon": "⭕", "title": "Posisi Teleport", "desc": "Strategi 'Lingkaran'. Komandan TP ke lingkaran dalam, Pejuang ke sayap." },
      { "icon": "🎭", "title": "Rally Umpan", "desc": "Alihkan musuh untuk mengamankan Pillbox." },
      { "icon": "🛡️", "title": "Pergantian Garnisun", "desc": "Keluar dari bangunan agar Komandan kuat bisa mengambil posisi Kapten." },
      { "icon": "👻", "title": "Menghindari Serangan Udara", "desc": "Buat rally palsu sebelum bom jatuh untuk menghindari kerusakan." }
    ],
    "labelPhase": "Fase",
    "labelFC": "Kontrol Pertama (Aliansi/Pribadi)",
    "labelHold": "Bertahan (Aliansi/Pribadi)",
    "labelBonus": "Bonus Strategis",
    "buildings": {
      "pillbox": { "title": "Pillbox", "phase": "Fase 2", "income": "+320/menit", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "+15% ATK/DEF untuk SEMUA", "desc": "Pengganda kekuatan terbesar. Buff permanen untuk seluruh aliansi." },
      "command": { "title": "Komando Pembom", "phase": "Fase 2", "income": "+320/menit", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Serangan Udara (×4)", "desc": "Luncurkan serangan udara untuk melemahkan pertahanan musuh." },
      "ironprison": { "title": "Penjara Besi", "phase": "Fase 2", "income": "+2400/menit", "fc": "12.000 / 6.000", "hold": "2.400 / 1.200", "bonus": "Produksi Poin Tertinggi", "desc": "Tujuan utama di tengah peta. Menentukan kemenangan." },
      "prison": { "title": "Penjara Kristal", "phase": "Fase 1", "income": "+800/menit", "fc": "4.000 / 2.000", "hold": "800 / 400", "bonus": "Pendapatan Stabil", "desc": "Tersebar di peta. Ideal untuk pemain menengah." },
      "ironhold": { "title": "Benteng Kristal", "phase": "Fase 1", "income": "+1600/menit", "fc": "8.000 / 4.000", "hold": "1.600 / 800", "bonus": "Objektif Sayap Kritis", "desc": "Posisi kekuatan timur dan barat. Kontrol peta." },
      "refine": { "title": "Pusat Pemurnian", "phase": "Fase 1", "income": "+320/menit", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "Waktu Rebut -50%", "desc": "Memangkas waktu perebutan semua bangunan." },
      "energy": { "title": "Hub Energi", "phase": "Fase 1", "income": "+320/menit", "fc": "1.600 / 800", "hold": "320 / 160", "bonus": "CD Teleport -50%", "desc": "Mobilitas maksimal dengan cooldown berkurang." }
    }
  },
  "ar": {
    "chkModalTitle": "قائمة التحقق قبل المعركة",
    "chkItems": ["تفعيل التعزيزات", "تجهيز القوات", "المستشفى فارغ", "ديسكورد نشط"],
    "chkBtnText": "تأكيد — جاهز",
    "tacticsList": [
      { "icon": "⭕", "title": "مواقع الانتقال", "desc": "القادة في المركز، والمحاربون في الأجنحة." },
      { "icon": "🎭", "title": "حشود التمويه", "desc": "تشتيت العدو للسيطرة على الأهداف المهمة." }
    ],
    "labelPhase": "المرحلة",
    "labelFC": "السيطرة",
    "labelHold": "الاحتفاظ",
    "labelBonus": "مكافأة",
    "buildings": {
      "pillbox": { "title": "بيلبوكس", "phase": "المرحلة 2", "income": "+320/دقيقة", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "+15% هجوم/دفاع للجميع", "desc": "أكبر مضاعف قوة. تعزيز دائم لكل قوات التحالف." },
      "command": { "title": "قيادة القصف", "phase": "المرحلة 2", "income": "+320/دقيقة", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "غارات جوية (×4)", "desc": "إطلاق غارات لإضعاف حاميات العدو." },
      "ironprison": { "title": "سجن الحديد", "phase": "المرحلة 2", "income": "+2400/دقيقة", "fc": "12,000 / 6,000", "hold": "2,400 / 1,200", "bonus": "أعلى إنتاج نقاط", "desc": "الهدف المركزي الحاسم." },
      "prison": { "title": "سجن الكريستال", "phase": "المرحلة 1", "income": "+800/دقيقة", "fc": "4,000 / 2,000", "hold": "800 / 400", "bonus": "إنتاج مستقر", "desc": "منتشرة على الخريطة. مثالية للاعبين المتوسطين." },
      "ironhold": { "title": "القلعة الكريستالية", "phase": "المرحلة 1", "income": "+1600/دقيقة", "fc": "8,000 / 4,000", "hold": "1,600 / 800", "bonus": "هدف جناحي حرج", "desc": "مراكز قوة شرقية وغربية. سيطرة على الخريطة." },
      "refine": { "title": "مركز التكرير", "phase": "المرحلة 1", "income": "+320/دقيقة", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "وقت الاستيلاء -50%", "desc": "يخفض وقت استيلاء جميع المباني بالنصف." },
      "energy": { "title": "مركز الطاقة", "phase": "المرحلة 1", "income": "+320/دقيقة", "fc": "1,600 / 800", "hold": "320 / 160", "bonus": "تبريد النقل -50%", "desc": "أقصى حركة بتبريد مخفض بالنصف." }
    }
  }
};

if (typeof T !== 'undefined') {
  Object.keys(tacticsInfo).forEach(function(lang) {
    if (!T[lang]) T[lang] = {};
    Object.assign(T[lang], tacticsInfo[lang]);
  });
}
