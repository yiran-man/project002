/**
 * 瓦片地图类
 * 负责管理游戏地图的瓦片数据和渲染
 */

class TileMap {
    constructor() {
        // 瓦片尺寸
        this.tileSize = Config.TILE_SIZE;
        
        // 地图尺寸（以瓦片为单位）
        this.widthInTiles = 100;
        this.heightInTiles = 20;
        
        // 地图尺寸（以像素为单位）
        this.width = this.widthInTiles * this.tileSize;
        this.height = this.heightInTiles * this.tileSize;
        
        // 瓦片数据
        this.tiles = [];
        
        // 瓦片颜色
        this.tileColors = {
            [Config.TILE_TYPE.EMPTY]: null,
            [Config.TILE_TYPE.GROUND]: Config.COLORS.GROUND,
            [Config.TILE_TYPE.BRICK]: Config.COLORS.BRICK,
            [Config.TILE_TYPE.PIPE_TOP]: Config.COLORS.PIPE,
            [Config.TILE_TYPE.PIPE_BODY]: Config.COLORS.PIPE,
            [Config.TILE_TYPE.QUESTION_BLOCK]: Config.COLORS.QUESTION_BLOCK
        };
    }
    
    /**
     * 初始化地图
     */
    init() {
        // 初始化瓦片数组
        this.tiles = [];
        
        // 生成地图
        this.generateMap();
    }
    
    /**
     * 生成地图
     */
    generateMap() {
        // 创建一个二维数组存储瓦片
        for (let y = 0; y < this.heightInTiles; y++) {
            this.tiles[y] = [];
            for (let x = 0; x < this.widthInTiles; x++) {
                // 默认是空瓦片
                this.tiles[y][x] = { type: Config.TILE_TYPE.EMPTY };
            }
        }
        
        // 生成地面（整个地图底部两层）
        this.generateGround();
        
        // 生成平台
        this.generatePlatforms();
        
        // 生成管道
        this.generatePipes();
        
        // 生成问号砖块
        this.generateQuestionBlocks();
    }
    
    /**
     * 生成地面
     */
    generateGround() {
        // 地面在地图底部两层
        const groundY1 = this.heightInTiles - 1;
        const groundY2 = this.heightInTiles - 2;
        
        for (let x = 0; x < this.widthInTiles; x++) {
            // 地面第一层（最底部）
            this.tiles[groundY1][x] = { type: Config.TILE_TYPE.GROUND };
            // 地面第二层
            this.tiles[groundY2][x] = { type: Config.TILE_TYPE.GROUND };
        }
    }
    
    /**
     * 生成平台
     */
    generatePlatforms() {
        // 定义平台位置和大小
        const platforms = [
            // 格式：{ x, y, width, type }
            { x: 8, y: 12, width: 4, type: Config.TILE_TYPE.BRICK },
            { x: 15, y: 10, width: 3, type: Config.TILE_TYPE.BRICK },
            { x: 22, y: 8, width: 5, type: Config.TILE_TYPE.BRICK },
            { x: 30, y: 12, width: 3, type: Config.TILE_TYPE.BRICK },
            { x: 38, y: 10, width: 4, type: Config.TILE_TYPE.BRICK },
            { x: 45, y: 8, width: 3, type: Config.TILE_TYPE.BRICK },
            { x: 52, y: 12, width: 5, type: Config.TILE_TYPE.BRICK },
            { x: 60, y: 10, width: 4, type: Config.TILE_TYPE.BRICK },
            { x: 70, y: 8, width: 3, type: Config.TILE_TYPE.BRICK },
            { x: 80, y: 12, width: 4, type: Config.TILE_TYPE.BRICK }
        ];
        
        // 生成平台
        platforms.forEach(platform => {
            for (let x = platform.x; x < platform.x + platform.width; x++) {
                if (x < this.widthInTiles && platform.y < this.heightInTiles) {
                    this.tiles[platform.y][x] = { type: platform.type };
                }
            }
        });
    }
    
    /**
     * 生成管道
     */
    generatePipes() {
        // 定义管道位置
        const pipes = [
            // 格式：{ x, height }
            { x: 25, height: 2 },
            { x: 40, height: 3 },
            { x: 55, height: 2 },
            { x: 75, height: 3 }
        ];
        
        // 生成管道
        pipes.forEach(pipe => {
            const pipeTopY = this.heightInTiles - 2 - pipe.height;
            
            // 管道顶部（较宽的部分）
            if (pipe.x < this.widthInTiles && pipeTopY < this.heightInTiles) {
                this.tiles[pipeTopY][pipe.x] = { type: Config.TILE_TYPE.PIPE_TOP };
                
                // 管道顶部右侧也需要一个瓦片
                if (pipe.x + 1 < this.widthInTiles) {
                    this.tiles[pipeTopY][pipe.x + 1] = { type: Config.TILE_TYPE.PIPE_TOP };
                }
            }
            
            // 管道主体
            for (let y = pipeTopY + 1; y < this.heightInTiles - 2; y++) {
                if (y < this.heightInTiles) {
                    this.tiles[y][pipe.x] = { type: Config.TILE_TYPE.PIPE_BODY };
                    
                    // 管道主体右侧也需要一个瓦片
                    if (pipe.x + 1 < this.widthInTiles) {
                        this.tiles[y][pipe.x + 1] = { type: Config.TILE_TYPE.PIPE_BODY };
                    }
                }
            }
        });
    }
    
