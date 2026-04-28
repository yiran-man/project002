/**
 * 游戏主入口文件
 * 负责初始化游戏并启动游戏循环
 */

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('游戏正在初始化...');
    
    try {
        // 创建游戏引擎实例
        const gameEngine = new GameEngine('gameCanvas');
        
        // 初始化游戏引擎
        gameEngine.init();
        
        // 创建游戏状态管理
        const gameStates = new GameStates(gameEngine);
        
        // 初始化游戏状态管理
        gameStates.init();
        
        // 将游戏对象暴露到全局，便于调试
        window.gameEngine = gameEngine;
        window.gameStates = gameStates;
        
        console.log('游戏初始化完成！');
        console.log('操作说明：');
        console.log('  - 方向键 ← → 或 A D：左右移动');
        console.log('  - 方向键 ↑ 或 W 或 空格：跳跃');
        console.log('  - 踩踏敌人获得分数');
        console.log('  - 收集金币增加分数');
        console.log('  - 到达地图终点获胜');
        
    } catch (error) {
        console.error('游戏初始化失败：', error);
        alert('游戏初始化失败，请检查控制台获取详细信息。');
    }
});

/**
 * 全局错误处理
 */
window.onerror = function(message, source, lineno, colno, error) {
    console.error('全局错误：', message, 'at', source, lineno, colno);
    console.error('错误堆栈：', error ? error.stack : '无堆栈信息');
    return false;
};

/**
 * 未处理的Promise拒绝处理
 */
window.onunhandledrejection = function(event) {
    console.error('未处理的Promise拒绝：', event.reason);
};
