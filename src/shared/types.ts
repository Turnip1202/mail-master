export interface EmailConfig {
  id: string;
  name: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  username: string;
  password: string;
  fromEmail: string;
  fromName: string;
  description: string;
  createdAt: number;
  updatedAt: number;
}

export interface MailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  type: 'html' | 'text';
  variables: string[];
  description: string;
  createdAt: number;
  updatedAt: number;
}

export interface Recipient {
  id: string;
  name: string;
  email: string;
  group: string;
  createdAt: number;
}

export interface RecipientGroup {
  id: string;
  name: string;
  description: string;
  createdAt: number;
}

export interface Attachment {
  id: string;
  filename: string;
  originalName: string;
  path: string;
  size: number;
  mimeType: string;
  createdAt: number;
}

export interface SendLog {
  id: string;
  subject: string;
  to: string[];
  cc: string[];
  bcc: string[];
  status: 'success' | 'failed';
  errorMessage: string;
  sentAt: number;
  configId: string;
  templateId?: string;
}

export interface SendMailRequest {
  configId: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  content: string;
  contentType: 'html' | 'text';
  templateId?: string;
  attachments?: string[];
  variables?: Record<string, string>;
}

export interface ApiResponse<T = any> {
  code: number;
  data: T;
  msg: string;
  timestamp: number;
}

export interface TestConfigRequest {
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  username: string;
  password: string;
  fromEmail: string;
  toEmail: string;
}
