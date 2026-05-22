import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { ensureDataDir, writeJsonFile } from './utils/storage.ts';
import type { EmailConfig, MailTemplate, Recipient, RecipientGroup } from '../shared/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../../data');

// 默认邮箱配置
const DEFAULT_CONFIGS: EmailConfig[] = [
  {
    id: '1',
    name: '示例配置',
    smtpHost: 'smtp.example.com',
    smtpPort: 587,
    smtpSecure: false,
    username: 'your@email.com',
    password: 'yourpassword',
    fromEmail: 'your@email.com',
    fromName: '管理员',
    description: '这是一个示例SMTP配置，请填写您的真实信息',
    createdAt: Date.now(),
    updatedAt: Date.now()
  }
];

// 默认邮件模板
const DEFAULT_TEMPLATES: MailTemplate[] = [
  {
    id: '1',
    name: '欢迎邮件',
    subject: '🎉 欢迎加入{{company}}，{{name}}！',
    content: '<!DOCTYPE html><html><head><style>body{font-family:"Segoe UI",Arial,sans-serif;background:#f5f7fa;padding:20px;}.container{max-width:600px;margin:0 auto;background:white;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);overflow:hidden;}.header{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:white;padding:30px;text-align:center;}.logo{font-size:36px;margin-bottom:10px;}.title{font-size:24px;font-weight:600;margin:0;}.subtitle{opacity:0.9;font-size:14px;margin-top:8px;}.content{padding:30px;color:#333;}.greeting{font-size:18px;margin-bottom:20px;}.feature{display:flex;align-items:flex-start;margin-bottom:20px;padding:16px;background:#f8f9fa;border-radius:12px;}.feature-icon{width:48px;height:48px;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);border-radius:12px;display:flex;align-items:center;justify-content:center;color:white;font-size:20px;margin-right:16px;flex-shrink:0;}.feature-title{font-weight:600;color:#333;margin-bottom:4px;}.feature-desc{color:#666;font-size:14px;margin:0;}.cta{text-align:center;margin:30px 0;}.btn{display:inline-block;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:white;padding:14px 32px;border-radius:30px;text-decoration:none;font-weight:500;font-size:16px;transition:transform 0.3s,box-shadow 0.3s;}.btn:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(102,126,234,0.4);}.footer{background:#f8f9fa;padding:20px;text-align:center;color:#999;font-size:13px;border-top:1px solid #eee;}.highlight{color:#667eea;font-weight:600;}</style></head><body><div class="container"><div class="header"><div class="logo">📧</div><h1 class="title">欢迎加入{{company}}</h1><p class="subtitle">{{date}}</p></div><div class="content"><p class="greeting">尊敬的 <span class="highlight">{{name}}</span>，</p><p>感谢您注册成为我们的用户！我们非常高兴能为您提供服务。</p><div class="feature"><div class="feature-icon">🚀</div><div><div class="feature-title">快速开始</div><div class="feature-desc">立即体验我们的核心功能，提升您的工作效率</div></div></div><div class="feature"><div class="feature-icon">🎯</div><div><div class="feature-title">专属服务</div><div class="feature-desc">享受专属客服支持，随时为您解答疑问</div></div></div><div class="feature"><div class="feature-icon">📊</div><div><div class="feature-title">数据分析</div><div class="feature-desc">实时查看数据报告，洞察业务趋势</div></div></div><div class="cta"><a href="{{actionUrl}}" class="btn">立即开始</a></div></div><div class="footer"><p>如有任何问题，请回复此邮件或联系我们：{{supportEmail}}</p><p>&copy; {{year}} {{company}}. 保留所有权利。</p></div></div></body></html>',
    type: 'html',
    variables: ['name', 'company', 'date', 'actionUrl', 'supportEmail', 'year'],
    description: '新用户注册欢迎邮件，精美的渐变设计，包含功能介绍和CTA按钮',
    createdAt: Date.now(),
    updatedAt: Date.now()
  }
];

// 默认收件人分组
const DEFAULT_GROUPS: RecipientGroup[] = [
  {
    id: '1',
    name: '默认分组',
    description: '默认收件人分组',
    createdAt: Date.now()
  }
];

// 默认收件人
const DEFAULT_RECIPIENTS: Recipient[] = [
  {
    id: '1',
    name: '示例用户',
    email: 'test@example.com',
    group: '默认分组',
    createdAt: Date.now()
  }
];

const INIT_FILES = [
  { filename: 'config.json', defaultData: DEFAULT_CONFIGS },
  { filename: 'templates.json', defaultData: DEFAULT_TEMPLATES },
  { filename: 'groups.json', defaultData: DEFAULT_GROUPS },
  { filename: 'recipients.json', defaultData: DEFAULT_RECIPIENTS },
  { filename: 'logs.json', defaultData: [] },
  { filename: 'attachments.json', defaultData: [] }
];

export function initDataFiles(): void {
  ensureDataDir();
  
  for (const { filename, defaultData } of INIT_FILES) {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) {
      console.log(`[Init] Creating ${filename} with default data...`);
      writeJsonFile(filename, defaultData);
    }
  }
  
  console.log('[Init] Data initialization complete!');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  initDataFiles();
}
