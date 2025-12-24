import feishuAPI from './api.js';
import { formatDate, truncateText } from './utils.js';

class BlogApp {
    constructor() {
        this.posts = [];
        this.categories = [];
        this.tags = [];
        this.init();
    }

    // 初始化应用
    async init() {
        try {
            // 加载数据
            await this.loadData();
            
            // 渲染页面
            this.renderPosts();
            this.renderCategories();
            this.renderTags();
            this.renderLatestPosts();
        } catch (error) {
            console.error('初始化应用出错:', error);
            this.showError('加载数据失败，请稍后重试');
        }
    }

    // 加载数据
    async loadData() {
        try {
            // 尝试从飞书API获取数据
            this.posts = await feishuAPI.getPosts();
            this.categories = await feishuAPI.getCategories();
            this.tags = await feishuAPI.getTags();
        } catch (error) {
            // 如果API获取失败，使用模拟数据
            console.log('使用模拟数据');
            this.posts = this.getMockPosts();
            this.categories = this.getMockCategories();
            this.tags = this.getMockTags();
        }
    }

    // 获取模拟文章数据
    getMockPosts() {
        return [
            {
                id: '1',
                title: '第一篇博客文章',
                content: '<h3>欢迎来到我的博客</h3><p>这是我的第一篇博客文章，使用飞书多维表格驱动。</p><p>这个博客网站使用了原生HTML、CSS和JavaScript开发，无需后端服务器即可运行。</p>',
                publishDate: new Date('2025-12-20'),
                category: '技术',
                tags: ['前端', 'JavaScript'],
                coverImage: '',
                status: '已发布'
            },
            {
                id: '2',
                title: '如何使用飞书多维表格',
                content: '<h3>飞书多维表格使用指南</h3><p>飞书多维表格是一个功能强大的协作工具，可以用于数据管理、项目管理等多种场景。</p><p>在这个博客中，我们使用飞书多维表格作为数据源，通过API获取数据并展示在前端页面上。</p>',
                publishDate: new Date('2025-12-18'),
                category: '工具',
                tags: ['飞书', '协作'],
                coverImage: '',
                status: '已发布'
            },
            {
                id: '3',
                title: '前端开发最佳实践',
                content: '<h3>前端开发建议</h3><p>在前端开发中，我们需要关注代码质量、性能优化、用户体验等多个方面。</p><p>本文将介绍一些前端开发的最佳实践，帮助你写出更好的代码。</p>',
                publishDate: new Date('2025-12-15'),
                category: '技术',
                tags: ['前端', '最佳实践'],
                coverImage: '',
                status: '已发布'
            }
        ];
    }

    // 获取模拟分类数据
    getMockCategories() {
        return ['技术', '工具', '生活'];
    }

    // 获取模拟标签数据
    getMockTags() {
        return ['前端', 'JavaScript', '飞书', '协作', '最佳实践'];
    }

    // 渲染文章列表
    renderPosts() {
        const postsList = document.getElementById('posts-list');
        
        if (this.posts.length === 0) {
            postsList.innerHTML = '<div class="loading">暂无文章</div>';
            return;
        }

        const html = this.posts.map(post => `
            <article class="post-card">
                <h2 class="post-title">
                    <a href="#" class="post-title-link" data-id="${post.id}">${post.title}</a>
                </h2>
                <div class="post-meta">
                    <span class="post-date">${formatDate(post.publishDate)}</span>
                    ${post.category ? `<span class="post-category">${post.category}</span>` : ''}
                    <span class="post-tags">
                        ${post.tags.map(tag => `<a href="#" class="tag" data-tag="${tag}">${tag}</a>`).join('')}
                    </span>
                </div>
                <div class="post-excerpt">${truncateText(post.content)}</div>
                <a href="#" class="read-more" data-id="${post.id}">阅读全文</a>
            </article>
        `).join('');

        postsList.innerHTML = html;

        // 添加阅读全文点击事件
        this.addReadMoreListeners();
        // 添加标签点击事件
        this.addTagListeners();
    }

    // 渲染分类列表
    renderCategories() {
        const categoriesList = document.getElementById('categories-list');
        
        if (this.categories.length === 0) {
            categoriesList.innerHTML = '<li class="no-categories">暂无分类</li>';
            return;
        }

        const html = this.categories.map(category => `
            <li class="category-item">
                <a href="#" class="category-link" data-category="${category}">${category}</a>
            </li>
        `).join('');

        categoriesList.innerHTML = html;

        // 添加分类点击事件
        this.addCategoryListeners();
    }

    // 渲染标签云
    renderTags() {
        const tagsCloud = document.getElementById('tags-cloud');
        
        if (this.tags.length === 0) {
            tagsCloud.innerHTML = '<div class="no-tags">暂无标签</div>';
            return;
        }

        const html = this.tags.map(tag => `
            <span class="tag-item">
                <a href="#" class="tag-link" data-tag="${tag}">${tag}</a>
            </span>
        `).join('');

        tagsCloud.innerHTML = html;

        // 添加标签点击事件
        this.addTagListeners();
    }

    // 渲染最新文章
    renderLatestPosts() {
        const latestPosts = document.getElementById('latest-posts');
        
        if (this.posts.length === 0) {
            latestPosts.innerHTML = '<li class="no-latest-posts">暂无文章</li>';
            return;
        }

        // 获取最新的5篇文章
        const recentPosts = this.posts.slice(0, 5);

        const html = recentPosts.map(post => `
            <li class="latest-post-item">
                <a href="#" class="latest-post-link" data-id="${post.id}">${post.title}</a>
                <span class="latest-post-date">${formatDate(post.publishDate, 'YYYY-MM-DD')}</span>
            </li>
        `).join('');

        latestPosts.innerHTML = html;

        // 添加最新文章点击事件
        this.addLatestPostListeners();
    }

    // 添加阅读全文点击事件
    addReadMoreListeners() {
        const readMoreLinks = document.querySelectorAll('.read-more');
        readMoreLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const postId = link.dataset.id;
                this.showPostDetail(postId);
            });
        });
        
        // 同时为标题链接添加事件
        const postTitleLinks = document.querySelectorAll('.post-title-link');
        postTitleLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const postId = link.dataset.id;
                this.showPostDetail(postId);
            });
        });
    }

    // 添加分类点击事件
    addCategoryListeners() {
        const categoryLinks = document.querySelectorAll('.category-link');
        categoryLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.dataset.category;
                this.filterPostsByCategory(category);
            });
        });
    }

    // 添加标签点击事件
    addTagListeners() {
        const tagLinks = document.querySelectorAll('.tag-link');
        tagLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tag = link.dataset.tag;
                this.filterPostsByTag(tag);
            });
        });
    }

    // 添加最新文章点击事件
    addLatestPostListeners() {
        const latestPostLinks = document.querySelectorAll('.latest-post-link');
        latestPostLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const postId = link.dataset.id;
                this.showPostDetail(postId);
            });
        });
    }

    // 按分类筛选文章
    filterPostsByCategory(category) {
        console.log('按分类筛选:', category);
        // TODO: 实现按分类筛选文章的功能
    }

    // 按标签筛选文章
    filterPostsByTag(tag) {
        console.log('按标签筛选:', tag);
        // TODO: 实现按标签筛选文章的功能
    }

    // 显示文章详情
    showPostDetail(postId) {
        console.log('显示文章详情:', postId);
        // TODO: 实现显示文章详情的功能
    }

    // 显示错误信息
    showError(message) {
        const postsList = document.getElementById('posts-list');
        postsList.innerHTML = `<div class="error">${message}</div>`;
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new BlogApp();
});
