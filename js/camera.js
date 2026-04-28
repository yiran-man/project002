/**
 * 相机类
 * 负责跟随玩家移动，实现横版卷轴效果
 */

class Camera {
    constructor(width, height) {
        // 相机尺寸
        this.width = width;
        this.height = height;
        
        // 相机位置
        this.x = 0;
        this.y = 0;
        
        // 相机目标位置
        this.targetX = 0;
        this.targetY = 0;
        
        // 平滑因子（越小越平滑）
        this.smoothFactor = Config.CAMERA.SMOOTH_FACTOR;
        
        // X轴偏移量（让玩家在屏幕左侧一定距离）
        this.xOffset = Config.CAMERA.X_OFFSET;
        
        // 地图引用
        this.map = null;
        
        // 玩家引用
        this.player = null;
    }
    
    /**
     * 初始化相机
     */
    init(player, map) {
        this.player = player;
        this.map = map;
        
        // 重置相机位置
        this.reset(player);
    }
    
    /**
     * 重置相机位置
     */
    reset(player) {
        if (!player) {
            return;
        }
        
        // 直接设置到目标位置
        this.x = Math.max(0, player.x - this.xOffset);
        this.y = 0;
        
        // 确保相机在地图范围内
        this.constrainToMap();
    }
    
    /**
     * 更新相机位置
     */
    update(player, map) {
        if (!player) {
            return;
        }
        
        // 计算目标位置
        this.calculateTargetPosition(player);
        
        // 平滑移动到目标位置
        this.smoothMove();
        
        // 确保相机在地图范围内
        this.constrainToMap();
    }
    
    /**
     * 计算目标位置
     */
    calculateTargetPosition(player) {
        // X轴目标位置：让玩家保持在屏幕左侧一定距离
        this.targetX = player.x - this.xOffset;
        
        // Y轴目标位置：可以实现垂直跟随（如果需要）
        // 这里简化处理，不垂直跟随，保持Y轴在0
        this.targetY = 0;
        
        // 也可以实现垂直跟随，例如：
        // this.targetY = player.y - this.height / 2;
    }
    
    /**
     * 平滑移动
     */
    smoothMove() {
        // 计算当前位置到目标位置的差值
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        
        // 应用平滑因子
        this.x += dx * this.smoothFactor;
        this.y += dy * this.smoothFactor;
        
        // 防止微小的浮动
        if (Math.abs(dx) < 0.1) {
            this.x = this.targetX;
        }
        if (Math.abs(dy) < 0.1) {
            this.y = this.targetY;
        }
    }
    
    /**
     * 限制相机在地图范围内
     */
    constrainToMap() {
        if (!this.map) {
            return;
        }
        
        // 限制X轴
        // 左侧边界：不能小于0
        if (this.x < 0) {
            this.x = 0;
        }
        
        // 右侧边界：不能超过地图宽度减去相机宽度
        const maxX = this.map.width - this.width;
        if (this.x > maxX) {
            this.x = maxX;
        }
        
        // 限制Y轴
        // 顶部边界：不能小于0
        if (this.y < 0) {
            this.y = 0;
        }
        
        // 底部边界：不能超过地图高度减去相机高度
        const maxY = this.map.height - this.height;
        if (this.y > maxY) {
            this.y = maxY;
        }
    }
    
    /**
     * 获取相机位置
     */
    getPosition() {
        return {
            x: this.x,
            y: this.y
        };
    }
    
    /**
     * 设置相机位置
     */
    setPosition(x, y) {
        this.x = x;
        this.y = y;
        
        // 确保相机在地图范围内
        this.constrainToMap();
    }
    
    /**
     * 检查点是否在相机视野内
     */
    isPointInView(x, y) {
        return x >= this.x &&
               x <= this.x + this.width &&
               y >= this.y &&
               y <= this.y + this.height;
    }
    
    /**
     * 检查矩形是否在相机视野内
     */
    isRectInView(x, y, width, height) {
        return x <= this.x + this.width &&
               x + width >= this.x &&
               y <= this.y + this.height &&
               y + height >= this.y;
    }
    
    /**
     * 将世界坐标转换为屏幕坐标
     */
    worldToScreen(worldX, worldY) {
        return {
            x: worldX - this.x,
            y: worldY - this.y
        };
    }
    
    /**
     * 将屏幕坐标转换为世界坐标
     */
    screenToWorld(screenX, screenY) {
        return {
            x: screenX + this.x,
            y: screenY + this.y
        };
    }
}

// 导出相机类
window.Camera = Camera;
