/**
 * 物理系统
 * 负责处理重力、碰撞检测等物理效果
 */

class Physics {
    /**
     * 应用重力到物体
     */
    static applyGravity(entity, gravity, maxFallSpeed) {
        // 增加垂直速度
        entity.velocityY += gravity;
        
        // 限制最大下落速度
        if (entity.velocityY > maxFallSpeed) {
            entity.velocityY = maxFallSpeed;
        }
    }
    
    /**
     * 移动实体并处理碰撞
     */
    static moveAndCollide(entity, map, deltaTime) {
        // 水平移动（不使用deltaTime，速度单位为像素/帧）
        entity.x += entity.velocityX;
        
        // 检查水平碰撞
        const horizontalCollision = this.checkHorizontalCollision(entity, map);
        
        if (horizontalCollision) {
            // 处理水平碰撞
            if (entity.velocityX > 0) {
                // 向右碰撞，设置到碰撞点左侧
                entity.x = horizontalCollision.x - entity.width;
            } else if (entity.velocityX < 0) {
                // 向左碰撞，设置到碰撞点右侧
                entity.x = horizontalCollision.x + map.tileSize;
            }
            entity.velocityX = 0;
        }
        
        // 垂直移动（不使用deltaTime，速度单位为像素/帧）
        entity.y += entity.velocityY;
        
        // 检查垂直碰撞
        const verticalCollision = this.checkVerticalCollision(entity, map);
        
        if (verticalCollision) {
            // 处理垂直碰撞
            if (entity.velocityY > 0) {
                // 向下碰撞（落地），设置到碰撞点上方
                entity.y = verticalCollision.y - entity.height;
                entity.isGrounded = true;
            } else if (entity.velocityY < 0) {
                // 向上碰撞（撞到头顶），设置到碰撞点下方
                entity.y = verticalCollision.y + map.tileSize;
            }
            entity.velocityY = 0;
        } else {
            // 没有垂直碰撞，说明在空中
            entity.isGrounded = false;
        }
    }
    
    /**
     * 检查水平碰撞
     */
    static checkHorizontalCollision(entity, map) {
        // 计算实体所在的瓦片范围
        const left = Math.floor(entity.x / map.tileSize);
        const right = Math.floor((entity.x + entity.width - 1) / map.tileSize);
        const top = Math.floor(entity.y / map.tileSize);
        const bottom = Math.floor((entity.y + entity.height - 1) / map.tileSize);
        
        // 检查水平方向上的瓦片是否为固体
        for (let y = top; y <= bottom; y++) {
            for (let x = left; x <= right; x++) {
                const tile = map.getTile(x, y);
                if (tile && this.isSolidTile(tile.type)) {
                    // 找到碰撞的瓦片，返回瓦片信息
                    return {
                        x: x * map.tileSize,
                        y: y * map.tileSize,
                        type: tile.type
                    };
                }
            }
        }
        
        return null;
    }
    
    /**
     * 检查垂直碰撞
     */
    static checkVerticalCollision(entity, map) {
        // 计算实体所在的瓦片范围
        const left = Math.floor(entity.x / map.tileSize);
        const right = Math.floor((entity.x + entity.width - 1) / map.tileSize);
        const top = Math.floor(entity.y / map.tileSize);
        const bottom = Math.floor((entity.y + entity.height - 1) / map.tileSize);
        
        // 检查垂直方向上的瓦片是否为固体
        for (let x = left; x <= right; x++) {
            for (let y = top; y <= bottom; y++) {
                const tile = map.getTile(x, y);
                if (tile && this.isSolidTile(tile.type)) {
                    // 找到碰撞的瓦片，返回瓦片信息
                    return {
                        x: x * map.tileSize,
                        y: y * map.tileSize,
                        type: tile.type
                    };
                }
            }
        }
        
        return null;
    }
    
    /**
     * 检查瓦片是否为固体
     */
    static isSolidTile(tileType) {
        // 以下类型的瓦片都是固体
        return tileType === Config.TILE_TYPE.GROUND ||
               tileType === Config.TILE_TYPE.BRICK ||
               tileType === Config.TILE_TYPE.PIPE_TOP ||
               tileType === Config.TILE_TYPE.PIPE_BODY ||
               tileType === Config.TILE_TYPE.QUESTION_BLOCK;
    }
    
    /**
     * 矩形碰撞检测
     */
    static rectIntersect(
        x1, y1, w1, h1,
        x2, y2, w2, h2
    ) {
        // 检查两个矩形是否相交
        return x1 < x2 + w2 &&
               x1 + w1 > x2 &&
               y1 < y2 + h2 &&
               y1 + h1 > y2;
    }
    
    /**
     * 点碰撞检测
     */
    static pointInRect(
        px, py,
        rx, ry, rw, rh
    ) {
        // 检查点是否在矩形内
        return px >= rx &&
               px <= rx + rw &&
               py >= ry &&
               py <= ry + rh;
    }
    
    /**
     * 限制实体在地图边界内
     */
    static constrainToMap(entity, map) {
        // 限制x坐标
        if (entity.x < 0) {
            entity.x = 0;
            entity.velocityX = 0;
        } else if (entity.x + entity.width > map.width) {
            entity.x = map.width - entity.width;
            entity.velocityX = 0;
        }
        
        // 限制y坐标（只限制上方，下方允许掉落）
        if (entity.y < 0) {
            entity.y = 0;
            entity.velocityY = 0;
        }
    }
}

// 导出物理类
window.Physics = Physics;
