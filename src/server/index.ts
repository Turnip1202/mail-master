import express from 'express';
import cors from 'cors';
import * as path from 'path';
import { fileURLToPath } from 'url';
import configRouter from './routes/config.ts';
import templateRouter from './routes/templates.ts';
import recipientRouter from './routes/recipients.ts';
import attachmentRouter from './routes/attachments.ts';
import mailRouter from './routes/mail.ts';
import { initDataFiles } from './init.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

initDataFiles();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname, '../client')));

app.use('/api/config', configRouter);
app.use('/api/templates', templateRouter);
app.use('/api/recipients', recipientRouter);
app.use('/api/attachments', attachmentRouter);
app.use('/api/mail', mailRouter);

app.get('*', (req: express.Request, res: express.Response) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
