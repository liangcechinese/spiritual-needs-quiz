// 环境配置
const config = {
    // 开发环境
    development: {
        apiBaseUrl: 'http://localhost:3000/api'
    },

    // 生产环境（部署后需要更新）
    production: {
        // 部署后，请将此处更新为实际的后端 API 地址
        // 例如: 'https://your-backend-app.onrender.com/api'
        apiBaseUrl: 'https://your-backend-app.onrender.com/api'
    }
};

// 自动检测环境
const isDevelopment = window.location.hostname === 'localhost' ||
                      window.location.hostname === '127.0.0.1' ||
                      window.location.protocol === 'file:';

// 导出当前环境的配置
const currentConfig = isDevelopment ? config.development : config.production;
