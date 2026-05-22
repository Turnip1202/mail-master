import { Router } from 'express';
import type { EmailConfig, ApiResponse, TestConfigRequest } from '../../shared/types.ts';
import { readJsonFile, writeJsonFile, generateId } from '../utils/storage.ts';
import { testConnection } from '../utils/mailer.ts';

const router = Router();
const FILE_NAME = 'config.json';

router.get('/', (req, res) => {
  const configs = readJsonFile<EmailConfig>(FILE_NAME);
  res.json({
    code: 200,
    data: configs,
    msg: 'success',
    timestamp: Date.now(),
  });
});

router.get('/:id', (req, res) => {
  const configs = readJsonFile<EmailConfig>(FILE_NAME);
  const config = configs.find((c) => c.id === req.params.id);
  if (config) {
    res.json({
      code: 200,
      data: config,
      msg: 'success',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '配置不存在',
      timestamp: Date.now(),
    });
  }
});

router.post('/', (req, res) => {
  const configs = readJsonFile<EmailConfig>(FILE_NAME);
  const now = Date.now();
  const newConfig: EmailConfig = {
    id: generateId(),
    name: req.body.name,
    smtpHost: req.body.smtpHost,
    smtpPort: req.body.smtpPort,
    smtpSecure: req.body.smtpSecure,
    username: req.body.username,
    password: req.body.password,
    fromEmail: req.body.fromEmail,
    fromName: req.body.fromName || '',
    description: req.body.description || '',
    createdAt: now,
    updatedAt: now,
  };
  configs.push(newConfig);
  writeJsonFile(FILE_NAME, configs);
  res.json({
    code: 200,
    data: newConfig,
    msg: '创建成功',
    timestamp: Date.now(),
  });
});

router.put('/:id', (req, res) => {
  const configs = readJsonFile<EmailConfig>(FILE_NAME);
  const index = configs.findIndex((c) => c.id === req.params.id);
  if (index !== -1) {
    configs[index] = {
      ...configs[index],
      ...req.body,
      updatedAt: Date.now(),
    };
    writeJsonFile(FILE_NAME, configs);
    res.json({
      code: 200,
      data: configs[index],
      msg: '更新成功',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '配置不存在',
      timestamp: Date.now(),
    });
  }
});

router.delete('/:id', (req, res) => {
  const configs = readJsonFile<EmailConfig>(FILE_NAME);
  const filtered = configs.filter((c) => c.id !== req.params.id);
  if (filtered.length !== configs.length) {
    writeJsonFile(FILE_NAME, filtered);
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
      msg: '配置不存在',
      timestamp: Date.now(),
    });
  }
});

router.post('/test', async (req, res) => {
  const params: TestConfigRequest = req.body;
  const success = await testConnection(
    {
      smtpHost: params.smtpHost,
      smtpPort: params.smtpPort,
      smtpSecure: params.smtpSecure,
      username: params.username,
      password: params.password,
      fromEmail: params.fromEmail,
      fromName: 'Test',
    },
    params.toEmail
  );
  res.json({
    code: success ? 200 : 500,
    data: success,
    msg: success ? '测试成功' : '测试失败，请检查配置',
    timestamp: Date.now(),
  });
});

export default router;
