/**
 * 游戏状态管理类
 * 负责管理游戏的不同状态（菜单、游戏中、游戏结束等）
 */

class GameStates {
    constructor(gameEngine) {
        // 游戏引擎引用
        this.gameEngine = gameEngine;
        
        // 当前游戏状态
        this.currentState = Config.GAME_STATE.MENU;
        
        // 绑定事件处理函数
        this.handleStartButton = this.handleStartButton.bind(this);
        this.handleRestartButton = this.handleRestartButton.bind(this);
    }
    
    /**
     * 初始化游戏状态管理
     */
    init() {
        // 获取UI元素
        this.startScreen = document.getElementById('startScreen');
        this.gameOverScreen = document.getElementById('gameOverScreen');
        this.startButton = document.getElementById('startButton');
        this.restartButton = document.getElementById('restartButton');
        this.gameOverTitle = document.getElementById('gameOverTitle');
        this.finalScore = document.getElementById('finalScore');
        
        // 添加事件监听器
        this.startButton.addEventListener('click', this.handleStartButton);
        this.restartButton.addEventListener('click', this.handleRestartButton);
        
        // 显示开始菜单
        this.showMenu();
    }
    
    /**
     * 处理开始按钮点击
     */
    handleStartButton() {
        this.startGame();
    }
    
    /**
     * 处理重新开始按钮点击
     */
    handleRestartButton() {
        this.restartGame();
    }
    
    /**
     * 显示开始菜单
     */
    showMenu() {
        this.currentState = Config.GAME_STATE.MENU;
        
        // 显示开始菜单，隐藏游戏结束画面
        if (this.startScreen) {
            this.startScreen.classList.remove('hidden');
        }
        if (this.gameOverScreen) {
            this.gameOverScreen.classList.add('hidden');
        }
    }
    
    /**
     * 开始游戏
     */
    startGame() {
        // 切换到游戏状态
        this.currentState = Config.GAME_STATE.PLAYING;
        
        // 隐藏开始菜单和游戏结束画面
        if (this.startScreen) {
            this.startScreen.classList.add('hidden');
        }
        if (this.gameOverScreen) {
            this.gameOverScreen.classList.add('hidden');
        }
        
        // 启动游戏引擎
        if (this.gameEngine) {
            this.gameEngine.startGame();
        }
    }
    
    /**
     * 游戏结束
     */
    gameOver(score, isVictory = false) {
        // 切换到游戏结束状态
        this.currentState = isVictory ? Config.GAME_STATE.VICTORY : Config.GAME_STATE.GAME_OVER;
        
        // 更新游戏结束画面
        if (this.gameOverTitle) {
            this.gameOverTitle.textContent = isVictory ? '游戏胜利！' : '游戏结束';
        }
        if (this.finalScore) {
            this.finalScore.textContent = `最终分数：${score}`;
        }
        
        // 显示游戏结束画面
        if (this.gameOverScreen) {
            this.gameOverScreen.classList.remove('hidden');
        }
    }
    
    /**
     * 重新开始游戏
     */
    restartGame() {
        // 隐藏游戏结束画面
        if (this.gameOverScreen) {
            this.gameOverScreen.classList.add('hidden');
        }
        
        // 重置并开始游戏
        this.startGame();
    }
    
    /**
     * 暂停游戏
     */
    pauseGame() {
        // 这里可以实现暂停功能
        console.log('游戏暂停');
    }
    
    /**
     * 恢复游戏
     */
    resumeGame() {
        // 这里可以实现恢复功能
        console.log('游戏恢复');
    }
    
    /**
     * 获取当前游戏状态
     */
    getCurrentState() {
        return this.currentState;
    }
    
    /**
     * 检查是否在菜单状态
     */
    isInMenu() {
        return this.currentState === Config.GAME_STATE.MENU;
    }
    
    /**
     * 检查是否在游戏中
     */
    isPlaying() {
        return this.currentState === Config.GAME_STATE.PLAYING;
    }
    
    /**
     * 检查是否游戏结束
     */
    isGameOver() {
        return this.currentState === Config.GAME_STATE.GAME_OVER ||
               this.currentState === Config.GAME_STATE.VICTORY;
    }
    
    /**
     * 检查是否游戏胜利
     */
    isVictory() {
        return this.currentState === Config.GAME_STATE.VICTORY;
    }
}

// 导出游戏状态类
window.GameStates = GameStates;
