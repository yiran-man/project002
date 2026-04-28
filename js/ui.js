/**
 * UI类
 * 负责渲染游戏的用户界面，包括分数、生命值等
 */

class UI {
    constructor() {
        // UI元素位置和尺寸
        this.scorePosition = { x: 20, y: 30 };
        this.livesPosition = { x: 20, y: 60 };
        this.coinsPosition = { x: 20, y: 90 };
        
        // 字体样式
        this.font = 'bold 20px Arial';
        this.fontColor = 'white';
        this.strokeColor = 'black';
        this.strokeWidth = 3;
        
        // 背景样式
        this.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        this.padding = 10;
    }
    
    /**
     * 渲染UI
     */
    render(ctx, score, lives, coins) {
        // 保存上下文
        ctx.save();
        
        // 渲染分数
        this.renderScore(ctx, score);
        
        // 渲染生命值
        this.renderLives(ctx, lives);
        
        // 渲染金币数量
        this.renderCoins(ctx, coins);
        
        // 恢复上下文
        ctx.restore();
    }
    
    /**
     * 渲染分数
     */
    renderScore(ctx, score) {
        // 创建分数文本
        const scoreText = `分数: ${score}`;
        
        // 设置字体
        ctx.font = this.font;
        
        // 计算文本尺寸
        const textMetrics = ctx.measureText(scoreText);
        const textWidth = textMetrics.width;
        const textHeight = 20; // 近似高度
        
        // 绘制背景
        ctx.fillStyle = this.backgroundColor;
        ctx.fillRect(
            this.scorePosition.x - this.padding,
            this.scorePosition.y - this.padding,
            textWidth + this.padding * 2,
            textHeight + this.padding * 2
        );
        
        // 绘制文本（带描边）
        this.renderTextWithStroke(
            ctx,
            scoreText,
            this.scorePosition.x,
            this.scorePosition.y + textHeight / 2
        );
    }
    
    /**
     * 渲染生命值
     */
    renderLives(ctx, lives) {
        // 创建生命值文本
        const livesText = `生命: ${lives}`;
        
        // 设置字体
        ctx.font = this.font;
        
        // 计算文本尺寸
        const textMetrics = ctx.measureText(livesText);
        const textWidth = textMetrics.width;
        const textHeight = 20; // 近似高度
        
        // 绘制背景
        ctx.fillStyle = this.backgroundColor;
        ctx.fillRect(
            this.livesPosition.x - this.padding,
            this.livesPosition.y - this.padding,
            textWidth + this.padding * 2,
            textHeight + this.padding * 2
        );
        
        // 绘制文本（带描边）
        this.renderTextWithStroke(
            ctx,
            livesText,
            this.livesPosition.x,
            this.livesPosition.y + textHeight / 2
        );
        
        // 绘制生命图标（可选）
        this.renderLivesIcons(ctx, lives);
    }
    
    /**
     * 渲染生命图标
     */
    renderLivesIcons(ctx, lives) {
        // 图标位置（在文本右侧）
        const iconX = this.livesPosition.x + ctx.measureText(`生命: ${lives}`).width + 20;
        const iconY = this.livesPosition.y;
        const iconSize = 20;
        const iconSpacing = 25;
        
        // 绘制生命图标（简单的矩形）
        ctx.fillStyle = '#ff6b6b';
        for (let i = 0; i < lives; i++) {
            ctx.fillRect(
                iconX + i * iconSpacing,
                iconY,
                iconSize,
                iconSize
            );
            
            // 图标边框
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.strokeRect(
                iconX + i * iconSpacing,
                iconY,
                iconSize,
                iconSize
            );
        }
    }
    
    /**
     * 渲染金币数量
     */
    renderCoins(ctx, coins) {
        // 创建金币文本
        const coinsText = `金币: ${coins}`;
        
        // 设置字体
        ctx.font = this.font;
        
        // 计算文本尺寸
        const textMetrics = ctx.measureText(coinsText);
        const textWidth = textMetrics.width;
        const textHeight = 20; // 近似高度
        
        // 绘制背景
        ctx.fillStyle = this.backgroundColor;
        ctx.fillRect(
            this.coinsPosition.x - this.padding,
            this.coinsPosition.y - this.padding,
            textWidth + this.padding * 2,
            textHeight + this.padding * 2
        );
        
        // 绘制文本（带描边）
        this.renderTextWithStroke(
            ctx,
            coinsText,
            this.coinsPosition.x,
            this.coinsPosition.y + textHeight / 2
        );
        
        // 绘制金币图标
        this.renderCoinIcon(ctx);
    }
    
    /**
     * 渲染金币图标
     */
    renderCoinIcon(ctx) {
        // 图标位置（在文本右侧）
        const iconX = this.coinsPosition.x + ctx.measureText(`金币: ${this.coins || 0}`).width + 20;
        const iconY = this.coinsPosition.y + 10;
        const iconRadius = 10;
        
        // 绘制金币图标
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(iconX + iconRadius, iconY, iconRadius, 0, Math.PI * 2);
        ctx.fill();
        
        // 金币边框
        ctx.strokeStyle = '#B8860B';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // 金币内部纹理
        ctx.fillStyle = '#B8860B';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', iconX + iconRadius, iconY);
    }
    
    /**
     * 渲染带描边的文本
     */
    renderTextWithStroke(ctx, text, x, y) {
        // 保存文本对齐和基线设置
        const textAlign = ctx.textAlign;
        const textBaseline = ctx.textBaseline;
        
        // 设置文本对齐和基线
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        // 绘制描边
        ctx.strokeStyle = this.strokeColor;
        ctx.lineWidth = this.strokeWidth;
        ctx.lineJoin = 'round';
        ctx.strokeText(text, x, y);
        
        // 绘制填充
        ctx.fillStyle = this.fontColor;
        ctx.fillText(text, x, y);
        
        // 恢复文本对齐和基线设置
        ctx.textAlign = textAlign;
        ctx.textBaseline = textBaseline;
    }
    
    /**
     * 渲染开始菜单
     * 注意：这个方法在HTML中有专门的元素处理
     * 这里保留是为了将来可能的Canvas渲染
     */
    renderStartMenu(ctx) {
        // 这个方法暂时不实现
        // 开始菜单由HTML元素处理
    }
    
    /**
     * 渲染游戏结束画面
     * 注意：这个方法在HTML中有专门的元素处理
     * 这里保留是为了将来可能的Canvas渲染
     */
    renderGameOver(ctx, score, isVictory = false) {
        // 这个方法暂时不实现
        // 游戏结束画面由HTML元素处理
    }
}

// 导出UI类
window.UI = UI;
