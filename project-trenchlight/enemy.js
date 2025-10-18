// Enemy Class - Marine Creatures
class Enemy {
    constructor(x, y, data) {
        this.x = x;
        this.y = y;
        this.data = data;
        this.size = 30;
        this.speed = data.speed;
        this.type = data.type;
        this.angle = Math.random() * Math.PI * 2;
        this.wanderAngle = Math.random() * Math.PI * 2;
        this.image = new Image();
        this.image.src = `assets/creatures/${data.image}`;
        this.imageLoaded = false;
        this.image.onload = () => { this.imageLoaded = true; };
    }
    
    update(game) {
        if (this.type === 'hostile') {
            // Chase player
            const dx = game.player.x - this.x;
            const dy = game.player.y - this.y;
            const angle = Math.atan2(dy, dx);
            
            this.x += Math.cos(angle) * this.speed;
            this.y += Math.sin(angle) * this.speed;
        } else {
            // Wander randomly
            this.wanderAngle += (Math.random() - 0.5) * 0.2;
            this.x += Math.cos(this.wanderAngle) * this.speed;
            this.y += Math.sin(this.wanderAngle) * this.speed;
            
            // Boundary bounce
            if (this.x < this.size || this.x > canvas.width - this.size) {
                this.wanderAngle = Math.PI - this.wanderAngle;
            }
            if (this.y < this.size || this.y > canvas.height - this.size) {
                this.wanderAngle = -this.wanderAngle;
            }
        }
        
        // Keep in bounds
        this.x = Math.max(this.size, Math.min(canvas.width - this.size, this.x));
        this.y = Math.max(this.size, Math.min(canvas.height - this.size, this.y));
    }
    
    draw(ctx) {
        if (this.imageLoaded) {
            ctx.drawImage(this.image, this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
        } else {
            // Fallback placeholder
            ctx.fillStyle = this.type === 'hostile' ? '#ff0000' : '#00ff88';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}
