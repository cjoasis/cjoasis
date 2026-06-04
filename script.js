// ==================== DATA ====================
const COLORS = { capA: '#01ff42', capB: '#0802fc', vs: '#ff006c' };

// Player database
const players = [
  { id: 'aaron', name: 'AARON', rating: 3.5, photo: null, ewinrateHistory: {2023: 15.4, 2024: 26.8, 2025: 1.9, 2026: 45},
    loseAgainst: ['JOSS','TAVO','RAQUEL','SEBAS','A JIMENEZ'],
    winAgainst: ['JOSE','JACOBIO','MOISO','GEOVA','KALEPH'],
    dreamTeam: ['SEBAS','HILLARY','KEVIN','LUIS','RAQUEL'] },
  { id: 'geova', name: 'GEOVA', rating: 4.2, photo: null, ewinrateHistory: {2023: 22.1, 2024: 31.5, 2025: 18.3, 2026: 38},
    loseAgainst: ['AARON','JOSS','TAVO','KALEPH'],
    winAgainst: ['RAQUEL','SEBAS','JUGAD1','JUGAD2'],
    dreamTeam: ['MOISO','JACOBIO','JOSE','KALEPH','TAVO'] },
  { id: 'raquel', name: 'RAQUEL', rating: 3.8, photo: null, ewinrateHistory: {2023: 28.5, 2024: 22.1, 2025: 35.2, 2026: 29},
    loseAgainst: ['AARON','GEOVA','JOSS'],
    winAgainst: ['SEBAS','JUGAD1','JUGAD2','TAVO'],
    dreamTeam: ['AARON','HILLARY','KEVIN','LUIS','MOISO'] },
  { id: 'jugad1', name: 'JUGAD1', rating: 3.1, photo: null, ewinrateHistory: {2023: 10.2, 2024: 18.5, 2025: 22.1, 2026: 15},
    loseAgainst: ['AARON','GEOVA','RAQUEL','JOSS','TAVO'],
    winAgainst: ['SEBAS','JUGAD2'],
    dreamTeam: ['SEBAS','JUGAD2','HILLARY','LUIS','MOISO'] },
  { id: 'jugad2', name: 'JUGAD2', rating: 2.9, photo: null, ewinrateHistory: {2023: 8.1, 2024: 15.2, 2025: 12.8, 2026: 20},
    loseAgainst: ['AARON','GEOVA','RAQUEL','JOSS','KALEPH'],
    winAgainst: ['JUGAD1','SEBAS'],
    dreamTeam: ['JUGAD1','HILLARY','LUIS','MOISO','TAVO'] },
  { id: 'joss', name: 'JOSS', rating: 4.5, photo: null, ewinrateHistory: {2023: 42.1, 2024: 38.5, 2025: 45.2, 2026: 50},
    loseAgainst: ['KALEPH','MOISO'],
    winAgainst: ['AARON','GEOVA','RAQUEL','JUGAD1','JUGAD2','TAVO','SEBAS'],
    dreamTeam: ['KALEPH','MOISO','TAVO','JOSE','JACOBIO'] },
  { id: 'tavo', name: 'TAVO', rating: 4.1, photo: null, ewinrateHistory: {2023: 35.2, 2024: 40.1, 2025: 32.5, 2026: 42},
    loseAgainst: ['JOSS','KALEPH','MOISO'],
    winAgainst: ['AARON','GEOVA','RAQUEL','JUGAD1','JUGAD2','SEBAS'],
    dreamTeam: ['JOSS','KALEPH','MOISO','JOSE','JACOBIO'] },
  { id: 'sebas', name: 'SEBAS', rating: 3.6, photo: null, ewinrateHistory: {2023: 25.1, 2024: 28.5, 2025: 20.2, 2026: 30},
    loseAgainst: ['JOSS','TAVO','KALEPH','AARON'],
    winAgainst: ['JUGAD1','JUGAD2','RAQUEL'],
    dreamTeam: ['AARON','HILLARY','KEVIN','LUIS','MOISO'] },
  { id: 'ajimenez', name: 'A JIMENEZ', rating: 3.9, photo: null, ewinrateHistory: {2023: 30.5, 2024: 35.2, 2025: 28.1, 2026: 33},
    loseAgainst: ['JOSS','TAVO','KALEPH'],
    winAgainst: ['RAQUEL','JUGAD1','JUGAD2','SEBAS'],
    dreamTeam: ['JOSS','TAVO','MOISO','JOSE','HILLARY'] },
  { id: 'jose', name: 'JOSE', rating: 4.0, photo: null, ewinrateHistory: {2023: 32.1, 2024: 36.5, 2025: 29.8, 2026: 38},
    loseAgainst: ['JOSS','TAVO'],
    winAgainst: ['AARON','RAQUEL','JUGAD1','JUGAD2','SEBAS'],
    dreamTeam: ['JOSS','TAVO','KALEPH','MOISO','JACOBIO'] },
  { id: 'jacobio', name: 'JACOBIO', rating: 3.7, photo: null, ewinrateHistory: {2023: 27.5, 2024: 30.2, 2025: 25.1, 2026: 32},
    loseAgainst: ['JOSS','TAVO','KALEPH'],
    winAgainst: ['AARON','RAQUEL','JUGAD1','JUGAD2'],
    dreamTeam: ['JOSE','MOISO','KALEPH','TAVO','HILLARY'] },
  { id: 'moiso', name: 'MOISO', rating: 4.3, photo: null, ewinrateHistory: {2023: 38.2, 2024: 42.1, 2025: 36.5, 2026: 45},
    loseAgainst: ['JOSS'],
    winAgainst: ['AARON','GEOVA','RAQUEL','JUGAD1','JUGAD2','SEBAS','TAVO','A JIMENEZ'],
    dreamTeam: ['JOSS','KALEPH','TAVO','JOSE','JACOBIO'] },
  { id: 'kaleph', name: 'KALEPH', rating: 4.6, photo: null, ewinrateHistory: {2023: 45.1, 2024: 48.2, 2025: 42.5, 2026: 52},
    loseAgainst: [],
    winAgainst: ['AARON','GEOVA','RAQUEL','JUGAD1','JUGAD2','SEBAS','TAVO','JOSS','MOISO','A JIMENEZ'],
    dreamTeam: ['JOSS','MOISO','TAVO','JOSE','JACOBIO'] },
  { id: 'hillary', name: 'HILLARY', rating: 3.4, photo: null, ewinrateHistory: {2023: 20.1, 2024: 25.5, 2025: 18.2, 2026: 28},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO'],
    winAgainst: ['JUGAD1','JUGAD2','SEBAS'],
    dreamTeam: ['AARON','KEVIN','LUIS','RAQUEL','MOISO'] },
  { id: 'kevin', name: 'KEVIN', rating: 3.6, photo: null, ewinrateHistory: {2023: 22.5, 2024: 28.1, 2025: 20.5, 2026: 30},
    loseAgainst: ['JOSS','TAVO','KALEPH'],
    winAgainst: ['JUGAD1','JUGAD2','SEBAS','RAQUEL'],
    dreamTeam: ['AARON','HILLARY','LUIS','RAQUEL','MOISO'] },
  { id: 'luis', name: 'LUIS', rating: 3.3, photo: null, ewinrateHistory: {2023: 18.5, 2024: 22.1, 2025: 16.8, 2026: 25},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO'],
    winAgainst: ['JUGAD1','JUGAD2','SEBAS'],
    dreamTeam: ['AARON','HILLARY','KEVIN','RAQUEL','MOISO'] },
  { id: 'player17', name: 'MATEO', rating: 3.2, photo: null, ewinrateHistory: {2023: 16.5, 2024: 20.1, 2025: 15.2, 2026: 22},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO','AARON'],
    winAgainst: ['JUGAD1','JUGAD2','SEBAS'],
    dreamTeam: ['HILLARY','LUIS','KEVIN','RAQUEL','MOISO'] },
  { id: 'player18', name: 'DIEGO', rating: 3.0, photo: null, ewinrateHistory: {2023: 14.2, 2024: 18.5, 2025: 12.1, 2026: 20},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO','AARON','GEOVA'],
    winAgainst: ['JUGAD1','JUGAD2'],
    dreamTeam: ['MATEO','HILLARY','LUIS','KEVIN','SEBAS'] },
  { id: 'player19', name: 'CARLOS', rating: 3.4, photo: null, ewinrateHistory: {2023: 19.5, 2024: 24.2, 2025: 17.8, 2026: 26},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO','AARON'],
    winAgainst: ['JUGAD1','JUGAD2','SEBAS','DIEGO'],
    dreamTeam: ['MATEO','HILLARY','LUIS','KEVIN','RAQUEL'] },
  { id: 'player20', name: 'FERNANDO', rating: 3.1, photo: null, ewinrateHistory: {2023: 15.1, 2024: 19.8, 2025: 13.5, 2026: 21},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO','AARON','GEOVA'],
    winAgainst: ['JUGAD1','JUGAD2','DIEGO'],
    dreamTeam: ['MATEO','CARLOS','HILLARY','LUIS','SEBAS'] },
  { id: 'player21', name: 'ALEJANDRO', rating: 3.5, photo: null, ewinrateHistory: {2023: 21.2, 2024: 26.5, 2025: 19.1, 2026: 28},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO'],
    winAgainst: ['JUGAD1','JUGAD2','SEBAS','DIEGO','FERNANDO'],
    dreamTeam: ['CARLOS','MATEO','HILLARY','LUIS','KEVIN'] },
  { id: 'player22', name: 'RICARDO', rating: 2.8, photo: null, ewinrateHistory: {2023: 10.5, 2024: 14.2, 2025: 8.9, 2026: 16},
    loseAgainst: ['JOSS','TAVO','KALEPH','MOISO','AARON','GEOVA','RAQUEL'],
    winAgainst: ['JUGAD2','FERNANDO'],
    dreamTeam: ['DIEGO','FERNANDO','JUGAD1','MATEO','CARLOS'] },
];

