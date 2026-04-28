/**
 * 游戏核心引擎
 * 负责游戏主循环、渲染和更新
 */

class GameEngine {
    constructor(canvasId) {
        // 获取画布和上下文
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // 设置画布尺寸
        this.canvas.width = Config.CANVAS_WIDTH;
        this.canvas.height = Config.CANVAS_HEIGHT;
        
        // 游戏状态
        this.currentState = Config.GAME_STATE.MENU;
        
        // 游戏对象
        this.player = null;
        this.map = null;
        this.enemies = [];
        this.items = [];
        this.camera = null;
        this.ui = null;
        this.input = null;
        
        // 游戏数据
        this.score = 0;
        this.lives = Config.PLAYER.INITIAL_LIVES;
        this.coins = 0;
        
        // 时间控制
        this.lastTime = 0;
        this.deltaTime = 0;
        
        // 绑定this
        this.gameLoop = this.gameLoop.bind(this);
    }
    
    /**
     * 初始化游戏
     */
    init() {
        // 创建输入处理系统
        this.input = new Input();
        this.input.init();
        
        // 创建地图
        this.map = new TileMap();
        this.map.init();
        
        // 创建玩家
        this.player = new Player(
            Config.PLAYER.WIDTH,
            Config.PLAYER.HEIGHT,
            Config.PLAYER.SPEED,
            Config.PLAYER.JUMP_FORCE
        );
        this.player.init(this.map);
        
        // 创建相机
        this.camera = new Camera(
            Config.CANVAS_WIDTH,
            Config.CANVAS_HEIGHT
        );
        this.camera.init(this.player, this.map);
        
        // 创建UI
        this.ui = new UI();
        
        // 重置游戏状态
        this.resetGame();
    }
    
    /**
     * 重置游戏状态
     */
    resetGame() {
        this.score = 0;
        this.lives = Config.PLAYER.INITIAL_LIVES;
        this.coins = 0;
        
        // 重置玩家
        this.player.reset(this.map);
        
        // 重置相机
        this.camera.reset(this.player);
        
        // 生成敌人
        this.spawnEnemies();
        
        // 生成道具
        this.spawnItems();
    }
    
    /**
     * 生成敌人
     */
    spawnEnemies() {
        this.enemies = [];
        
        // 在地图上预设位置生成敌人
        const enemyPositions = [
            { x: 300, y: 0 },
            { x: 500, y: 0 },
            { x: 700, y: 0 },
            { x: 1000, y: 0 },
            { x: 1300, y: 0 }
        ];
        
        enemyPositions.forEach(pos => {
            const enemy = new Enemy(
                Config.ENEMY.WIDTH,
                Config.ENEMY.HEIGHT,
                Config.ENEMY.SPEED,
                pos.x,
                pos.y
            );
            enemy.init(this.map);
            this.enemies.push(enemy);
        });
    }
    
    /**
     * 生成道具
     */
    spawnItems() {
        this.items = [];
        
        // 生成金币
        const coinPositions = [
            { x: 200, y: 300 },
            { x: 250, y: 300 },
            { x: 300, y: 300 },
            { x: 600, y: 250 },
            { x: 650, y: 250 },
            { x: 900, y: 350 },
            { x: 950, y: 350 },
            { x: 1200, y: 300 }
        ];
        
        coinPositions.forEach(pos => {
            const coin = new Coin(
                Config.ITEM.COIN_WIDTH,
                Config.ITEM.COIN_HEIGHT,
                pos.x,
                pos.y
            );
            this.items.push(coin);
        });
    }
    
