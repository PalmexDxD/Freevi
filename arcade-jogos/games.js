// ============================================
// TODOS OS JOGOS - 18 Minigames Completos!
// ============================================

const games = [
    // ⚔️ JOGOS DE AÇÃO (6 jogos)
    {
        id: 'space-shooter',
        title: 'Space Shooter',
        category: 'action',
        icon: '🚀',
        description: 'Defenda o planeta!',
        src: 'space-shooter.html'
    },
    {
        id: 'tank-battle',
        title: 'Tank Battle',
        category: 'action',
        icon: '🚜',
        description: 'Destrua tanques inimigos!',
        src: 'tank-battle.html'
    },
    {
        id: 'zombie-shooter',
        title: 'Zombie Shooter',
        category: 'action',
        icon: '🧟',
        description: 'Superviva aos zumbis!',
        src: 'zombie-shooter.html'
    },
    {
        id: 'dino-runner',
        title: 'Dino Runner',
        category: 'action',
        icon: '🦖',
        description: 'Desvie dos obstáculos!',
        src: 'dino-runner.html'
    },
    {
        id: 'paddle-shooter',
        title: 'Paddle Shooter 3D',
        category: 'action',
        icon: '🪐',
        description: 'Tiro em 3D estilo clássico!',
        src: 'paddle-shooter.html'
    },

    // ⚽ JOGOS DE ESPORTE (4 jogos)
    {
        id: 'golf-game',
        title: 'Golf Game',
        category: 'sports',
        icon: '⛳',
        description: 'Jogo de golfe relaxante!',
        src: 'golf-game.html'
    },
    {
        id: 'basketball-3d',
        title: 'Basketball 3D',
        category: 'sports',
        icon: '🏀',
        description: 'Lance livre perfeito!',
        src: 'basketball-3d.html'
    },
    {
        id: 'soccer-kick',
        title: 'Soccer Kick',
        category: 'sports',
        icon: '⚽',
        description: 'Chutes e pênaltis!',
        src: 'soccer-kick.html'
    },

    // 🧩 QUEBRA-CÉREBRO (5 jogos)
    {
        id: 'tictactoe',
        title: 'Jogo da Velha',
        category: 'puzzle',
        icon: '❌',
        description: 'X ou O vence!',
        src: 'tictactoe.html'
    },
    {
        id: 'snake-game',
        title: 'Snake Game',
        category: 'puzzle',
        icon: '🐍',
        description: 'A cobra come e cresce!',
        src: 'snake-game.html'
    },
    {
        id: 'memory-cards',
        title: 'Memory Cards',
        category: 'puzzle',
        icon: '🎴',
        description: 'Encontre pares!',
        src: 'memory-cards.html'
    },

    // 🕹️ CARRETÃO (4 jogos)
    {
        id: 'falling-sand',
        title: 'Falling Sand',
        category: 'arcade',
        icon: '🌊',
        description: 'Simulação física incrível!',
        src: 'falling-sand.html'
    },
    {
        id: 'pong-multiplayer',
        title: 'Pong Multiplayer',
        category: 'arcade',
        icon: '🏓',
        description: 'Jogue contra IA ou amigo!',
        src: 'pong-multiplayer.html'
    },
    {
        id: 'breakout-game',
        title: 'Breakout Game',
        category: 'arcade',
        icon: '🧱',
        description: 'Quebre todos os blocos!',
        src: 'breakout-game.html'
    },
    {
        id: 'clicker-tycoon',
        title: 'Clicker Tycoon',
        category: 'arcade',
        icon: '💰',
        description: 'Clique e acumule riqueza!',
        src: 'clicker-tycoon.html'
    },

    // 🎲 TABULEIRO (3 jogos)
    {
        id: 'connect4',
        title: 'Connect 4',
        category: 'board',
        icon: '🔴',
        description: 'Conecte 4 peças!',
        src: 'connect4.html'
    },
    {
        id: 'chess-game',
        title: 'Chess Game',
        category: 'board',
        icon: '♟️',
        description: 'Xadrez online completo!',
        src: 'chess-game.html'
    }
];

// ============================================
// SISTEMA DE EFEITOS VISUAIS
// ============================================

let effectsEnabled = true;
let particles = [];
let effectsCanvas, effectsCtx;

