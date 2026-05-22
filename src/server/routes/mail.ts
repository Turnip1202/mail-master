import { Router } from 'express';
import * as path from 'path';
import type { SendMailRequest, SendLog, EmailConfig, MailTemplate, Attachment } from '../../shared/types.ts';
import { readJsonFile, writeJsonFile, generateId } from '../utils/storage.ts';
import { sendMail } from '../utils/mailer.ts';

const router = Router();
const LOG_FILE = 'logs.json';
const CONFIG_FILE = 'config.json';
const TEMPLATE_FILE = 'templates.json';
const ATTACHMENT_FILE = 'attachments.json';

router.post('/send', async (req, res) => {
  const request: SendMailRequest = req.body;
  const configs = readJsonFile<EmailConfig>(CONFIG_FILE);
  const config = configs.find((c) => c.id === request.configId);

  if (!config) {
    res.json({
      code: 400,
      data: null,
      msg: '邮箱配置不存在',
      timestamp: Date.now(),
    });
    return;
  }

  let content = request.content;
  let subject = request.subject;

  if (request.templateId) {
    const templates = readJsonFile<MailTemplate>(TEMPLATE_FILE);
    const template = templates.find((t) => t.id === request.templateId);
    if (template) {
      content = template.content;
      subject = template.subject;
    }
  }

  if (request.variables) {
    Object.keys(request.variables).forEach((key) => {
      const value = request.variables![key];
      content = content.replace(new RegExp(`{{${key}}}`, 'g'), value);
      subject = subject.replace(new RegExp(`{{${key}}}`, 'g'), value);
    });
  }

  const attachments: { filename: string; path: string; contentType?: string }[] = [];
  if (request.attachments && request.attachments.length > 0) {
    const attachmentList = readJsonFile<Attachment>(ATTACHMENT_FILE);
    request.attachments.forEach((id) => {
      const attachment = attachmentList.find((a) => a.id === id);
      if (attachment && path.isAbsolute(attachment.path)) {
        attachments.push({
          filename: attachment.originalName,
          path: attachment.path,
          contentType: attachment.mimeType,
        });
      }
    });
  }

  const result = await sendMail(config, {
    to: request.to,
    cc: request.cc,
    bcc: request.bcc,
    subject,
    content,
    contentType: request.contentType,
    attachments,
  });

  const log: SendLog = {
    id: generateId(),
    subject,
    to: request.to,
    cc: request.cc || [],
    bcc: request.bcc || [],
    status: result.success ? 'success' : 'failed',
    errorMessage: result.error || '',
    sentAt: Date.now(),
    configId: request.configId,
    templateId: request.templateId,
  };

  const logs = readJsonFile<SendLog>(LOG_FILE);
  logs.unshift(log);
  writeJsonFile(LOG_FILE, logs);

  res.json({
    code: result.success ? 200 : 500,
    data: { success: result.success, logId: log.id },
    msg: result.success ? '发送成功' : result.error || '发送失败',
    timestamp: Date.now(),
  });
});

router.get('/logs', (req, res) => {
  const logs = readJsonFile<SendLog>(LOG_FILE);
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const status = req.query.status as string;

  let filtered = logs;
  if (status) {
    filtered = logs.filter((l) => l.status === status);
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginated = filtered.slice(start, end);

  res.json({
    code: 200,
    data: {
      list: paginated,
      total,
      page,
      limit,
    },
    msg: 'success',
    timestamp: Date.now(),
  });
});

router.get('/logs/:id', (req, res) => {
  const logs = readJsonFile<SendLog>(LOG_FILE);
  const log = logs.find((l) => l.id === req.params.id);
  if (log) {
    res.json({
      code: 200,
      data: log,
      msg: 'success',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '日志不存在',
      timestamp: Date.now(),
    });
  }
});

router.delete('/logs/:id', (req, res) => {
  const logs = readJsonFile<SendLog>(LOG_FILE);
  const filtered = logs.filter((l) => l.id !== req.params.id);
  if (filtered.length !== logs.length) {
    writeJsonFile(LOG_FILE, filtered);
    res.json({
      code: 200,
      data: null,
      msg: '删除成功',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '日志不存在',
      timestamp: Date.now(),
    });
  }
});

export default router;