// Captain state
let captainA = 'aaron';
let captainB = 'geova';
let captainAStreak = 0;
let captainBStreak = 0;

// Match results: 'a' = Captain A wins, 'b' = Captain B wins, 'd' = draw, null = upcoming
const matches = [
  { id: 1, result: 'b', scoreA: 14, scoreB: 18, winner: 'GEOVA',
    teamA: [{name:'AARON', mvp:true}, {name:'PLAYER_X'}, {name:'SEBAS'}],
    teamB: [{name:'GEOVA', mvp:true}, {name:'KEVIN'}, {name:'RAQUEL'}] },
  { id: 2, result: 'a', scoreA: 16, scoreB: 12, winner: 'AARON',
    teamA: [{name:'AARON', mvp:true}, {name:'HILLARY'}, {name:'LUIS'}],
    teamB: [{name:'GEOVA'}, {name:'TAVO'}, {name:'JUGAD1'}] },
  { id: 3, result: 'd', scoreA: 15, scoreB: 15, winner: 'EMPATE',
    teamA: [{name:'AARON'}, {name:'KEVIN'}, {name:'MOISO'}],
    teamB: [{name:'GEOVA', mvp:true}, {name:'JACOBIO'}, {name:'SEBAS'}] },
  { id: 4, result: 'a', scoreA: 17, scoreB: 13, winner: 'AARON',
    teamA: [{name:'AARON', mvp:true}, {name:'RAQUEL'}, {name:'JUGAD2'}],
    teamB: [{name:'GEOVA'}, {name:'KALEPH'}, {name:'TAVO'}] },
  { id: 5, result: 'b', scoreA: 11, scoreB: 19, winner: 'GEOVA',
    teamA: [{name:'AARON'}, {name:'SEBAS'}, {name:'DIEGO'}],
    teamB: [{name:'GEOVA', mvp:true}, {name:'JOSS'}, {name:'MOISO'}] },
  { id: 6, result: 'b', scoreA: 14.6, scoreB: 15.2, winner: 'GEOVA',
    teamA: [{name:'AARON', mvp:true}, {name:'PLAYER_X'}, {name:'SEBAS'}, {name:'JUGAD1'}],
    teamB: [{name:'GEOVA', mvp:true}, {name:'KEVIN'}, {name:'RAQUEL'}, {name:'PLAYER_Y'}] },
  { id: 7, result: null, scoreA: null, scoreB: null, winner: null,
    teamA: [], teamB: [] },
];

