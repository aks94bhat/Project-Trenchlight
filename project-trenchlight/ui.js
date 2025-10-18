// UI Update Functions
function updateUI(player) {
    const healthBar = document.getElementById('health-bar');
    const oxygenBar = document.getElementById('oxygen-bar');
    const healthValue = document.getElementById('health-value');
    const oxygenValue = document.getElementById('oxygen-value');
    
    healthBar.style.width = `${player.health}%`;
    oxygenBar.style.width = `${player.oxygen}%`;
    healthValue.textContent = Math.round(player.health);
    oxygenValue.textContent = Math.round(player.oxygen);
}