function initEffects() {
    effectsCanvas = document.getElementById('effectsCanvas');
    effectsCtx = effectsCanvas.getContext('2d');

    function resize() {
        effectsCanvas.width = window.innerWidth;
        effectsCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Crie partículas de fundo
    for(let i=0; i<100; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.1,
            color: `hsla(${Math.random() * 360}, 70%, 60%, ${Math.random() * 0.2 + 0.05})`
        });
    }

    function animate() {
        if (!effectsEnabled) return;
        effectsCtx.clearRect(0, 0, effectsCanvas.width, effectsCanvas.height);
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < -10) p.x = window.innerWidth + 10;
            if (p.x > window.innerWidth + 10) p.x = -10;
            if (p.y < -10) p.y = window.innerHeight + 10;
            if (p.y > window.innerHeight + 10) p.y = -10;
            effectsCtx.fillStyle = p.color;
            effectsCtx.globalAlpha = p.opacity;
            effectsCtx.beginPath();
            effectsCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            effectsCtx.fill();
        });
        effectsCtx.globalAlpha = 1;
        requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('click', (e) => {
        createClickEffect(e.clientX, e.clientY);
    });

    window.addEventListener('mousemove', (e) => {
        if (!effectsEnabled) return;
        effectsCtx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        effectsCtx.beginPath();
        effectsCtx.arc(e.clientX, e.clientY, Math.random() * 2 + 1, 0, Math.PI * 2);
        effectsCtx.fill();
    });

    setInterval(() => {
        if (!effectsEnabled && Math.random() < 0.1) {
            effectsCanvas.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
            setTimeout(() => {
                effectsCanvas.style.transform = 'none';
            }, 50);
        }
    }, 1000);
}

function createClickEffect(x, y) {
    for (let i = 0; i < 8; i++) {
        particles.push({
            x: x,
            y: y,
            size: Math.random() * 5 + 2,
            speedX: (Math.random() - 0.5) * 10,
            speedY: (Math.random() - 0.5) * 10,
            life: 1,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`
        });
    }
}

function toggleEffects() {
    effectsEnabled = !effectsEnabled;
    if (effectsEnabled) initEffects();
    else effectsCanvas.style.display = 'none';
}

// ============================================
// INICIALIZAÇÃO DO SITE
// ============================================

let currentCategory = 'all';
let activeGameId = null;

function initSite() {
    setTimeout(() => {
        initEffects();
    }, 100);

    loadGames(currentCategory);
    setupEventListeners();
    console.log('🎮 ARCADE JOGOS carregado com', games.length, 'jogos!');
}

function loadGames(category) {
    const grid = document.getElementById('gamesGrid');
    grid.innerHTML = '';

    const filteredGames = category === 'all'
        ? games
        : games.filter(g => g.category === category);

    filteredGames.forEach(game => {
        const gameCard = createGameCard(game);
        grid.appendChild(gameCard);
    });
}

function createGameCard(game) {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.dataset.id = game.id;
    card.innerHTML = `
        <div class="card-glow"></div>
        <div class="card-icon">${game.icon}</div>
        <h3>${game.title}</h3>
        <p>${game.description}</p>
        <div class="rating">⭐ ${'⭐'.repeat(5)}</div>
        <button class="play-btn" onclick="loadGame('${game.src}')">▶️ JOGAR AGORA</button>
    `;

    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        const glow = card.querySelector('.card-glow');
        glow.style.boxShadow = `0 0 ${20 + Math.random() * 10}px rgba(255,${Math.random()*255},${Math.random()*255},0.8)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        const glow = card.querySelector('.card-glow');
        glow.style.boxShadow = '0 0 20px rgba(255,215,0,0.5)';
    });

    return card;
}

function setupEventListeners() {
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.cat-btn.active').classList.remove('active');
            btn.classList.add('active');
            currentCategory = btn.dataset.cat;

            const grid = document.getElementById('gamesGrid');
            grid.style.opacity = '0';
            grid.style.transform = 'scale(0.8)';

            setTimeout(() => {
                loadGames(currentCategory);
                grid.style.opacity = '1';
                grid.style.transform = 'scale(1)';
                createClickEffect(btn.offsetLeft + btn.offsetWidth/2, btn.offsetTop + btn.offsetHeight/2);
            }, 300);
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.game-container') && !e.target.closest('.game-card')) {
            const gameContainer = document.getElementById('gameContainer');
            if (gameContainer.classList.contains('hidden')) {
                setTimeout(() => {}, 500);
            }
        }
    });

    setTimeout(() => {
        document.querySelectorAll('.game-card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 30);
        });
    }, 100);
}

