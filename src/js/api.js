import config from '../../config/config.js';

class FeishuAPI {
    constructor() {
        this.appId = config.appId;
        this.appSecret = config.appSecret;
        this.baseUrl = config.baseUrl;
        this.spreadsheetId = config.spreadsheetId;
        this.tableId = config.tableId;
        this.accessToken = null;
        this.tokenExpireTime = 0;
    }

    // 获取访问令牌
    async getAccessToken() {
        // 检查令牌是否有效
        if (this.accessToken && Date.now() < this.tokenExpireTime) {
            return this.accessToken;
        }

        try {
            const response = await fetch(`${this.baseUrl}/auth/v3/app_access_token/internal/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    app_id: this.appId,
                    app_secret: this.appSecret,
                }),
            });

            const data = await response.json();
            
            if (data.code === 0) {
                this.accessToken = data.app_access_token;
                this.tokenExpireTime = Date.now() + (data.expire - 300) * 1000; // 提前5分钟刷新
                return this.accessToken;
            } else {
                throw new Error(`获取访问令牌失败: ${data.msg}`);
            }
        } catch (error) {
            console.error('获取访问令牌出错:', error);
            throw error;
        }
    }

    // 获取表格数据
    async getTableData() {
        try {
            const token = await this.getAccessToken();
            
            const response = await fetch(
                `${this.baseUrl}/bitable/v1/apps/${this.spreadsheetId}/tables/${this.tableId}/records/`,
                {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            const data = await response.json();
            
            if (data.code === 0) {
                return data.data.records;
            } else {
                throw new Error(`获取表格数据失败: ${data.msg}`);
            }
        } catch (error) {
            console.error('获取表格数据出错:', error);
            throw error;
        }
    }

    // 获取文章列表
    async getPosts() {
        try {
            const records = await this.getTableData();
            
            // 转换数据格式
            const posts = records.map(record => {
                const fields = record.fields;
                return {
                    id: record.record_id,
                    title: fields['标题'] || '无标题',
                    content: fields['内容'] || '',
                    publishDate: fields['发布日期'] ? new Date(fields['发布日期']) : null,
                    category: fields['分类'] || '',
                    tags: fields['标签'] || [],
                    coverImage: fields['封面图片'] ? fields['封面图片'][0].url : '',
                    status: fields['状态'] || '草稿'
                };
            });

            // 过滤已发布的文章并按日期排序
            return posts
                .filter(post => post.status === '已发布')
                .sort((a, b) => b.publishDate - a.publishDate);
        } catch (error) {
            console.error('获取文章列表出错:', error);
            throw error;
        }
    }

    // 获取分类列表
    async getCategories() {
        try {
            const posts = await this.getPosts();
            const categories = new Set();
            
            posts.forEach(post => {
                if (post.category) {
                    categories.add(post.category);
                }
            });

            return Array.from(categories);
        } catch (error) {
            console.error('获取分类列表出错:', error);
            throw error;
        }
    }

    // 获取标签列表
    async getTags() {
        try {
            const posts = await this.getPosts();
            const tags = new Set();
            
            posts.forEach(post => {
                if (post.tags && post.tags.length > 0) {
                    post.tags.forEach(tag => {
                        tags.add(tag);
                    });
                }
            });

            return Array.from(tags);
        } catch (error) {
            console.error('获取标签列表出错:', error);
            throw error;
        }
    }
}

export default new FeishuAPI();
