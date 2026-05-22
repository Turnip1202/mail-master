import { Router } from 'express';
import type { MailTemplate } from '../../shared/types.ts';
import { readJsonFile, writeJsonFile, generateId } from '../utils/storage.ts';

const router = Router();
const FILE_NAME = 'templates.json';

router.get('/', (req, res) => {
  const templates = readJsonFile<MailTemplate>(FILE_NAME);
  res.json({
    code: 200,
    data: templates,
    msg: 'success',
    timestamp: Date.now(),
  });
});

router.get('/:id', (req, res) => {
  const templates = readJsonFile<MailTemplate>(FILE_NAME);
  const template = templates.find((t) => t.id === req.params.id);
  if (template) {
    res.json({
      code: 200,
      data: template,
      msg: 'success',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '模板不存在',
      timestamp: Date.now(),
    });
  }
});

router.post('/', (req, res) => {
  const templates = readJsonFile<MailTemplate>(FILE_NAME);
  const now = Date.now();
  const content = req.body.content || '';
  const variables = extractVariables(content);
  const newTemplate: MailTemplate = {
    id: generateId(),
    name: req.body.name,
    subject: req.body.subject,
    content,
    type: req.body.type || 'html',
    variables,
    description: req.body.description || '',
    createdAt: now,
    updatedAt: now,
  };
  templates.push(newTemplate);
  writeJsonFile(FILE_NAME, templates);
  res.json({
    code: 200,
    data: newTemplate,
    msg: '创建成功',
    timestamp: Date.now(),
  });
});

router.put('/:id', (req, res) => {
  const templates = readJsonFile<MailTemplate>(FILE_NAME);
  const index = templates.findIndex((t) => t.id === req.params.id);
  if (index !== -1) {
    const content = req.body.content || templates[index].content;
    const variables = extractVariables(content);
    templates[index] = {
      ...templates[index],
      ...req.body,
      content,
      variables,
      updatedAt: Date.now(),
    };
    writeJsonFile(FILE_NAME, templates);
    res.json({
      code: 200,
      data: templates[index],
      msg: '更新成功',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '模板不存在',
      timestamp: Date.now(),
    });
  }
});

router.delete('/:id', (req, res) => {
  const templates = readJsonFile<MailTemplate>(FILE_NAME);
  const filtered = templates.filter((t) => t.id !== req.params.id);
  if (filtered.length !== templates.length) {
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
      msg: '模板不存在',
      timestamp: Date.now(),
    });
  }
});

function extractVariables(content: string): string[] {
  const regex = /\{\{(\w+)\}\}/g;
  const matches: string[] = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    if (!matches.includes(match[1])) {
      matches.push(match[1]);
    }
  }
  return matches;
}

export default router;
