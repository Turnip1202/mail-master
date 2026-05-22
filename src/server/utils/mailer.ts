import * as nodemailer from 'nodemailer';
import type { Transporter, SendMailOptions } from 'nodemailer';
import type { EmailConfig } from '../../shared/types.ts';

export async function createTransporter(config: EmailConfig): Promise<Transporter> {
  return nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: config.smtpSecure,
    auth: {
      user: config.username,
      pass: config.password,
    },
  });
}

export async function testConnection(config: Omit<EmailConfig, 'id' | 'name' | 'description' | 'createdAt' | 'updatedAt'>, toEmail: string): Promise<boolean> {
  try {
    const transporter = await createTransporter(config as EmailConfig);
    const info = await transporter.sendMail({
      from: `"Test" <${config.fromEmail}>`,
      to: toEmail,
      subject: '邮箱配置测试',
      text: '您的邮箱配置测试成功！',
    });
    return info.accepted.length > 0;
  } catch {
    return false;
  }
}

export async function sendMail(
  config: EmailConfig,
  options: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject: string;
    content: string;
    contentType: 'html' | 'text';
    attachments?: { filename: string; path: string; contentType?: string }[];
  }
): Promise<{ success: boolean; error?: string }> {
  try {
    const transporter = await createTransporter(config);
    
    const mailOptions: SendMailOptions = {
      from: `"${config.fromName || config.username}" <${config.fromEmail}>`,
      to: options.to,
      cc: options.cc,
      bcc: options.bcc,
      subject: options.subject,
      [options.contentType]: options.content,
      attachments: options.attachments,
    };

    const info = await transporter.sendMail(mailOptions);
    return { success: info.accepted.length > 0 };
  } catch (error: any) {
    return { success: false, error: error.message || '发送失败' };
  }
}
