// Submarine Class
class Submarine {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.damaged = false;
        this.repairSequence = ['A', 'S', 'D'];
        this.repairIndex = 0;
        this.damageTimer = 0;
    }
    
    update(game) {
        this.damageTimer++;
        
        // Random damage trigger
        if (!this.damaged && this.damageTimer > 600 && Math.random() < 0.005) {
            this.triggerDamage();
        }
    }
    
    triggerDamage() {
        this.damaged = true;
        this.repairIndex = 0;
        document.getElementById('damage-alert').classList.remove('hidden');
    }
    
    handleRepairInput(key) {
        if (key === this.repairSequence[this.repairIndex]) {
            this.repairIndex++;
            if (this.repairIndex >= this.repairSequence.length) {
                this.repairComplete();
            }
        } else {
            this.repairIndex = 0;
        }
    }
    
    repairComplete() {
        this.damaged = false;
        this.damageTimer = 0;
        document.getElementById('damage-alert').classList.add('hidden');
    }
    
    draw(ctx) {
        // Draw submarine (simplified)
        ctx.fillStyle = '#4a4a4a';
        ctx.fillRect(this.x - 40, this.y - 20, 80, 40);
        
        // Windows
        ctx.fillStyle = this.damaged ? '#ff0000' : '#00ffff';
        ctx.fillRect(this.x - 20, this.y - 10, 15, 20);
        ctx.fillRect(this.x + 5, this.y - 10, 15, 20);
    }
}
