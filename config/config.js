// 飞书多维表格API配置
export default {
  // 飞书开放平台应用信息
  appId: 'your_app_id_here',
  appSecret: 'your_app_secret_here',
  
  // 多维表格信息
  spreadsheetId: 'your_spreadsheet_id_here',
  tableId: 'your_table_id_here',
  
  // API基础URL
  baseUrl: 'https://open.feishu.cn/open-apis',
  
  // 刷新令牌过期时间（毫秒）
  tokenExpireTime: 1000 * 60 * 60 * 2 // 2小时
};