let selectedMatch = 6;
let selectedPlayer = 'aaron';

// ==================== EWINRATE CALCULATION ====================
function calculateEwinrate(playerId) {
  const player = players.find(p => p.id === playerId);
  if (!player) return 0;
  // Using the latest year's ewinrate from history
  const years = Object.keys(player.ewinrateHistory);
  const latestYear = years[years.length - 1];
  return player.ewinrateHistory[latestYear] || 0;
}

function updateEwinrateDisplay() {
  const ewinA = calculateEwinrate(captainA);
  const ewinB = calculateEwinrate(captainB);
  const total = ewinA + ewinB;
  const gap = Math.max(0, 100 - total);

  document.getElementById('ewinA').textContent = ewinA.toFixed(1) + '%';
  document.getElementById('ewinB').textContent = ewinB.toFixed(1) + '%';
  document.getElementById('progressA').style.width = ewinA + '%';
  document.getElementById('progressGap').style.width = gap + '%';
  document.getElementById('progressB').style.width = (total >= 100 ? (100 - ewinA) : ewinB) + '%';

  document.getElementById('capAStreak').textContent = '🔥Copas: ' + captainAStreak;
  document.getElementById('capBStreak').textContent = 'Copas: ' + captainBStreak;
}



function updateCaptainDisplay() {
  const capAPlayer = players.find(p => p.id === captainA);
  const capBPlayer = players.find(p => p.id === captainB);
  document.getElementById('capAName').textContent = capAPlayer ? capAPlayer.name : '???';
  document.getElementById('capBName').textContent = capBPlayer ? capBPlayer.name : '???';
}