    /**
     * 生成问号砖块
     */
    generateQuestionBlocks() {
        // 定义问号砖块位置
        const questionBlocks = [
            { x: 10, y: 11 },
            { x: 17, y: 9 },
            { x: 24, y: 7 },
            { x: 32, y: 11 },
            { x: 47, y: 7 },
            { x: 54, y: 11 },
            { x: 62, y: 9 },
            { x: 82, y: 11 }
        ];
        
        // 生成问号砖块
        questionBlocks.forEach(block => {
            if (block.x < this.widthInTiles && block.y < this.heightInTiles) {
                this.tiles[block.y][block.x] = { type: Config.TILE_TYPE.QUESTION_BLOCK };
            }
        });
    }
    
    /**
     * 获取指定位置的瓦片
     */
    getTile(x, y) {
        // 检查坐标是否在地图范围内
        if (x < 0 || x >= this.widthInTiles || y < 0 || y >= this.heightInTiles) {
            return null;
        }
        
        return this.tiles[y][x];
    }
    
    /**
     * 设置指定位置的瓦片
     */
    setTile(x, y, type) {
        // 检查坐标是否在地图范围内
        if (x < 0 || x >= this.widthInTiles || y < 0 || y >= this.heightInTiles) {
            return;
        }
        
        this.tiles[y][x] = { type: type };
    }
    
    /**
     * 渲染地图
     */
    render(ctx, camera) {
        // 计算需要渲染的瓦片范围
        const startX = Math.floor(camera.x / this.tileSize);
        const endX = Math.ceil((camera.x + Config.CANVAS_WIDTH) / this.tileSize);
        const startY = Math.floor(camera.y / this.tileSize);
        const endY = Math.ceil((camera.y + Config.CANVAS_HEIGHT) / this.tileSize);
        
        // 限制在地图范围内
        const renderStartX = Math.max(0, startX);
        const renderEndX = Math.min(this.widthInTiles, endX);
        const renderStartY = Math.max(0, startY);
        const renderEndY = Math.min(this.heightInTiles, endY);
        
        // 渲染可见范围内的瓦片
        for (let y = renderStartY; y < renderEndY; y++) {
            for (let x = renderStartX; x < renderEndX; x++) {
                const tile = this.tiles[y][x];
                const tileColor = this.tileColors[tile.type];
                
                if (tileColor) {
                    // 计算瓦片的像素位置
                    const tileX = x * this.tileSize;
                    const tileY = y * this.tileSize;
                    
                    // 渲染瓦片
                    this.renderTile(ctx, tileX, tileY, tile.type);
                }
            }
        }
    }
    
    /**
     * 渲染单个瓦片
     */
    renderTile(ctx, x, y, type) {
        // 保存上下文
        ctx.save();
        
        // 根据瓦片类型渲染
        switch (type) {
            case Config.TILE_TYPE.GROUND:
                // 地面
                ctx.fillStyle = Config.COLORS.GROUND;
                ctx.fillRect(x, y, this.tileSize, this.tileSize);
                
                // 地面顶部的草地效果
                ctx.fillStyle = '#228B22';
                ctx.fillRect(x, y, this.tileSize, 4);
                break;
                
            case Config.TILE_TYPE.BRICK:
                // 砖块
                ctx.fillStyle = Config.COLORS.BRICK;
                ctx.fillRect(x, y, this.tileSize, this.tileSize);
                
                // 砖块纹理
                ctx.strokeStyle = '#8B4513';
                ctx.lineWidth = 2;
                ctx.strokeRect(x + 1, y + 1, this.tileSize - 2, this.tileSize - 2);
                
                // 砖块分隔线
                ctx.beginPath();
                ctx.moveTo(x, y + this.tileSize / 2);
                ctx.lineTo(x + this.tileSize, y + this.tileSize / 2);
                ctx.stroke();
                
                ctx.beginPath();
                ctx.moveTo(x + this.tileSize / 2, y);
                ctx.lineTo(x + this.tileSize / 2, y + this.tileSize / 2);
                ctx.stroke();
                
                ctx.beginPath();
                ctx.moveTo(x + this.tileSize / 4, y + this.tileSize / 2);
                ctx.lineTo(x + this.tileSize / 4, y + this.tileSize);
                ctx.stroke();
                
                ctx.beginPath();
                ctx.moveTo(x + this.tileSize * 3 / 4, y + this.tileSize / 2);
                ctx.lineTo(x + this.tileSize * 3 / 4, y + this.tileSize);
                ctx.stroke();
                break;
                
            case Config.TILE_TYPE.PIPE_TOP:
                // 管道顶部
                ctx.fillStyle = Config.COLORS.PIPE;
                ctx.fillRect(x, y, this.tileSize, this.tileSize);
                
                // 管道顶部高光
                ctx.fillStyle = '#90EE90';
                ctx.fillRect(x + 2, y + 2, 4, this.tileSize - 4);
                break;
                
            case Config.TILE_TYPE.PIPE_BODY:
                // 管道主体
                ctx.fillStyle = Config.COLORS.PIPE;
                ctx.fillRect(x, y, this.tileSize, this.tileSize);
                
                // 管道主体高光
                ctx.fillStyle = '#90EE90';
                ctx.fillRect(x + 2, y, 4, this.tileSize);
                break;
                
            case Config.TILE_TYPE.QUESTION_BLOCK:
                // 问号砖块
                ctx.fillStyle = Config.COLORS.QUESTION_BLOCK;
                ctx.fillRect(x, y, this.tileSize, this.tileSize);
                
                // 问号
                ctx.fillStyle = '#8B4513';
                ctx.font = 'bold 20px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('?', x + this.tileSize / 2, y + this.tileSize / 2);
                break;
        }
        
        // 恢复上下文
        ctx.restore();
    }
}

// 导出地图类
window.TileMap = TileMap;
