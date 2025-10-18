// Main Game Engine for Project Trenchlight
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game State
const game = {
    running: true,
    player: null,
    enemies: [],
    submarine: null,
    keys: {},
    backgroundImage: null,
    backgroundLoaded: false
};

// Load Background
const bgImg = new Image();
bgImg.src = 'assets/background.jpg'; // User's uploaded underwater scene
bgImg.onload = () => {
    game.backgroundLoaded = true;
};
game.backgroundImage = bgImg;

// Initialize Game
function init() {
    // Create Player (scuba diver with modern suit)
    game.player = new Player(canvas.width / 2, canvas.height / 2);
    
    // Create Submarine
    game.submarine = new Submarine(canvas.width - 100, 100);
    
    // Spawn Enemies (using your creature sprites)
    spawnEnemies();
    
    // Event Listeners
    document.addEventListener('keydown', (e) => {
        game.keys[e.key.toUpperCase()] = true;
        
        // Repair sequence handling
        if (game.submarine.damaged) {
            game.submarine.handleRepairInput(e.key.toUpperCase());
        }
    });
    
    document.addEventListener('keyup', (e) => {
        game.keys[e.key.toUpperCase()] = false;
    });
    
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Check if clicked on enemy for info
        game.enemies.forEach(enemy => {
            if (Math.hypot(enemy.x - x, enemy.y - y) < enemy.size) {
                showCreatureInfo(enemy);
            }
        });
    });
    
    document.getElementById('restart-btn').addEventListener('click', () => {
        location.reload();
    });
    
    gameLoop();
}

function spawnEnemies() {
    const creatureData = [
        { name: 'Mahi Mahi', type: 'friendly', speed: 2, image: '1000303581.jpeg', info: 'Bioluminescent Mahi Mahi - Neon cyan streaks from radioactive mutation. Fast swimmer, harmless.' },
        { name: 'Mutated Orca', type: 'hostile', speed: 1.5, image: '1000303571.jpeg', info: 'Corrupted Orca - Bioluminescent scars, aggressive behavior from chemical exposure. Danger level: HIGH.' },
        { name: 'Manatee', type: 'friendly', speed: 0.8, image: '1000303575.jpeg', info: 'Bioluminescent Manatee - Gentle giant with glowing cyan patterns. Provides oxygen boost when near.' },
        { name: 'Pelagic Stingray', type: 'hostile', speed: 1.2, image: '1000303583.jpeg', info: 'Mutated Stingray - Purple bioluminescent markings. Electric shock attack. Avoid tail!' },
        { name: 'Leafy Sea Dragon', type: 'pet', speed: 1.0, image: '1000303585.jpeg', info: 'Leafy Sea Dragon (Pet) - Glowing green fins. Companion creature, can detect hidden areas.' }
    ];
    
    creatureData.forEach((data, i) => {
        const enemy = new Enemy(
            Math.random() * (canvas.width - 100) + 50,
            Math.random() * (canvas.height - 100) + 50,
            data
        );
        game.enemies.push(enemy);
    });
}

function gameLoop() {
    if (!game.running) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background
    if (game.backgroundLoaded) {
        ctx.drawImage(game.backgroundImage, 0, 0, canvas.width, canvas.height);
    } else {
        // Fallback gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#006994');
        gradient.addColorStop(1, '#001d3d');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    // Update & Draw Submarine
    game.submarine.update(game);
    game.submarine.draw(ctx);
    
    // Update & Draw Player
    game.player.update(game);
    game.player.draw(ctx);
    
    // Update & Draw Enemies
    game.enemies.forEach(enemy => {
        enemy.update(game);
        enemy.draw(ctx);
    });
    
    // Check collisions
    checkCollisions();
    
    // Update UI
    updateUI(game.player);
    
    // Check game over
    if (game.player.health <= 0 || game.player.oxygen <= 0) {
        endGame();
    }
    
    requestAnimationFrame(gameLoop);
}

function checkCollisions() {
    game.enemies.forEach(enemy => {
        if (enemy.type === 'hostile') {
            const dist = Math.hypot(game.player.x - enemy.x, game.player.y - enemy.y);
            if (dist < game.player.size + enemy.size) {
                game.player.health -= 0.5;
            }
        }
    });
}

function endGame() {
    game.running = false;
    const gameOverDiv = document.getElementById('game-over');
    const message = document.getElementById('game-over-message');
    
    if (game.player.oxygen <= 0) {
        message.textContent = 'Oxygen depleted. You drifted into the abyss...';
    } else {
        message.textContent = 'Health depleted. The creatures overtook you...';
    }
    
    gameOverDiv.classList.remove('hidden');
}

function showCreatureInfo(enemy) {
    const infoDiv = document.getElementById('creature-info');
    const nameEl = document.getElementById('creature-name');
    const descEl = document.getElementById('creature-description');
    
    nameEl.textContent = enemy.data.name;
    descEl.textContent = enemy.data.info;
    
    infoDiv.classList.remove('hidden');
    
    setTimeout(() => {
        infoDiv.classList.add('hidden');
    }, 5000);
}

// Start game when page loads
window.addEventListener('load', init);