// ==================== MATCH CIRCLES ====================
function renderMatchCircles() {
  const container = document.getElementById('matchCircles');
  container.innerHTML = '';

  matches.forEach(match => {
    const circle = document.createElement('div');
    circle.className = 'match-circle';

    if (match.result === 'a') circle.classList.add('win-a');
    else if (match.result === 'b') circle.classList.add('win-b');
    else if (match.result === 'd') circle.classList.add('draw');
    else circle.classList.add('upcoming');

    if (match.id === selectedMatch) circle.classList.add('active');
    circle.textContent = match.id;

    circle.addEventListener('click', () => {
      selectedMatch = match.id;
      renderMatchCircles();
      renderMatchDetail();
    });

    container.appendChild(circle);
  });
}

// ==================== MATCH DETAIL ====================
function renderMatchDetail() {
  const match = matches.find(m => m.id === selectedMatch);
  const detail = document.getElementById('matchDetail');

  if (!match || match.result === null) {
    detail.classList.remove('expanded');
    detail.innerHTML = '<div style="text-align:center;padding:30px;color:var(--text-gray);">Próximo partido - Sin resultado aún</div>';
    detail.classList.add('expanded');
    return;
  }

  const winnerClass = match.result === 'a' ? 'winner-a' : (match.result === 'b' ? 'winner-b' : '');
  const winnerText = match.result === 'd' ? 'EMPATE' : `GANÓ ${match.winner}`;

  // Generate field players
  const allTeamPlayers = [...match.teamA, ...match.teamB];
  const fieldPlayersA = generateFieldPositions(match.teamA, 'left');
  const fieldPlayersB = generateFieldPositions(match.teamB, 'right');

  detail.innerHTML = `
    <div class="match-detail-header">
      <span class="match-score">${match.scoreA} - ${match.scoreB}</span>
      <span class="match-winner-text ${winnerClass}">${winnerText}</span>
    </div>
    <div class="field-container">
      <div class="field">
        <div class="field-half-line"></div>
        <div class="vs-field-text">VS</div>
        ${fieldPlayersA.map(p => `
          <div class="player-on-field" style="left:${p.x}%;top:${p.y}%">
            <div class="player-avatar ${p.mvp ? 'mvp' : ''}">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36'%3E%3Crect fill='%23555' width='36' height='36'/%3E%3Ctext x='18' y='22' text-anchor='middle' fill='%23ccc' font-size='14'%3E👤%3C/text%3E%3C/svg%3E" alt="${p.name}">
            </div>
            <div class="player-name-small">${p.name}</div>
          </div>
        `).join('')}
        ${fieldPlayersB.map(p => `
          <div class="player-on-field" style="left:${p.x}%;top:${p.y}%">
            <div class="player-avatar ${p.mvp ? 'mvp' : ''}">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36'%3E%3Crect fill='%23555' width='36' height='36'/%3E%3Ctext x='18' y='22' text-anchor='middle' fill='%23ccc' font-size='14'%3E👤%3C/text%3E%3C/svg%3E" alt="${p.name}">
            </div>
            <div class="player-name-small">${p.name}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="team-score-bar">
      <span class="score-a">${match.scoreA}</span>
      <span class="vs-small">vs</span>
      <span class="score-b">${match.scoreB}</span>
      <span class="label">PUNTAJE DE EQUIPO</span>
    </div>
  `;

  detail.classList.add('expanded');
}

function generateFieldPositions(team, side) {
  const positions = [];
  const count = team.length;

  if (side === 'left') {
    // Captain at top-left area
    if (count >= 1) positions.push({name: team[0].name, mvp: team[0].mvp, x: 15, y: 25});
    if (count >= 2) positions.push({name: team[1].name, mvp: team[1].mvp, x: 25, y: 50});
    if (count >= 3) positions.push({name: team[2].name, mvp: team[2].mvp, x: 15, y: 75});
    if (count >= 4) positions.push({name: team[3].name, mvp: team[3].mvp, x: 30, y: 35});
  } else {
    // Captain at top-right area
    if (count >= 1) positions.push({name: team[0].name, mvp: team[0].mvp, x: 85, y: 25});
    if (count >= 2) positions.push({name: team[1].name, mvp: team[1].mvp, x: 75, y: 50});
    if (count >= 3) positions.push({name: team[2].name, mvp: team[2].mvp, x: 85, y: 75});
    if (count >= 4) positions.push({name: team[3].name, mvp: team[3].mvp, x: 70, y: 35});
  }

  return positions;
}

// ==================== PLAYER LIST ====================
function renderPlayerList() {
  const container = document.getElementById('playerList');
  container.innerHTML = '';

  players.forEach(player => {
    const card = document.createElement('div');
    card.className = 'player-card' + (player.id === selectedPlayer ? ' selected' : '');
    card.innerHTML = `
      <div class="card-photo">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='42' height='42'%3E%3Crect fill='%23444' width='42' height='42'/%3E%3Ctext x='21' y='27' text-anchor='middle' fill='%23aaa' font-size='16'%3E👤%3C/text%3E%3C/svg%3E" alt="${player.name}">
      </div>
      <div class="card-name">${player.name}</div>
      <div class="card-rating">${player.rating}</div>
    `;
    card.addEventListener('click', () => {
      selectedPlayer = player.id;
      renderPlayerList();
      renderPlayerData();
    });
    container.appendChild(card);
  });
}

// ==================== PLAYER DATA PANEL ====================
function renderPlayerData() {
  const player = players.find(p => p.id === selectedPlayer);
  if (!player) return;

  const panel = document.getElementById('playerDataPanel');
  const years = Object.keys(player.ewinrateHistory);

  panel.innerHTML = `
    <div class="player-profile-header">
      <div class="player-profile-photo">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70'%3E%3Crect fill='%23444' width='70' height='70'/%3E%3Ctext x='35' y='45' text-anchor='middle' fill='%23aaa' font-size='28'%3E👤%3C/text%3E%3C/svg%3E" alt="${player.name}">
      </div>
      <div class="player-profile-info">
        <div class="profile-rating">${player.rating} <span>/ 5.0</span></div>
        <div class="profile-name">${player.name}</div>
      </div>
    </div>

    <div class="graph-section">
      <div class="graph-title">Rendimiento por Temporada</div>
      <div class="graph-container">
        <canvas id="perfGraph"></canvas>
      </div>
      <div class="graph-years">
        ${years.map(y => `
          <div class="graph-year-label">
            <div class="year">${y}</div>
            <div class="ewin">${player.ewinrateHistory[y]}%</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="rival-analysis">
      <div class="rival-column lose">
        <h4>PIERDE CONTRA</h4>
        <div class="rival-list">
          ${player.loseAgainst.map(r => `<span class="rival-tag">${r}</span>`).join('')}
        </div>
      </div>
      <div class="rival-column win">
        <h4>GANA CONTRA</h4>
        <div class="rival-list">
          ${player.winAgainst.map(r => `<span class="rival-tag">${r}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="dream-team-section">
      <h4>GANA CON</h4>
      <div class="dream-team-grid">
        ${player.dreamTeam.map(name => `
          <div class="dream-player">
            <div class="dream-avatar">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect fill='%23444' width='48' height='48'/%3E%3Ctext x='24' y='30' text-anchor='middle' fill='%23aaa' font-size='18'%3E👤%3C/text%3E%3C/svg%3E" alt="${name}">
            </div>
            <div class="dream-name">${name}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Draw performance graph
  setTimeout(() => drawPerformanceGraph(player), 100);
}

function drawPerformanceGraph(player) {
  const canvas = document.getElementById('perfGraph');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = rect.height;
  const years = Object.keys(player.ewinrateHistory);
  const values = years.map(y => player.ewinrateHistory[y]);

  const maxVal = Math.max(...values, 50);
  const minVal = Math.min(...values, 0);
  const padding = 10;

  // Clear
  ctx.clearRect(0, 0, width, height);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding + (height - 2 * padding) * (i / 4);
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Zero line
  const zeroY = padding + (height - 2 * padding) * ((maxVal - 0) / (maxVal - minVal));
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, zeroY);
  ctx.lineTo(width - padding, zeroY);
  ctx.stroke();

  // Performance line
  const xStep = (width - 2 * padding) / (values.length - 1 || 1);
  const points = values.map((v, i) => ({
    x: padding + i * xStep,
    y: padding + (height - 2 * padding) * ((maxVal - v) / (maxVal - minVal))
  }));

  // Gradient fill
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, 'rgba(1,255,66,0.3)');
  gradient.addColorStop(1, 'rgba(1,255,66,0)');

  ctx.beginPath();
  ctx.moveTo(points[0].x, height - padding);
  points.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length - 1].x, height - padding);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.strokeStyle = COLORS.capA;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Dots
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.capA;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}

// ==================== INITIALIZATION ====================
function init() {
  updateCaptainDisplay();
  updateEwinrateDisplay();
  renderMatchCircles();
  renderMatchDetail();
  renderPlayerList();
  renderPlayerData();
}

window.addEventListener('load', init);
window.addEventListener('resize', () => {
  const player = players.find(p => p.id === selectedPlayer);
  if (player) drawPerformanceGraph(player);
});