/**
 * 工具函数库
 */

/**
 * 格式化日期
 * @param {Date} date - 日期对象
 * @param {string} format - 格式化字符串，默认为 'YYYY-MM-DD'
 * @returns {string} - 格式化后的日期字符串
 */
export function formatDate(date, format = 'YYYY-MM-DD') {
    if (!date) return '';
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return format
        .replace('YYYY', year)
        .replace('MM', month)
        .replace('DD', day)
        .replace('HH', hours)
        .replace('mm', minutes)
        .replace('ss', seconds);
}

/**
 * 截取文本摘要
 * @param {string} text - 原始文本
 * @param {number} length - 摘要长度
 * @returns {string} - 截取后的文本
 */
export function truncateText(text, length = 150) {
    if (!text) return '';
    
    // 移除HTML标签
    const plainText = text.replace(/<[^>]*>/g, '');
    
    if (plainText.length <= length) {
        return plainText;
    }
    
    return plainText.substring(0, length) + '...';
}

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 防抖处理后的函数
 */
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * 节流函数
 * @param {Function} func - 要执行的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} - 节流处理后的函数
 */
export function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * 生成随机ID
 * @returns {string} - 随机ID
 */
export function generateId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * 计算阅读时间
 * @param {string} text - 文章内容
 * @param {number} wordsPerMinute - 每分钟阅读字数，默认300
 * @returns {number} - 阅读时间（分钟）
 */
export function calculateReadingTime(text, wordsPerMinute = 300) {
    if (!text) return 0;
    
    // 移除HTML标签
    const plainText = text.replace(/<[^>]*>/g, '');
    
    // 计算中文字符数（每个中文字符算一个字）
    const chineseChars = plainText.match(/[\u4e00-\u9fa5]/g) || [];
    
    // 计算英文单词数（按空格分割）
    const englishWords = plainText.replace(/[\u4e00-\u9fa5]/g, '').match(/\b\w+\b/g) || [];
    
    // 总字数 = 中文字符数 + 英文单词数
    const totalWords = chineseChars.length + englishWords.length;
    
    // 计算阅读时间（分钟）
    const readingTime = Math.ceil(totalWords / wordsPerMinute);
    
    return Math.max(1, readingTime); // 最少1分钟
}