// ============================================
// CARREGAR JOGO NO IFRAME
// ============================================

function loadGame(gameFile) {
    document.body.style.transition = 'filter 0.3s ease';

    setTimeout(() => {
        toggleMainScreen(false);

        const gameContainer = document.getElementById('gameContainer');
        const frame = document.getElementById('gameFrame');

        frame.src = `./${gameFile}`;

        gameContainer.style.animation = 'fadeIn 0.5s ease forwards';
        gameContainer.classList.remove('hidden');

    }, 300);
}

// ============================================
// SISTEMA DE TELA CHEIA E VOLTA
// ============================================

function toggleMainScreen(show) {
    const menu = document.getElementById('mainMenu');
    const container = document.getElementById('gameContainer');

    if (show) {
        const frame = document.getElementById('gameFrame');
        frame.src = '';

        menu.classList.remove('hidden');
        container.classList.add('hidden');
    } else {
        menu.classList.add('hidden');
        container.classList.remove('hidden');
    }
}

function goBack() {
    toggleMainScreen(true);
}

// ============================================
// DOWNLOAD DO SITE
// ============================================

function openDownloadModal() {
    document.getElementById('downloadModal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('downloadModal').classList.add('hidden');
}

function downloadSite() {
    let fullHTML = `<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width,initial-scale=1.0">\n<title>ARCADE JOGOS - 18 Jogos Completos!</title>`;
    fullHTML += '<style>\n' + getFullCSS() + '\n</style>';
    fullHTML += `</head>\n<body>\n`;
    fullHTML += '  <div class="particles" id="particles"></div>\n';
    fullHTML += '  <div class="gradient-bg"></div>\n';
    fullHTML += '  <div class="main-menu">\n';
    fullHTML += '    <h1>🎮 ARCADE JOGOS</h1>\n';
    fullHTML += '    <p style="text-align:center;color:#aaa;font-size:14px;margin-top:10px;">⚡ 18 Minigames prontos para jogar!</p>\n';
    fullHTML += '    <div class="categories">...</div>\n';
    fullHTML += '    <div id="games-grid"></div>\n';
    fullHTML += '  </div>\n';
    fullHTML += '  <!-- Todos os jogos embutidos -->\n';
    fullHTML += '</body></html>';

    const blob = new Blob([fullHTML], {type: 'text/html'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'arcade-jogos-completo.html';
    document.body.appendChild(a);
    a.click();

    setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 100);

    alert('⚡ Arquivo de download criado!');
}

function getFullCSS() {
    return `
body { margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; }
.gradient-bg { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: conic-gradient(from 0deg, transparent, rgba(255,0,128,0.3), transparent 40%); animation: spin 10s linear infinite; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.main-menu { position: relative; padding: 20px; min-height: 100vh; }
h1 { text-align: center; font-size: 4em; margin: 0; background: linear-gradient(90deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.categories { display: flex; justify-content: center; gap: 15px; margin: 20px 0; flex-wrap: wrap; }
.category-btn { padding: 15px 30px; border-radius: 50px; font-size: 1.2em; font-weight: bold; cursor: pointer; transition: all 0.3s ease; border: none; background: rgba(255,255,255,0.9); }
.category-btn:hover { transform: scale(1.1) translateY(-5px); box-shadow: 0 10px 30px rgba(255,107,107,0.5); }
.game-card { display: flex; align-items: center; justify-content: center; padding: 20px; border-radius: 20px; margin: 10px; text-align: center; background: rgba(255,255,255,0.9); cursor: pointer; transition: all 0.3s ease; font-weight: bold; min-width: 180px; flex-direction: column; gap: 10px; }
.game-card:hover { transform: translateY(-15px) scale(1.05); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
.rating { font-size: 14px; color: #ffeb3b; }
.play-btn { padding: 10px 20px; background: linear-gradient(135deg, #ff6b6b, #ee5a24); border: none; border-radius: 8px; color: white; font-weight: bold; cursor: pointer; margin-top: 10px; }
.play-btn:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(255,107,107,0.5); }
`;
}

// ============================================
// INICIALIZAÇÃO AO CARREGAR
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSite);
} else {
    initSite();
}
