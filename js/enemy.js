/**
 * 敌人类
 * 负责敌人的移动、碰撞检测和渲染
 */

class Enemy {
    constructor(width, height, speed, x, y) {
        // 敌人尺寸
        this.width = width;
        this.height = height;
        
        // 敌人速度
        this.speed = speed;
        
        // 敌人位置
        this.x = x;
        this.y = y;
        
        // 敌人速度向量
        this.velocityX = speed; // 默认向右移动
        this.velocityY = 0;
        
        // 敌人状态
        this.isAlive = true;
        this.isGrounded = false;
        
        // 敌人方向（1: 右, -1: 左）
        this.direction = 1;
        
        // 动画状态
        this.animationFrame = 0;
        this.animationTimer = 0;
        
        // 分数值
        this.scoreValue = Config.ENEMY.SCORE_VALUE;
        
        // 颜色
        this.color = Config.COLORS.ENEMY;
    }
    
    /**
     * 初始化敌人
     */
    init(map) {
        // 找到合适的起始位置
        this.findStartPosition(map);
    }
    
    /**
     * 找到合适的起始位置
     */
    findStartPosition(map) {
        // 从初始位置向下查找地面
        for (let y = Math.floor(this.y / map.tileSize); y < map.heightInTiles; y++) {
            const tile = map.getTile(Math.floor(this.x / map.tileSize), y);
            if (tile && Physics.isSolidTile(tile.type)) {
                // 找到地面，设置敌人在地面上方
                this.y = y * map.tileSize - this.height;
                // 标记敌人在地面上
                this.isGrounded = true;
                break;
            }
        }
    }
    
    /**
     * 更新敌人状态
     */
    update(map, deltaTime) {
        if (!this.isAlive) {
            return;
        }
        
        // 巡逻移动
        this.patrol();
        
        // 应用重力
        Physics.applyGravity(
            this,
            Config.ENEMY.GRAVITY,
            Config.ENEMY.MAX_FALL_SPEED
        );
        
        // 移动并处理碰撞
        Physics.moveAndCollide(this, map, deltaTime);
        
        // 限制敌人在地图边界内
        Physics.constrainToMap(this, map);
        
        // 更新动画
        this.updateAnimation(deltaTime);
    }
    
    /**
     * 巡逻移动
     */
    patrol() {
        // 设置水平速度
        this.velocityX = this.speed * this.direction;
    }
    
    /**
     * 处理水平碰撞
     * 这个方法会在物理系统检测到碰撞时调用
     */
    onHorizontalCollision() {
        // 撞到墙壁，改变方向
        this.direction *= -1;
        this.velocityX = 0;
    }
    
    /**
     * 处理掉落
     * 这个方法会在敌人掉落出地图时调用
     */
    onFall() {
        // 敌人掉落出地图，死亡
        this.isAlive = false;
    }
    
    /**
     * 死亡
     */
    die() {
        this.isAlive = false;
    }
    
    /**
     * 更新动画
     */
    updateAnimation(deltaTime) {
        // 简单的动画帧计数
        this.animationTimer += deltaTime;
        if (this.animationTimer > 0.2) {
            this.animationTimer = 0;
            this.animationFrame = (this.animationFrame + 1) % 2;
        }
    }
    
    /**
     * 渲染敌人
     */
    render(ctx) {
        if (!this.isAlive) {
            return;
        }
        
        // 保存上下文
        ctx.save();
        
        // 设置颜色
        ctx.fillStyle = this.color;
        
        // 绘制敌人身体（简单的矩形）
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // 绘制眼睛
        ctx.fillStyle = 'white';
        const eyeX = this.direction > 0 ? this.x + this.width * 0.6 : this.x + this.width * 0.2;
        const eyeY = this.y + this.height * 0.2;
        const eyeWidth = this.width * 0.25;
        const eyeHeight = this.height * 0.3;
        
        ctx.fillRect(eyeX, eyeY, eyeWidth, eyeHeight);
        
        // 绘制瞳孔
        ctx.fillStyle = 'black';
        const pupilOffset = this.direction > 0 ? eyeWidth * 0.5 : 0;
        ctx.fillRect(eyeX + pupilOffset, eyeY + eyeHeight * 0.25, eyeWidth * 0.5, eyeHeight * 0.5);
        
        // 绘制简单的动画效果（腿部）
        if (this.animationFrame === 0) {
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x + 2, this.y + this.height - 4, 6, 4);
            ctx.fillRect(this.x + this.width - 8, this.y + this.height - 4, 6, 4);
        } else {
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x + 4, this.y + this.height - 4, 6, 4);
            ctx.fillRect(this.x + this.width - 10, this.y + this.height - 4, 6, 4);
        }
        
        // 恢复上下文
        ctx.restore();
    }
}

// 导出敌人类
window.Enemy = Enemy;
