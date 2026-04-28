/**
 * 道具基类
 * 定义道具的基本属性和方法
 */

class Item {
    constructor(width, height, x, y) {
        // 道具尺寸
        this.width = width;
        this.height = height;
        
        // 道具位置
        this.x = x;
        this.y = y;
        
        // 道具状态
        this.isCollected = false;
        this.isActive = true;
        
        // 分数值
        this.scoreValue = 0;
        
        // 动画状态
        this.animationFrame = 0;
        this.animationTimer = 0;
    }
    
    /**
     * 收集道具
     */
    collect() {
        this.isCollected = true;
        this.isActive = false;
    }
    
    /**
     * 更新道具状态
     */
    update(deltaTime) {
        if (!this.isActive) {
            return;
        }
        
        // 更新动画
        this.updateAnimation(deltaTime);
    }
    
    /**
     * 更新动画
     */
    updateAnimation(deltaTime) {
        // 简单的动画帧计数
        this.animationTimer += deltaTime;
        if (this.animationTimer > 0.15) {
            this.animationTimer = 0;
            this.animationFrame = (this.animationFrame + 1) % 4;
        }
    }
    
    /**
     * 渲染道具
     */
    render(ctx) {
        // 基类不实现具体渲染，由子类实现
        console.warn('Item.render() should be overridden by subclass');
    }
}

/**
 * 金币类
 * 继承自道具基类，实现金币的渲染和动画
 */

class Coin extends Item {
    constructor(width, height, x, y) {
        super(width, height, x, y);
        
        // 金币分数值
        this.scoreValue = Config.ITEM.COIN_SCORE_VALUE;
        
        // 金币颜色
        this.color = Config.COLORS.COIN;
        
        // 旋转动画角度
        this.rotationAngle = 0;
    }
    
    /**
     * 更新金币状态
     */
    update(deltaTime) {
        if (!this.isActive) {
            return;
        }
        
        super.update(deltaTime);
        
        // 更新旋转角度
        this.rotationAngle += deltaTime * 3;
        if (this.rotationAngle > Math.PI * 2) {
            this.rotationAngle -= Math.PI * 2;
        }
    }
    
    /**
     * 渲染金币
     */
    render(ctx) {
        if (!this.isActive) {
            return;
        }
        
        // 保存上下文
        ctx.save();
        
        // 计算中心点
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        
        // 应用旋转
        ctx.translate(centerX, centerY);
        
        // 计算水平缩放（模拟旋转效果）
        const scaleX = Math.cos(this.rotationAngle);
        
        // 应用水平缩放
        ctx.scale(scaleX, 1);
        
        // 绘制金币
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
        ctx.fill();
        
        // 绘制金币边框
        ctx.strokeStyle = '#B8860B';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // 绘制金币内部纹理
        if (Math.abs(scaleX) > 0.3) {
            ctx.fillStyle = '#B8860B';
            ctx.font = 'bold 12px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('$', 0, 0);
        }
        
        // 恢复上下文
        ctx.restore();
    }
}

/**
 * 问号砖块类
 * 继承自道具基类，实现问号砖块的渲染和交互
 */

class QuestionBlock extends Item {
    constructor(width, height, x, y) {
        super(width, height, x, y);
        
        // 问号砖块分数值
        this.scoreValue = Config.ITEM.QUESTION_BLOCK_SCORE_VALUE;
        
        // 问号砖块中的金币数量
        this.coinCount = Config.ITEM.QUESTION_BLOCK_COINS;
        
        // 问号砖块颜色
        this.color = Config.COLORS.QUESTION_BLOCK;
        
        // 问号砖块是否被激活
        this.isUsed = false;
    }
    
    /**
     * 收集问号砖块
     */
    collect() {
        if (this.isUsed) {
            return;
        }
        
        this.isUsed = true;
        
        // 减少金币数量
        this.coinCount--;
        
        // 如果金币已经用完，标记为已收集
        if (this.coinCount <= 0) {
            this.isCollected = true;
            this.isActive = false;
        }
    }
    
    /**
     * 获取金币
     */
    getCoin() {
        if (this.coinCount > 0 && !this.isUsed) {
            this.coinCount--;
            
            // 如果金币已经用完，标记为已收集
            if (this.coinCount <= 0) {
                this.isCollected = true;
                this.isActive = false;
            }
            
            return true;
        }
        
        return false;
    }
    
    /**
     * 渲染问号砖块
     */
    render(ctx) {
        // 保存上下文
        ctx.save();
        
        // 设置颜色
        if (this.isUsed) {
            // 已使用的问号砖块
            ctx.fillStyle = '#8B4513';
        } else {
            // 未使用的问号砖块
            ctx.fillStyle = this.color;
        }
        
        // 绘制砖块
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // 绘制边框
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x + 1, this.y + 1, this.width - 2, this.height - 2);
        
        // 绘制问号（如果还没使用）
        if (!this.isUsed) {
            ctx.fillStyle = '#8B4513';
            ctx.font = 'bold 20px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('?', this.x + this.width / 2, this.y + this.height / 2);
        } else {
            // 已使用的砖块显示空
            ctx.fillStyle = '#5C4033';
            ctx.font = 'bold 20px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('X', this.x + this.width / 2, this.y + this.height / 2);
        }
        
        // 恢复上下文
        ctx.restore();
    }
}

// 导出类
window.Item = Item;
window.Coin = Coin;
window.QuestionBlock = QuestionBlock;
