/**
 * 玩家角色类
 * 负责玩家的移动、跳跃、动画等
 */

class Player {
    constructor(width, height, speed, jumpForce) {
        // 玩家尺寸
        this.width = width;
        this.height = height;
        
        // 玩家速度
        this.speed = speed;
        this.jumpForce = jumpForce;
        
        // 玩家位置
        this.x = 0;
        this.y = 0;
        
        // 玩家速度向量
        this.velocityX = 0;
        this.velocityY = 0;
        
        // 玩家状态
        this.isGrounded = false;
        this.isAlive = true;
        this.isMoving = false;
        
        // 二段跳相关
        this.maxJumps = Config.PLAYER.MAX_JUMPS;
        this.remainingJumps = this.maxJumps;
        this.jumpPressed = false; // 用于防止持续按住跳跃键
        
        // 动画状态
        this.facing = 1; // 1: 右, -1: 左
        this.animationFrame = 0;
        this.animationTimer = 0;
        
        // 颜色
        this.color = Config.COLORS.PLAYER;
    }
    
    /**
     * 初始化玩家
     */
    init(map) {
        // 设置初始位置
        this.reset(map);
    }
    
    /**
     * 重置玩家状态
     */
    reset(map) {
        // 设置初始位置（在地图左侧上方）
        this.x = 100;
        this.y = 100;
        
        // 重置速度
        this.velocityX = 0;
        this.velocityY = 0;
        
        // 重置状态
        this.isGrounded = false;
        this.isAlive = true;
        this.isMoving = false;
        
        // 重置二段跳状态
        this.remainingJumps = this.maxJumps;
        this.jumpPressed = false;
        
        // 重置动画状态
        this.facing = 1;
        this.animationFrame = 0;
        this.animationTimer = 0;
        
        // 找到合适的起始位置（在地面上方）
        this.findStartPosition(map);
    }
    
    /**
     * 找到合适的起始位置
     */
    findStartPosition(map) {
        // 从初始位置向下查找地面
        for (let y = Math.floor(this.y / map.tileSize); y < map.height / map.tileSize; y++) {
            const tile = map.getTile(Math.floor(this.x / map.tileSize), y);
            if (tile && Physics.isSolidTile(tile.type)) {
                // 找到地面，设置玩家在地面上方
                this.y = y * map.tileSize - this.height;
                // 标记玩家在地面上
                this.isGrounded = true;
                // 重置跳跃次数
                this.remainingJumps = this.maxJumps;
                break;
            }
        }
    }
    
    /**
     * 更新玩家状态
     */
    update(input, map, deltaTime) {
        if (!this.isAlive) {
            return;
        }
        
        // 保存之前的落地状态，用于检测刚刚落地
        const wasGrounded = this.isGrounded;
        
        // 处理水平移动输入
        this.handleHorizontalInput(input);
        
        // 处理跳跃输入
        this.handleJumpInput(input);
        
        // 应用重力
        Physics.applyGravity(
            this,
            Config.PLAYER.GRAVITY,
            Config.PLAYER.MAX_FALL_SPEED
        );
        
        // 移动并处理碰撞
        Physics.moveAndCollide(this, map, deltaTime);
        
        // 检查是否刚刚落地（从空中落到地面）
        if (!wasGrounded && this.isGrounded) {
            // 刚刚落地，重置跳跃次数
            this.remainingJumps = this.maxJumps;
            this.jumpPressed = false;
        }
        
        // 限制玩家在地图边界内
        Physics.constrainToMap(this, map);
        
        // 更新动画
        this.updateAnimation(deltaTime);
    }
    
    /**
     * 处理水平移动输入
     */
    handleHorizontalInput(input) {
        // 重置水平速度
        this.velocityX = 0;
        this.isMoving = false;
        
        // 左移
        if (input.isLeftPressed()) {
            this.velocityX = -this.speed;
            this.facing = -1;
            this.isMoving = true;
        }
        
        // 右移
        if (input.isRightPressed()) {
            this.velocityX = this.speed;
            this.facing = 1;
            this.isMoving = true;
        }
    }
    
    /**
     * 处理跳跃输入
     */
    handleJumpInput(input) {
        // 获取当前跳跃键状态
        const isJumpPressedNow = input.isJumpPressed();
        
        // 检测跳跃键是否刚刚被按下（从松开到按下）
        if (isJumpPressedNow && !this.jumpPressed) {
            // 检查是否还有剩余跳跃次数
            if (this.remainingJumps > 0) {
                // 执行跳跃
                this.jump(false);
                
                // 减少剩余跳跃次数
                this.remainingJumps--;
            }
        }
        
        // 更新跳跃键状态
        this.jumpPressed = isJumpPressedNow;
    }
    
    /**
     * 跳跃
     */
    jump(isStompJump = false) {
        // 跳跃力度
        const force = isStompJump ? this.jumpForce * 0.7 : this.jumpForce;
        this.velocityY = force;
        this.isGrounded = false;
    }
    
    /**
     * 死亡
     */
    die() {
        this.isAlive = false;
        // 死亡动画：向上跳然后下落
        this.velocityY = Config.PLAYER.JUMP_FORCE;
    }
    
    /**
     * 更新动画
     */
    updateAnimation(deltaTime) {
        // 简单的动画帧计数
        if (this.isMoving) {
            this.animationTimer += deltaTime;
            if (this.animationTimer > 0.1) {
                this.animationTimer = 0;
                this.animationFrame = (this.animationFrame + 1) % 4;
            }
        } else {
            this.animationFrame = 0;
            this.animationTimer = 0;
        }
    }
    
    /**
     * 渲染玩家
     */
    render(ctx) {
        // 保存上下文
        ctx.save();
        
        // 设置颜色
        ctx.fillStyle = this.color;
        
        // 绘制玩家身体（简单的矩形）
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // 绘制眼睛（用于表示朝向）
        ctx.fillStyle = 'white';
        const eyeOffset = this.facing > 0 ? this.width * 0.6 : this.width * 0.2;
        const eyeX = this.x + eyeOffset;
        const eyeY = this.y + this.height * 0.25;
        const eyeWidth = this.width * 0.2;
        const eyeHeight = this.height * 0.2;
        
        ctx.fillRect(eyeX, eyeY, eyeWidth, eyeHeight);
        
        // 绘制瞳孔
        ctx.fillStyle = 'black';
        const pupilOffset = this.facing > 0 ? eyeWidth * 0.5 : 0;
        ctx.fillRect(eyeX + pupilOffset, eyeY + eyeHeight * 0.25, eyeWidth * 0.5, eyeHeight * 0.5);
        
        // 绘制简单的跑步动画（如果需要）
        if (this.isMoving && this.isGrounded) {
            ctx.fillStyle = this.color;
            // 简单的腿部动画
            const legOffset = Math.sin(this.animationFrame * Math.PI / 2) * 3;
            ctx.fillRect(this.x + 2, this.y + this.height - 5, 5, 5 + legOffset);
            ctx.fillRect(this.x + this.width - 7, this.y + this.height - 5, 5, 5 - legOffset);
        }
        
        // 恢复上下文
        ctx.restore();
    }
}

// 导出玩家类
window.Player = Player;
