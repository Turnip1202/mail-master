import { Router } from 'express';
import multer from 'multer';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import * as iconv from 'iconv-lite';
import type { Attachment } from '../../shared/types.ts';
import { readJsonFile, writeJsonFile, generateId } from '../utils/storage.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();
const FILE_NAME = 'attachments.json';
const UPLOAD_DIR = path.join(__dirname, '../../../uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}-${Math.random().toString(36).substr(2)}${ext}`;
    cb(null, filename);
  },
});

const upload = multer({ storage });

router.get('/', (req, res) => {
  const attachments = readJsonFile<Attachment>(FILE_NAME);
  res.json({
    code: 200,
    data: attachments,
    msg: 'success',
    timestamp: Date.now(),
  });
});

router.get('/:id', (req, res) => {
  const attachments = readJsonFile<Attachment>(FILE_NAME);
  const attachment = attachments.find((a) => a.id === req.params.id);
  if (attachment) {
    res.json({
      code: 200,
      data: attachment,
      msg: 'success',
      timestamp: Date.now(),
    });
  } else {
    res.json({
      code: 404,
      data: null,
      msg: '附件不存在',
      timestamp: Date.now(),
    });
  }
});

router.post('/', upload.single('file'), (req, res) => {
  if (!req.file) {
    res.json({
      code: 400,
      data: null,
      msg: '请选择文件',
      timestamp: Date.now(),
    });
    return;
  }

  const attachments = readJsonFile<Attachment>(FILE_NAME);
  const now = Date.now();
  
  let originalName = req.file.originalname;
  
  try {
    if (/[\u0080-\uFFFF]/.test(originalName)) {
      originalName = decodeURIComponent(escape(originalName));
    } else if (process.platform === 'win32') {
      const isGbk = /[\x81-\xFE][\x40-\xFE]/.test(originalName);
      if (isGbk) {
        originalName = iconv.decode(Buffer.from(originalName, 'binary'), 'gbk');
      } else {
        try {
          originalName = decodeURIComponent(originalName);
        } catch {
        }
      }
    }
  } catch (e) {
    console.error('文件名编码转换失败:', e);
  }

  const newAttachment: Attachment = {
    id: generateId(),
    filename: req.file.filename,
    originalName: originalName,
    path: req.file.path,
    size: req.file.size,
    mimeType: req.file.mimetype,
    createdAt: now,
  };
  attachments.push(newAttachment);
  writeJsonFile(FILE_NAME, attachments);
  res.json({
    code: 200,
    data: newAttachment,
    msg: '上传成功',
    timestamp: Date.now(),
  });
});

router.delete('/:id', (req, res) => {
  const attachments = readJsonFile<Attachment>(FILE_NAME);
  const index = attachments.findIndex((a) => a.id === req.params.id);
  if (index !== -1) {
    const attachment = attachments[index];
    try {
      if (fs.existsSync(attachment.path)) {
        fs.unlinkSync(attachment.path);
      }
    } catch {
    }
    attachments.splice(index, 1);
    writeJsonFile(FILE_NAME, attachments);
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
      msg: '附件不存在',
      timestamp: Date.now(),
    });
  }
});

export default router;
