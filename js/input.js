/**
 * 输入处理系统
 * 负责处理键盘输入
 */

class Input {
    constructor() {
        // 按键状态
        this.keys = {
            left: false,
            right: false,
            up: false,
            down: false,
            jump: false,
            action: false
        };
        
        // 绑定事件处理函数
        this.handleKeyDown = this.handleKeyDown.bind(this);
        this.handleKeyUp = this.handleKeyUp.bind(this);
    }
    
    /**
     * 初始化输入系统
     */
    init() {
        // 添加事件监听器
        document.addEventListener('keydown', this.handleKeyDown);
        document.addEventListener('keyup', this.handleKeyUp);
    }
    
    /**
     * 处理按键按下事件
     */
    handleKeyDown(event) {
        // 阻止默认行为，防止页面滚动等
        event.preventDefault();
        
        // 更新按键状态
        switch (event.key) {
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.keys.left = true;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.keys.right = true;
                break;
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.keys.up = true;
                this.keys.jump = true;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.keys.down = true;
                break;
            case ' ':
                this.keys.jump = true;
                break;
            case 'Enter':
                this.keys.action = true;
                break;
        }
    }
    
    /**
     * 处理按键释放事件
     */
    handleKeyUp(event) {
        // 阻止默认行为
        event.preventDefault();
        
        // 更新按键状态
        switch (event.key) {
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.keys.left = false;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.keys.right = false;
                break;
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.keys.up = false;
                this.keys.jump = false;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.keys.down = false;
                break;
            case ' ':
                this.keys.jump = false;
                break;
            case 'Enter':
                this.keys.action = false;
                break;
        }
    }
    
    /**
     * 检查是否按下了左方向键
     */
    isLeftPressed() {
        return this.keys.left;
    }
    
    /**
     * 检查是否按下了右方向键
     */
    isRightPressed() {
        return this.keys.right;
    }
    
    /**
     * 检查是否按下了上方向键
     */
    isUpPressed() {
        return this.keys.up;
    }
    
    /**
     * 检查是否按下了下方向键
     */
    isDownPressed() {
        return this.keys.down;
    }
    
    /**
     * 检查是否按下了跳跃键
     */
    isJumpPressed() {
        return this.keys.jump;
    }
    
    /**
     * 检查是否按下了动作键
     */
    isActionPressed() {
        return this.keys.action;
    }
    
    /**
     * 清除所有按键状态
     */
    clear() {
        for (let key in this.keys) {
            this.keys[key] = false;
        }
    }
}

// 导出输入类
window.Input = Input;
