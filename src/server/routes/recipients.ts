import { Router } from 'express';
import type { Recipient, RecipientGroup } from '../../shared/types.ts';
import { readJsonFile, writeJsonFile, generateId } from '../utils/storage.ts';

const router = Router();
const RECIPIENTS_FILE = 'recipients.json';
const GROUPS_FILE = 'groups.json';

router.get('/', (req, res) => {
  const recipients = readJsonFile<Recipient>(RECIPIENTS_FILE);
  const group = req.query.group as string;
  let filtered = recipients;
  if (group) {
    filtered = recipients.filter((r) => r.group === group);
  }
  res.json({
    code: 200,
    data: filtered,
    msg: 'success',
    timestamp: Date.now(),
  });
});

router.get('/groups', (req, res) => {
  const groups = readJsonFile<RecipientGroup>(GROUPS_FILE);
  res.json({
    code: 200,
    data: groups,
    msg: 'success',
    timestamp: Date.now(),
  });
});

router.post('/groups', (req, res) => {
  const groups = readJsonFile<RecipientGroup>(GROUPS_FILE);
  const now = Date.now();
  const newGroup: RecipientGroup = {
    id: generateId(),
    name: req.body.name,
    description: req.body.description || '',
    createdAt: now,
  };
  groups.push(newGroup);
  writeJsonFile(GROUPS_FILE, groups);
  res.json({
    code: 200,
    data: newGroup,
    msg: '创建成功',
    timestamp: Date.now(),
  });
});

router.delete('/groups/:id', (req, res) => {
  const groups = readJsonFile<RecipientGroup>(GROUPS_FILE);
  const recipients = readJsonFile<Recipient>(RECIPIENTS_FILE);
  const filteredGroups = groups.filter((g) => g.id !== req.params.id);
  if (filteredGroups.length !== groups.length) {
    const updatedRecipients = recipients.map((r) =>
      r.group === req.params.id ? { ...r, group: '' } : r
    );
    writeJsonFile(GROUPS_FILE, filteredGroups);
    writeJsonFile(RECIPIENTS_FILE, updatedRecipients);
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
      msg: '分组不存在',
      timestamp: Date.now(),
    });
  }
});

router.get('/:id', (req, res) => {
  const recipients = readJsonFile<Recipient>(RECIPIENTS_FILE);
  const recipient = recipients.find((r) => r.id === req.params.id);
  if (recipient) {
    res.json({
      code: 200,
      data: recipient,
      msg: 'success',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '收件人不存在',
      timestamp: Date.now(),
    });
  }
});

router.post('/', (req, res) => {
  const recipients = readJsonFile<Recipient>(RECIPIENTS_FILE);
  const now = Date.now();
  const newRecipient: Recipient = {
    id: generateId(),
    name: req.body.name,
    email: req.body.email,
    group: req.body.group || '',
    createdAt: now,
  };
  recipients.push(newRecipient);
  writeJsonFile(RECIPIENTS_FILE, recipients);
  res.json({
    code: 200,
    data: newRecipient,
    msg: '创建成功',
    timestamp: Date.now(),
  });
});

router.put('/:id', (req, res) => {
  const recipients = readJsonFile<Recipient>(RECIPIENTS_FILE);
  const index = recipients.findIndex((r) => r.id === req.params.id);
  if (index !== -1) {
    recipients[index] = {
      ...recipients[index],
      ...req.body,
    };
    writeJsonFile(RECIPIENTS_FILE, recipients);
    res.json({
      code: 200,
      data: recipients[index],
      msg: '更新成功',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '收件人不存在',
      timestamp: Date.now(),
    });
  }
});

router.delete('/:id', (req, res) => {
  const recipients = readJsonFile<Recipient>(RECIPIENTS_FILE);
  const filtered = recipients.filter((r) => r.id !== req.params.id);
  if (filtered.length !== recipients.length) {
    writeJsonFile(RECIPIENTS_FILE, filtered);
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
      msg: '收件人不存在',
      timestamp: Date.now(),
    });
  }
});

router.post('/import', (req, res) => {
  const recipients = readJsonFile<Recipient>(RECIPIENTS_FILE);
  const now = Date.now();
  const data = req.body.data as { name: string; email: string; group?: string }[];
  const newRecipients: Recipient[] = data.map((item) => ({
    id: generateId(),
    name: item.name,
    email: item.email,
    group: item.group || '',
    createdAt: now,
  }));
  recipients.push(...newRecipients);
  writeJsonFile(RECIPIENTS_FILE, recipients);
  res.json({
    code: 200,
    data: newRecipients,
    msg: `成功导入 ${newRecipients.length} 条记录`,
    timestamp: Date.now(),
  });
});

export default router;