    /**
     * 开始游戏
     */
    startGame() {
        this.currentState = Config.GAME_STATE.PLAYING;
        this.resetGame();
        
        // 隐藏开始菜单
        document.getElementById('startScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.add('hidden');
        
        // 启动游戏循环
        requestAnimationFrame(this.gameLoop);
    }
    
    /**
     * 游戏结束
     */
    gameOver(isVictory = false) {
        this.currentState = isVictory ? Config.GAME_STATE.VICTORY : Config.GAME_STATE.GAME_OVER;
        
        // 显示游戏结束画面
        const gameOverScreen = document.getElementById('gameOverScreen');
        const gameOverTitle = document.getElementById('gameOverTitle');
        const finalScore = document.getElementById('finalScore');
        
        gameOverTitle.textContent = isVictory ? '游戏胜利！' : '游戏结束';
        finalScore.textContent = `最终分数：${this.score}`;
        
        gameOverScreen.classList.remove('hidden');
    }
    
    /**
     * 游戏主循环
     */
    gameLoop(currentTime) {
        if (this.currentState !== Config.GAME_STATE.PLAYING) {
            return;
        }
        
        // 计算时间增量
        this.deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        // 限制最大帧率
        if (this.deltaTime > 0.1) {
            this.deltaTime = 0.1;
        }
        
        // 更新游戏状态
        this.update();
        
        // 渲染游戏
        this.render();
        
        // 继续游戏循环
        requestAnimationFrame(this.gameLoop);
    }
    
    /**
     * 更新游戏状态
     */
    update() {
        // 更新玩家
        this.player.update(this.input, this.map, this.deltaTime);
        
        // 更新敌人
        this.enemies.forEach(enemy => {
            enemy.update(this.map, this.deltaTime);
        });
        
        // 检查玩家与敌人碰撞
        this.checkPlayerEnemyCollision();
        
        // 检查玩家与道具碰撞
        this.checkPlayerItemCollision();
        
        // 更新相机
        this.camera.update(this.player, this.map);
        
        // 检查游戏结束条件
        this.checkGameOverConditions();
    }
    
    /**
     * 检查玩家与敌人碰撞
     */
    checkPlayerEnemyCollision() {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            
            // 简单的矩形碰撞检测
            if (Physics.rectIntersect(
                this.player.x, this.player.y,
                this.player.width, this.player.height,
                enemy.x, enemy.y,
                enemy.width, enemy.height
            )) {
                // 检查是否从上方踩踏敌人
                if (this.player.velocityY > 0 && 
                    this.player.y + this.player.height < enemy.y + enemy.height / 2) {
                    // 玩家跳跃踩踏敌人
                    this.player.jump(true);
                    this.score += Config.ENEMY.SCORE_VALUE;
                    this.enemies.splice(i, 1);
                } else {
                    // 玩家被敌人碰到
                    this.player.die();
                    this.lives--;
                    
                    if (this.lives <= 0) {
                        this.gameOver(false);
                    } else {
                        // 重置玩家位置
                        this.player.reset(this.map);
                        this.camera.reset(this.player);
                    }
                }
            }
        }
    }
    
    /**
     * 检查玩家与道具碰撞
     */
    checkPlayerItemCollision() {
        for (let i = this.items.length - 1; i >= 0; i--) {
            const item = this.items[i];
            
            if (Physics.rectIntersect(
                this.player.x, this.player.y,
                this.player.width, this.player.height,
                item.x, item.y,
                item.width, item.height
            )) {
                // 收集道具
                item.collect();
                this.score += item.scoreValue;
                this.coins++;
                this.items.splice(i, 1);
            }
        }
    }
    
    /**
     * 检查游戏结束条件
     */
    checkGameOverConditions() {
        // 检查玩家是否掉落
        if (this.player.y > this.map.height) {
            this.player.die();
            this.lives--;
            
            if (this.lives <= 0) {
                this.gameOver(false);
            } else {
                this.player.reset(this.map);
                this.camera.reset(this.player);
            }
        }
        
        // 检查是否到达地图终点
        if (this.player.x > this.map.width - 100) {
            this.gameOver(true);
        }
    }
    
    /**
     * 渲染游戏
     */
    render() {
        // 清除画布
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 保存上下文状态
        this.ctx.save();
        
        // 应用相机变换
        this.ctx.translate(-this.camera.x, -this.camera.y);
        
        // 渲染地图
        this.map.render(this.ctx, this.camera);
        
        // 渲染道具
        this.items.forEach(item => {
            item.render(this.ctx);
        });
        
        // 渲染敌人
        this.enemies.forEach(enemy => {
            enemy.render(this.ctx);
        });
        
        // 渲染玩家
        this.player.render(this.ctx);
        
        // 恢复上下文状态
        this.ctx.restore();
        
        // 渲染UI（在相机变换之后）
        this.ui.render(this.ctx, this.score, this.lives, this.coins);
    }
}

// 导出游戏引擎
window.GameEngine = GameEngine;
