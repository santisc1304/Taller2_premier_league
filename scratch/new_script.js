  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script>
    /* ═══════════════════════════════════════════════════════════
       PLAYERS DATA (FROM JSON)
    ═══════════════════════════════════════════════════════════ */
    const PLAYERS_DATA = [
  {
    "name": "Gy\u00f6keres",
    "team": "Arsenal",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 11,
    "mins": 1888,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Saka",
    "team": "Arsenal",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 6,
    "mins": 1995,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Eze",
    "team": "Arsenal",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 6,
    "mins": 1494,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Trossard",
    "team": "Arsenal",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1675,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Rogers",
    "team": "Aston Villa",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 8,
    "mins": 2677,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Watkins",
    "team": "Aston Villa",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 8,
    "mins": 2203,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Buend\u00eda Stati",
    "team": "Aston Villa",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1440,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Malen",
    "team": "Aston Villa",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 4,
    "mins": 640,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Kroupi",
    "team": "Bournemouth",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 8,
    "mins": 1131,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "de Lima Barbosa",
    "team": "Bournemouth",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 6,
    "mins": 2103,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Tavernier",
    "team": "Bournemouth",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 2032,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Adli",
    "team": "Bournemouth",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 3,
    "mins": 952,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Nascimento Rodrigues",
    "team": "Brentford",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 18,
    "mins": 2472,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Schade",
    "team": "Brentford",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 7,
    "mins": 2063,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Ouattara",
    "team": "Brentford",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1613,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Lewis-Potter",
    "team": "Brentford",
    "badge": "\u26bd",
    "pos": "DEF",
    "goals": 3,
    "mins": 1152,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Welbeck",
    "team": "Brighton",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 10,
    "mins": 1735,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "G\u00f3mez Amarilla",
    "team": "Brighton",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1838,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "van Hecke",
    "team": "Brighton",
    "badge": "\u26bd",
    "pos": "DEF",
    "goals": 3,
    "mins": 2490,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Ayari",
    "team": "Brighton",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 3,
    "mins": 1713,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Anthony",
    "team": "Burnley",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 7,
    "mins": 2018,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Flemming",
    "team": "Burnley",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 7,
    "mins": 1092,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Ugochukwu",
    "team": "Burnley",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 3,
    "mins": 1895,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Foster",
    "team": "Burnley",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 3,
    "mins": 1219,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Junqueira de Jesus",
    "team": "Chelsea",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 14,
    "mins": 2230,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Palmer",
    "team": "Chelsea",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 9,
    "mins": 1326,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Fern\u00e1ndez",
    "team": "Chelsea",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 8,
    "mins": 2487,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Lomba Neto",
    "team": "Chelsea",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 2138,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Mateta",
    "team": "Crystal Palace",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 8,
    "mins": 1934,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Sarr",
    "team": "Crystal Palace",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 7,
    "mins": 1726,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Strand Larsen",
    "team": "Crystal Palace",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 4,
    "mins": 1865,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Mu\u00f1oz Mej\u00eda",
    "team": "Crystal Palace",
    "badge": "\u26bd",
    "pos": "DEF",
    "goals": 3,
    "mins": 1779,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Dewsbury-Hall",
    "team": "Everton",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 6,
    "mins": 1918,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Barry",
    "team": "Everton",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 6,
    "mins": 1620,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Ndiaye",
    "team": "Everton",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 2063,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Gomes Betuncal",
    "team": "Everton",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 4,
    "mins": 1115,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Wilson",
    "team": "Fulham",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 9,
    "mins": 2176,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Jim\u00e9nez Rodr\u00edguez",
    "team": "Fulham",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 8,
    "mins": 1964,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Iwobi",
    "team": "Fulham",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 4,
    "mins": 2042,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Chukwueze",
    "team": "Fulham",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 3,
    "mins": 771,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Calvert-Lewin",
    "team": "Leeds",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 10,
    "mins": 2023,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Nmecha",
    "team": "Leeds",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 6,
    "mins": 798,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Aaronson",
    "team": "Leeds",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 4,
    "mins": 1907,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Stach",
    "team": "Leeds",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 4,
    "mins": 2045,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Ekitik\u00e9",
    "team": "Liverpool",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 11,
    "mins": 1790,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Gakpo",
    "team": "Liverpool",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 6,
    "mins": 2054,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Szoboszlai",
    "team": "Liverpool",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 2512,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Salah",
    "team": "Liverpool",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1818,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Haaland",
    "team": "Man City",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 22,
    "mins": 2413,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Semenyo",
    "team": "Man City",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 15,
    "mins": 2590,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Foden",
    "team": "Man City",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 7,
    "mins": 1808,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Reijnders",
    "team": "Man City",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1488,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Mbeumo",
    "team": "Man Utd",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 9,
    "mins": 2121,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Sesko",
    "team": "Man Utd",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 9,
    "mins": 1310,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Borges Fernandes",
    "team": "Man Utd",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 7,
    "mins": 2345,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Casimiro",
    "team": "Man Utd",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 7,
    "mins": 2054,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Guimar\u00e3es Rodriguez Moura",
    "team": "Newcastle",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 9,
    "mins": 2019,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Woltemade",
    "team": "Newcastle",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 7,
    "mins": 1596,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Gordon",
    "team": "Newcastle",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1640,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Barnes",
    "team": "Newcastle",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1573,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Gibbs-White",
    "team": "Nott'm Forest",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 8,
    "mins": 2550,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Hudson-Odoi",
    "team": "Nott'm Forest",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 3,
    "mins": 1679,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Anderson",
    "team": "Nott'm Forest",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 2,
    "mins": 2683,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Maciel da Cruz",
    "team": "Nott'm Forest",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 2,
    "mins": 1724,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "de Andrade",
    "team": "Spurs",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 9,
    "mins": 1436,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "van de Ven",
    "team": "Spurs",
    "badge": "\u26bd",
    "pos": "DEF",
    "goals": 4,
    "mins": 2366,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Romero",
    "team": "Spurs",
    "badge": "\u26bd",
    "pos": "DEF",
    "goals": 4,
    "mins": 1710,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Lobo Alves Palhares Costa Palhinha Gon\u00e7alves",
    "team": "Spurs",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 3,
    "mins": 1774,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Brobbey",
    "team": "Sunderland",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 5,
    "mins": 1270,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Le F\u00e9e",
    "team": "Sunderland",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 4,
    "mins": 2295,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Isidor",
    "team": "Sunderland",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 4,
    "mins": 1056,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Talbi",
    "team": "Sunderland",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 3,
    "mins": 1230,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Bowen",
    "team": "West Ham",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 8,
    "mins": 2689,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Summerville",
    "team": "West Ham",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 5,
    "mins": 1856,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Wilson",
    "team": "West Ham",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 5,
    "mins": 992,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Sou\u010dek",
    "team": "West Ham",
    "badge": "\u26bd",
    "pos": "MID",
    "goals": 4,
    "mins": 1506,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Martins Gomes",
    "team": "Wolves",
    "badge": "\u26bd",
    "pos": "DEF",
    "goals": 3,
    "mins": 596,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Krejc\u00ed",
    "team": "Wolves",
    "badge": "\u26bd",
    "pos": "DEF",
    "goals": 2,
    "mins": 1947,
    "shots": 1.5,
    "dist": 21.0,
    "xgbase": 20
  },
  {
    "name": "Arokodare",
    "team": "Wolves",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 2,
    "mins": 1215,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  },
  {
    "name": "Man\u00e9",
    "team": "Wolves",
    "badge": "\u26bd",
    "pos": "FWD",
    "goals": 2,
    "mins": 1235,
    "shots": 2.5,
    "dist": 14.0,
    "xgbase": 40
  }
    ];

    /* ═══════════════════════════════════════════════════════════
       DASHBOARD LOGIC
    ═══════════════════════════════════════════════════════════ */
    let currentScreen = 'start';
    const SCREENS = {
      start: 'screen-start', menu: 'screen-menu', intro: 'screen-intro',
      eda: 'screen-eda', 'xg-model': 'screen-xg-model', 'xg-predictor': 'screen-xg-predictor',
      'match-model': 'screen-match-model', 'match-predictor': 'screen-match-predictor',
      clusters: 'screen-clusters', conclusions: 'screen-conclusions', outro: 'screen-outro'
    };

    function showScreen(name) {
      document.querySelectorAll('.screen,.section-screen').forEach(s => { 
        s.classList.remove('active'); 
        s.style.display = 'none'; 
      });
      const id = SCREENS[name];
      const el = document.getElementById(id);
      if (el) {
        el.style.display = 'flex';
        el.classList.add('active');
        currentScreen = name;
        if (name === 'eda') initEdaCharts();
        if (name === 'clusters') initClusterCharts();
        if (name === 'menu') startMenuAnimation();
      }
    }

    function ballTransition(target) {
        const ov = document.getElementById('ball-transition');
        const ball = document.getElementById('trans-ball');
        if(!ov || !ball) { showScreen(target); return; }
        ov.style.opacity = '1';
        ov.style.pointerEvents = 'all';
        ball.style.transform = 'scale(42)';
        setTimeout(() => {
            showScreen(target);
            ball.style.transform = 'scale(0)';
            setTimeout(() => { 
              ov.style.opacity = '0'; 
              ov.style.pointerEvents = 'none'; 
            }, 400);
        }, 600);
    }

    window.goToMenu = function() { ballTransition('menu'); };
    window.startApp = function() { ballTransition('intro'); };
    window.goToOutro = function() { ballTransition('outro'); };

    function startMenuAnimation() {
        const p = document.getElementById('menu-player');
        if(!p) return;
        p.className = 'anim-start';
        setTimeout(() => { p.className = 'anim-running'; }, 100);
        setTimeout(() => { p.className = 'anim-stopped'; }, 1500);
    }

    /* ─── EDA CHARTS ─── */
    let edaCharts = [];
    function initEdaCharts() {
      if (edaCharts.length > 0) return;
      const ctx = (id) => {
        const el = document.getElementById(id);
        if(!el) return null;
        return el.getContext('2d');
      };
      
      if(typeof Chart === 'undefined') return;
      
      Chart.defaults.color = '#e8e8e0';
      Chart.defaults.font.family = "'Press Start 2P'";
      Chart.defaults.font.size = 5;

      const colors = { dk: '#080818', p: '#1a0040', cy: '#00aacc', lm: '#00ff88', rd: '#ff3366', gd: '#e8b800' };

      const cfg = (type, data, color) => ({ 
        type, 
        data: { labels: data.l, datasets:[{ data: data.d, backgroundColor:color, borderColor:color, fill: type==='line' }] }, 
        options: { responsive: true, maintainAspectRatio: false, plugins:{legend:{display:false}}, scales:{x:{grid:{display:false}},y:{grid:{color:'rgba(255,255,255,0.1)'}}} } 
      });
      
      const ids = ['eda-1','eda-2','eda-3','eda-4','eda-5','eda-6','eda-7','eda-8','eda-9'];
      ids.forEach((id, idx) => {
        const c = ctx(id);
        if(!c) return;
        try {
            if(idx === 0) edaCharts.push(new Chart(c, cfg('bar', {l:['0','1','2','3','4+'], d:[18,32,25,15,10]}, colors.lm)));
            if(idx === 1) edaCharts.push(new Chart(c, cfg('bar', {l:['MCI','ARS','LIV','CHE','NEW'], d:[1400,1340,1380,1280,1260]}, colors.cy)));
            if(idx === 2) edaCharts.push(new Chart(c, cfg('line', {l:[10,20,30,40], d:[50,15,3,1]}, colors.rd)));
            if(idx === 3) edaCharts.push(new Chart(c, cfg('line', {l:[0,30,60,90], d:[2,10,35,55]}, colors.lm)));
            if(idx === 4) edaCharts.push(new Chart(c, { type: 'scatter', data: { datasets:[{ data:[{x:1.5,y:1.6},{x:2.1,y:2.3},{x:0.9,y:0.8}], backgroundColor:colors.gd }] }, options: { scales:{x:{type:'linear',position:'bottom'}} } }));
            if(idx === 5) edaCharts.push(new Chart(c, { type: 'scatter', data: { datasets:[{ data:[{x:2.5,y:0.7},{x:2.1,y:0.9}], backgroundColor:colors.lm }] }, options: { scales:{x:{type:'linear',position:'bottom'}} } }));
            if(idx === 6) edaCharts.push(new Chart(c, cfg('line', {l:['W1','W2','W3','W4','W5'], d:[1,2,2.5,2.7,3.0]}, colors.cy)));
            if(idx === 7) edaCharts.push(new Chart(c, { type: 'doughnut', data: { labels:['BTTS','Clean'], datasets:[{ data:[58,42], backgroundColor:[colors.rd, colors.p] }] } }));
            if(idx === 8) edaCharts.push(new Chart(c, cfg('line', {l:[0,2,4,6,8], d:[1,1.5,2.1,2.5,2.9]}, colors.gd)));
        } catch(e) { console.error("Error init chart", id, e); }
      });
    }

    /* ─── CLUSTERS ─── */
    function initClusterCharts() {
        const layer = document.getElementById('cluster-points-layer');
        if (!layer || layer.children.length > 0) return;
        for (let i=0; i<60; i++) {
            let dot = document.createElement('div');
            dot.style.position = 'absolute';
            dot.style.width = '3px'; dot.style.height = '3px'; dot.style.borderRadius = '50%';
            dot.style.left = (Math.random()*90 + 5) + '%';
            dot.style.top = (Math.random()*90 + 5) + '%';
            let c = ['#00ff88','#00aacc','#ff3366','#e8b800'];
            dot.style.background = c[Math.floor(Math.random()*4)];
            dot.style.boxShadow = '0 0 5px ' + dot.style.background;
            layer.appendChild(dot);
        }
    }

    /* ─── XG PREDICTOR ─── */
    const playerSel = document.getElementById('xg-player-select');
    if(playerSel) {
        PLAYERS_DATA.forEach(p => {
            let opt = document.createElement('option');
            opt.value = p.name;
            opt.textContent = `${p.name} (${p.team})`;
            playerSel.appendChild(opt);
        });
    }

    const flipCard = document.getElementById('player-flip-card');
    if(flipCard) flipCard.onclick = () => flipCard.classList.toggle('flipped');

    const pBtn = document.getElementById('predict-xg-btn');
    if(pBtn) {
        pBtn.onclick = () => {
            const name = playerSel.value;
            if (!name) return;
            const dist = parseInt(document.getElementById('shot-distance').value);
            const type = document.getElementById('shot-type').value;
            const p = PLAYERS_DATA.find(x => x.name === name);
            
            let prob = p.xgbase * (18 / dist);
            if (type === 'penalty') prob = 79;
            if (type === 'header') prob *= 0.7;
            if (type === 'bigchance') prob *= 1.4;
            prob = Math.min(99, Math.max(1, prob));

            const cpnFront = document.getElementById('card-player-name');
            const ctlFront = document.getElementById('card-team-label');
            const cpFront = document.getElementById('card-pos');
            if(cpnFront) cpnFront.textContent = p.name;
            if(ctlFront) ctlFront.innerHTML = `<span>${p.badge}</span> ${p.team}`;
            if(cpFront) cpFront.textContent = p.pos;

            const bpnBack = document.getElementById('back-player-name');
            const btBack = document.getElementById('back-team');
            const bpBack = document.getElementById('back-pos');
            const bgBack = document.getElementById('back-goals');
            const bmBack = document.getElementById('back-mins');
            const bdBack = document.getElementById('back-dist');
            const cpvBack = document.getElementById('cp-value');

            if(bpnBack) bpnBack.textContent = p.name;
            if(btBack) btBack.textContent = p.team;
            if(bpBack) bpBack.textContent = p.pos;
            if(bgBack) bgBack.textContent = p.goals;
            if(bmBack) bmBack.textContent = p.mins;
            if(bdBack) bdBack.textContent = dist + 'm';
            if(cpvBack) cpvBack.textContent = Math.round(prob) + '%';
            
            drawCircularProgress(prob);
            if (flipCard && !flipCard.classList.contains('flipped')) {
                setTimeout(() => flipCard.classList.add('flipped'), 300);
            }
        };
    }

    function drawCircularProgress(val) {
        const canvas = document.getElementById('xg-canvas');
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0,0,140,140);
        ctx.beginPath(); ctx.arc(70,70,55,0,2*Math.PI);
        ctx.strokeStyle = '#222'; ctx.lineWidth = 10; ctx.stroke();
        ctx.beginPath(); ctx.arc(70,70,55,-Math.PI/2, (-Math.PI/2) + (val/100)*2*Math.PI);
        ctx.strokeStyle = '#00ff88'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke();
    }

    /* ─── MATCH PREDICTOR ─── */
    window.predictMatchOutcome = function() {
        const h = document.getElementById('home-team-select').value;
        const a = document.getElementById('away-team-select').value;
        if (h === a) { alert('Elige equipos diferentes'); return; }

        const resCard = document.getElementById('match-result-card');
        if(resCard) resCard.style.display = 'block';
        
        let prob = 45;
        if (['Man City','Arsenal','Liverpool'].includes(h)) prob += 20;
        if (['Man City','Arsenal','Liverpool'].includes(a)) prob -= 20;
        prob += (Math.random()*10 - 5);
        prob = Math.min(95, Math.max(5, prob));

        const pt = document.getElementById('prediction-text');
        const pf = document.getElementById('match-prob-fill');
        const pv = document.getElementById('prediction-verdict');

        if(pt) pt.textContent = `LOCAL WIN PROBABILITY: ${Math.round(prob)}%`;
        if(pf) pf.style.width = prob + '%';
        if(pv) pv.textContent = prob > 60 ? 'MODEL VERDICT: STRONG HOME FAVORITE' : 'MODEL VERDICT: UNCERTAIN MATCHUP';
    };

    /* ─── INIT ─── */
    document.addEventListener('keydown', (e) => { 
        if (currentScreen === 'start') window.startApp(); 
    });
    const sScr = document.getElementById('screen-start');
    if(sScr) sScr.onclick = () => { if (currentScreen === 'start') window.startApp(); };
    
    document.querySelectorAll('.menu-btn').forEach(b => {
        b.onclick = () => ballTransition(b.dataset.target);
    });

    showScreen('start');
  </script>
</body>
</html>
