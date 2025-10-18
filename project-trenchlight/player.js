// Player Class - Modern Scuba Diver
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 25;
        this.speed = 4;
        this.health = 100;
        this.oxygen = 100;
        this.facingRight = true;
        this.rotation = 0;
        this.targetRotation = 0;
        this.velocityX = 0;
        this.velocityY = 0;
    }
    
    update(game) {
        // Input handling
        let dx = 0;
        let dy = 0;
        
        if (game.keys['W'] || game.keys['ARROWUP']) dy -= 1;
        if (game.keys['S'] || game.keys['ARROWDOWN']) dy += 1;
        if (game.keys['A'] || game.keys['ARROWLEFT']) dx -= 1;
        if (game.keys['D'] || game.keys['ARROWRIGHT']) dx += 1;
        
        // Normalize diagonal movement
        if (dx !== 0 && dy !== 0) {
            dx *= 0.707;
            dy *= 0.707;
        }
        
        // Smooth movement
        this.velocityX += (dx * this.speed - this.velocityX) * 0.2;
        this.velocityY += (dy * this.speed - this.velocityY) * 0.2;
        
        this.x += this.velocityX;
        this.y += this.velocityY;
        
        // Boundaries
        this.x = Math.max(this.size, Math.min(canvas.width - this.size, this.x));
        this.y = Math.max(this.size, Math.min(canvas.height - this.size, this.y));
        
        // Smooth rotation based on movement
        if (dx !== 0) {
            this.targetRotation = dx > 0 ? 0 : Math.PI;
            this.facingRight = dx > 0;
        }
        
        // Interpolate rotation for smooth turning
        const rotDiff = this.targetRotation - this.rotation;
        this.rotation += rotDiff * 0.1;
        
        // Oxygen drain
        this.oxygen -= 0.02;
        this.oxygen = Math.max(0, this.oxygen);
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        // Draw scuba diver (code-drawn sprite)
        // Body (wetsuit - dark blue/black)
        ctx.fillStyle = '#001f3f';
        ctx.fillRect(-this.size * 0.4, -this.size * 0.6, this.size * 0.8, this.size * 1.2);
        
        // Oxygen tank (cyan glow)
        ctx.fillStyle = '#00bfff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ffff';
        ctx.fillRect(-this.size * 0.3, -this.size * 0.5, this.size * 0.2, this.size * 0.8);
        ctx.shadowBlur = 0;
        
        // Helmet (transparent with blue tint)
        ctx.fillStyle = 'rgba(0, 191, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(0, -this.size * 0.7, this.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Flippers
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(-this.size * 0.5, this.size * 0.5, this.size * 0.4, this.size * 0.3);
        ctx.fillRect(this.size * 0.1, this.size * 0.5, this.size * 0.4, this.size * 0.3);
        
        // Glowing visor
        ctx.fillStyle = '#00ffff';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#00ffff';
        ctx.beginPath();
        ctx.arc(0, -this.size * 0.7, this.size * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        ctx.restore();
    }
}
