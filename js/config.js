/**
 * 游戏配置文件
 * 包含游戏的所有常量和配置参数
 */

const Config = {
    // 画布配置
    CANVAS_WIDTH: 800,
    CANVAS_HEIGHT: 600,
    
    // 游戏状态
    GAME_STATE: {
        MENU: 'menu',
        PLAYING: 'playing',
        GAME_OVER: 'gameOver',
        VICTORY: 'victory'
    },
    
    // 瓦片地图配置
    TILE_SIZE: 32,
    
    // 瓦片类型
    TILE_TYPE: {
        EMPTY: 0,
        GROUND: 1,
        BRICK: 2,
        PIPE_TOP: 3,
        PIPE_BODY: 4,
        QUESTION_BLOCK: 5
    },
    
    // 物理配置
    GRAVITY: 0.5,
    MAX_FALL_SPEED: 10,
    
    // 玩家配置
    PLAYER: {
        WIDTH: 24,
        HEIGHT: 32,
        SPEED: 4,
        JUMP_FORCE: -15,
        GRAVITY: 0.5,
        MAX_FALL_SPEED: 12,
        INITIAL_LIVES: 3,
        MAX_JUMPS: 2
    },
    
    // 敌人配置
    ENEMY: {
        WIDTH: 28,
        HEIGHT: 28,
        SPEED: 1,
        GRAVITY: 0.3,
        MAX_FALL_SPEED: 5,
        SCORE_VALUE: 100
    },
    
    // 道具配置
    ITEM: {
        COIN_WIDTH: 20,
        COIN_HEIGHT: 20,
        COIN_SCORE_VALUE: 200,
        QUESTION_BLOCK_COINS: 5,
        QUESTION_BLOCK_SCORE_VALUE: 100
    },
    
    // 相机配置
    CAMERA: {
        SMOOTH_FACTOR: 0.1,
        X_OFFSET: 200
    },
    
    // 颜色配置
    COLORS: {
        PLAYER: '#ff6b6b',
        GROUND: '#8B4513',
        BRICK: '#D2691E',
        PIPE: '#32CD32',
        ENEMY: '#8B0000',
        COIN: '#FFD700',
        QUESTION_BLOCK: '#FFD700',
        SKY: '#5c94fc'
    }
};

// 导出配置对象，使其在全局可访问
window.Config = Config;
