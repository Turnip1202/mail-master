const API_BASE = '/api';

async function apiGet(url) {
  const response = await fetch(`${API_BASE}${url}`);
  return response.json();
}

async function apiPost(url, data) {
  const response = await fetch(`${API_BASE}${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

async function apiPut(url, data) {
  const response = await fetch(`${API_BASE}${url}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

async function apiDelete(url) {
  const response = await fetch(`${API_BASE}${url}`, { method: 'DELETE' });
  return response.json();
}

let currentPage = 'home';

function showPage(page) {
  const pages = ['home', 'config', 'send', 'templates', 'recipients', 'logs', 'attachments'];
  pages.forEach((p) => {
    const el = document.getElementById(p);
    if (el) el.style.display = 'none';
  });
  document.querySelectorAll('.sidebar a').forEach((el) => el.classList.remove('active'));
  const pageEl = document.getElementById(page);
  if (pageEl) pageEl.style.display = 'block';
  document.querySelector(`a[href="#${page}"]`)?.classList.add('active');
  currentPage = page;

  switch (page) {
    case 'home':
      loadHome();
      break;
    case 'config':
      loadConfigs();
      break;
    case 'send':
      loadSendPage();
      break;
    case 'templates':
      loadTemplates();
      break;
    case 'recipients':
      loadRecipients();
      break;
    case 'logs':
      loadLogs();
      break;
    case 'attachments':
      loadAttachments();
      break;
  }
}

async function loadHome() {
  const [configRes, templateRes, recipientRes, logRes] = await Promise.all([
    apiGet('/config'),
    apiGet('/templates'),
    apiGet('/recipients'),
    apiGet('/mail/logs?limit=5'),
  ]);

  document.getElementById('stat-config').textContent = configRes.data.length.toString();
  document.getElementById('stat-templates').textContent = templateRes.data.length.toString();
  document.getElementById('stat-recipients').textContent = recipientRes.data.length.toString();
  document.getElementById('stat-success').textContent =
    logRes.data.list.filter((l) => l.status === 'success').length.toString();

  loadQuickSendConfig();
  loadRecentLogs(logRes.data.list);
}

function loadQuickSendConfig() {
  apiGet('/config').then((res) => {
    const select = document.getElementById('quick-config');
    select.innerHTML = '';
    res.data.forEach((config) => {
      const option = document.createElement('option');
      option.value = config.id;
      option.textContent = config.name;
      select.appendChild(option);
    });
  });
}

function loadRecentLogs(logs) {
  const container = document.getElementById('recent-logs');
  if (logs.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="bi bi-history"></i><p>暂无发送记录</p></div>';
    return;
  }
  container.innerHTML = logs
    .map((log) => `
      <div class="recent-log-item">
        <div class="recent-log-info">
          <p class="recent-log-subject">${log.subject}</p>
          <p class="recent-log-email">${log.to.join(', ')}</p>
        </div>
        <span class="badge ${log.status === 'success' ? 'badge-success' : 'badge-danger'}">
          ${log.status === 'success' ? '成功' : '失败'}
        </span>
      </div>
    `)
    .join('');
}

async function loadConfigs() {
  const res = await apiGet('/config');
  const tbody = document.getElementById('config-list');
  if (res.data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><i class="bi bi-settings"></i><p>暂无邮箱配置</p></td></tr>';
    return;
  }
  tbody.innerHTML = res.data
    .map(
      (config) => `
      <tr>
        <td>${config.name}</td>
        <td>${config.smtpHost}</td>
        <td>${config.smtpPort}${config.smtpSecure ? ' (SSL)' : ''}</td>
        <td>${config.fromEmail}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="editConfig('${config.id}')">编辑</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteConfig('${config.id}')">删除</button>
        </td>
      </tr>
    `
    )
    .join('');
}

function showConfigModal(config) {
  const modal = new bootstrap.Modal(document.getElementById('config-modal'));
  const title = document.getElementById('config-modal-title');
  const form = document.getElementById('config-form');

  if (config) {
    title.textContent = '编辑邮箱配置';
    document.getElementById('config-id').value = config.id;
    document.getElementById('config-name').value = config.name;
    document.getElementById('config-host').value = config.smtpHost;
    document.getElementById('config-port').value = config.smtpPort.toString();
    document.getElementById('config-secure').value = config.smtpSecure.toString();
    document.getElementById('config-username').value = config.username;
    document.getElementById('config-password').value = config.password;
    document.getElementById('config-from-email').value = config.fromEmail;
    document.getElementById('config-from-name').value = config.fromName;
    document.getElementById('config-description').value = config.description;
  } else {
    title.textContent = '新增邮箱配置';
    form.reset();
  }
  modal.show();
}

async function saveConfig() {
  const id = document.getElementById('config-id').value;
  const data = {
    name: document.getElementById('config-name').value,
    smtpHost: document.getElementById('config-host').value,
    smtpPort: parseInt(document.getElementById('config-port').value),
    smtpSecure: document.getElementById('config-secure').value === 'true',
    username: document.getElementById('config-username').value,
    password: document.getElementById('config-password').value,
    fromEmail: document.getElementById('config-from-email').value,
    fromName: document.getElementById('config-from-name').value,
    description: document.getElementById('config-description').value,
  };

  const res = id ? await apiPut(`/config/${id}`, data) : await apiPost('/config', data);
  alert(res.msg);
  if (res.code === 200) {
    bootstrap.Modal.getInstance(document.getElementById('config-modal')).hide();
    loadConfigs();
    loadHome();
    loadSendPage();
  }
}

async function deleteConfig(id) {
  if (!confirm('确定要删除这个配置吗？')) return;
  const res = await apiDelete(`/config/${id}`);
  alert(res.msg);
  if (res.code === 200) {
    loadConfigs();
    loadHome();
    loadSendPage();
  }
}

async function testConfig() {
  const toEmail = prompt('请输入测试邮箱地址：');
  if (!toEmail) return;

  const data = {
    smtpHost: document.getElementById('config-host').value,
    smtpPort: parseInt(document.getElementById('config-port').value),
    smtpSecure: document.getElementById('config-secure').value === 'true',
    username: document.getElementById('config-username').value,
    password: document.getElementById('config-password').value,
    fromEmail: document.getElementById('config-from-email').value,
    toEmail,
  };

  const res = await apiPost('/config/test', data);
  alert(res.msg);
}

function editConfig(id) {
  apiGet(`/config/${id}`).then((res) => {
    if (res.code === 200) {
      showConfigModal(res.data);
    }
  });
}

async function loadSendPage() {
  const [configRes, templateRes] = await Promise.all([
    apiGet('/config'),
    apiGet('/templates'),
  ]);

  const configSelect = document.getElementById('send-config');
  configSelect.innerHTML = '';
  configRes.data.forEach((config) => {
    const option = document.createElement('option');
    option.value = config.id;
    option.textContent = config.name;
    configSelect.appendChild(option);
  });

  const templateSelect = document.getElementById('send-template');
  templateSelect.innerHTML = '<option value="">不使用模板</option>';
  templateRes.data.forEach((template) => {
    const option = document.createElement('option');
    option.value = template.id;
    option.textContent = template.name;
    templateSelect.appendChild(option);
  });

  document.getElementById('selected-attachments').innerHTML = '';
}

document.getElementById('send-template')?.addEventListener('change', async (e) => {
  const templateId = e.target.value;
  if (!templateId) {
    document.getElementById('variables-section').style.display = 'none';
    return;
  }

  const res = await apiGet(`/templates/${templateId}`);
  if (res.code === 200) {
    document.getElementById('send-subject').value = res.data.subject;
    if (res.data.type === 'html') {
      document.getElementById('send-content-html').value = res.data.content;
      document.getElementById('send-content-text').value = '';
    } else {
      document.getElementById('send-content-text').value = res.data.content;
      document.getElementById('send-content-html').value = '';
    }

    const variablesSection = document.getElementById('variables-section');
    const variablesFields = document.getElementById('variables-fields');
    if (res.data.variables && res.data.variables.length > 0) {
      variablesFields.innerHTML = res.data.variables
        .map((v) => `
          <div class="mb-2">
            <label class="form-label">${v}</label>
            <input type="text" class="form-control variable-input" data-variable="${v}" placeholder="请输入${v}的值">
          </div>
        `)
        .join('');
      variablesSection.style.display = 'block';
    } else {
      variablesSection.style.display = 'none';
    }
  }
});

document.getElementById('send-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const configId = document.getElementById('send-config').value;
  const to = document.getElementById('send-to').value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const cc = document.getElementById('send-cc').value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const bcc = document.getElementById('send-bcc').value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const subject = document.getElementById('send-subject').value;
  const templateId = document.getElementById('send-template').value;

  const contentType = document.querySelector('.nav-link.active')?.textContent === 'HTML' ? 'html' : 'text';
  const content = contentType === 'html'
    ? document.getElementById('send-content-html').value
    : document.getElementById('send-content-text').value;

  const variables = {};
  document.querySelectorAll('.variable-input').forEach((el) => {
    variables[el.dataset.variable] = el.value;
  });

  const attachments = [];
  document.querySelectorAll('#selected-attachments .badge').forEach((el) => {
    if (el.dataset.id) {
      attachments.push(el.dataset.id);
    }
  });

  const res = await apiPost('/mail/send', {
    configId,
    to,
    cc,
    bcc,
    subject,
    content,
    contentType,
    templateId: templateId || undefined,
    variables: Object.keys(variables).length > 0 ? variables : undefined,
    attachments: attachments.length > 0 ? attachments : undefined,
  });

  alert(res.msg);
  if (res.code === 200) {
    e.target.reset();
    document.getElementById('variables-section').style.display = 'none';
    document.getElementById('selected-attachments').innerHTML = '';
    loadLogs();
    loadHome();
  }
});

function selectRecipients() {
  const modal = new bootstrap.Modal(document.getElementById('recipient-select-modal'));
  loadSelectRecipients();
  loadSelectGroups();
  modal.show();
}

async function loadSelectGroups() {
  const res = await apiGet('/recipients/groups');
  const select = document.getElementById('select-group');
  select.innerHTML = '<option value="">全部分组</option>';
  res.data.forEach((group) => {
    const option = document.createElement('option');
    option.value = group.id;
    option.textContent = group.name;
    select.appendChild(option);
  });
}

async function loadSelectRecipients() {
  const groupId = document.getElementById('select-group').value;
  const url = groupId ? `/recipients?group=${groupId}` : '/recipients';
  const res = await apiGet(url);

  const tbody = document.getElementById('select-recipient-list');
  tbody.innerHTML = res.data
    .map(
      (recipient) => `
      <tr>
        <td><input type="checkbox" class="recipient-checkbox" data-email="${recipient.email}"></td>
        <td>${recipient.name}</td>
        <td>${recipient.email}</td>
        <td>${recipient.group || '-'}</td>
      </tr>
    `
    )
    .join('');
}

function confirmRecipientSelection() {
  const checkboxes = document.querySelectorAll('.recipient-checkbox:checked');
  const emails = Array.from(checkboxes).map((el) => el.dataset.email);
  const currentTo = document.getElementById('send-to').value;
  const allEmails = [...new Set([...(currentTo.split(',').map((s) => s.trim()).filter(Boolean)), ...emails])];
  document.getElementById('send-to').value = allEmails.join(', ');
  bootstrap.Modal.getInstance(document.getElementById('recipient-select-modal')).hide();
}

document.getElementById('select-all')?.addEventListener('change', (e) => {
  const checked = e.target.checked;
  document.querySelectorAll('.recipient-checkbox').forEach((el) => {
    el.checked = checked;
  });
});

function selectAttachments() {
  const modal = new bootstrap.Modal(document.getElementById('attachment-select-modal'));
  loadSelectAttachments();
  modal.show();
}

async function loadSelectAttachments() {
  const res = await apiGet('/attachments');
  const tbody = document.getElementById('select-attachment-list');
  tbody.innerHTML = res.data
    .map(
      (attachment) => `
      <tr>
        <td><input type="checkbox" class="attachment-checkbox" data-id="${attachment.id}" data-name="${attachment.originalName}"></td>
        <td>${attachment.originalName}</td>
        <td>${formatSize(attachment.size)}</td>
      </tr>
    `
    )
    .join('');
}

function confirmAttachmentSelection() {
  const checkboxes = document.querySelectorAll('.attachment-checkbox:checked');
  const container = document.getElementById('selected-attachments');
  checkboxes.forEach((el) => {
    const badge = document.createElement('span');
    badge.className = 'badge bg-primary me-2 mb-2';
    badge.textContent = el.dataset.name;
    badge.dataset.id = el.dataset.id;
    container.appendChild(badge);
  });
  bootstrap.Modal.getInstance(document.getElementById('attachment-select-modal')).hide();
}

document.getElementById('select-all-attachments')?.addEventListener('change', (e) => {
  const checked = e.target.checked;
  document.querySelectorAll('.attachment-checkbox').forEach((el) => {
    el.checked = checked;
  });
});

async function loadTemplates() {
  const res = await apiGet('/templates');
  const tbody = document.getElementById('template-list');
  if (res.data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><i class="bi bi-file-text"></i><p>暂无模板</p></td></tr>';
    return;
  }
  tbody.innerHTML = res.data
    .map(
      (template) => `
      <tr>
        <td>${template.name}</td>
        <td>${template.subject}</td>
        <td>${template.type === 'html' ? 'HTML' : '纯文本'}</td>
        <td>${template.variables && template.variables.length > 0 ? template.variables.join(', ') : '-'}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="editTemplate('${template.id}')">编辑</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteTemplate('${template.id}')">删除</button>
        </td>
      </tr>
    `
    )
    .join('');
}

function showTemplateModal(template) {
  const modal = new bootstrap.Modal(document.getElementById('template-modal'));
  const title = document.getElementById('template-modal-title');
  const form = document.getElementById('template-form');

  if (template) {
    title.textContent = '编辑邮件模板';
    document.getElementById('template-id').value = template.id;
    document.getElementById('template-name').value = template.name;
    document.getElementById('template-subject').value = template.subject;
    document.getElementById('template-type').value = template.type;
    document.getElementById('template-content').value = template.content;
    document.getElementById('template-description').value = template.description;
  } else {
    title.textContent = '新增邮件模板';
    form.reset();
  }
  modal.show();
}

async function saveTemplate() {
  const id = document.getElementById('template-id').value;
  const data = {
    name: document.getElementById('template-name').value,
    subject: document.getElementById('template-subject').value,
    type: document.getElementById('template-type').value,
    content: document.getElementById('template-content').value,
    description: document.getElementById('template-description').value,
  };

  const res = id ? await apiPut(`/templates/${id}`, data) : await apiPost('/templates', data);
  alert(res.msg);
  if (res.code === 200) {
    bootstrap.Modal.getInstance(document.getElementById('template-modal')).hide();
    loadTemplates();
    loadSendPage();
  }
}

async function deleteTemplate(id) {
  if (!confirm('确定要删除这个模板吗？')) return;
  const res = await apiDelete(`/templates/${id}`);
  alert(res.msg);
  if (res.code === 200) {
    loadTemplates();
    loadSendPage();
  }
}

function editTemplate(id) {
  apiGet(`/templates/${id}`).then((res) => {
    if (res.code === 200) {
      showTemplateModal(res.data);
    }
  });
}

async function loadRecipients() {
  const groupId = document.getElementById('recipient-group-filter').value;
  const url = groupId ? `/recipients?group=${groupId}` : '/recipients';
  const [recipientRes, groupRes] = await Promise.all([
    apiGet(url),
    apiGet('/recipients/groups'),
  ]);

  const filter = document.getElementById('recipient-group-filter');
  filter.innerHTML = '<option value="">全部分组</option>';
  groupRes.data.forEach((group) => {
    const option = document.createElement('option');
    option.value = group.id;
    option.textContent = group.name;
    filter.appendChild(option);
  });

  const tbody = document.getElementById('recipient-list');
  if (recipientRes.data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty-state"><i class="bi bi-people"></i><p>暂无收件人</p></td></tr>';
    return;
  }
  tbody.innerHTML = recipientRes.data
    .map(
      (recipient) => `
      <tr>
        <td>${recipient.name}</td>
        <td>${recipient.email}</td>
        <td>${recipient.group || '-'}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="editRecipient('${recipient.id}')">编辑</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteRecipient('${recipient.id}')">删除</button>
        </td>
      </tr>
    `
    )
    .join('');
}

function showRecipientModal(recipient) {
  const modal = new bootstrap.Modal(document.getElementById('recipient-modal'));
  const title = document.getElementById('recipient-modal-title');
  const form = document.getElementById('recipient-form');

  apiGet('/recipients/groups').then((res) => {
    const select = document.getElementById('recipient-group');
    select.innerHTML = '<option value="">无分组</option>';
    res.data.forEach((group) => {
      const option = document.createElement('option');
      option.value = group.id;
      option.textContent = group.name;
      select.appendChild(option);
    });

    if (recipient) {
      title.textContent = '编辑收件人';
      document.getElementById('recipient-id').value = recipient.id;
      document.getElementById('recipient-name').value = recipient.name;
      document.getElementById('recipient-email').value = recipient.email;
      document.getElementById('recipient-group').value = recipient.groupId || '';
    } else {
      title.textContent = '新增收件人';
      form.reset();
    }
    modal.show();
  });
}

async function saveRecipient() {
  const id = document.getElementById('recipient-id').value;
  const data = {
    name: document.getElementById('recipient-name').value,
    email: document.getElementById('recipient-email').value,
    groupId: document.getElementById('recipient-group').value,
  };

  const res = id ? await apiPut(`/recipients/${id}`, data) : await apiPost('/recipients', data);
  alert(res.msg);
  if (res.code === 200) {
    bootstrap.Modal.getInstance(document.getElementById('recipient-modal')).hide();
    loadRecipients();
  }
}

async function deleteRecipient(id) {
  if (!confirm('确定要删除这个收件人吗？')) return;
  const res = await apiDelete(`/recipients/${id}`);
  alert(res.msg);
  if (res.code === 200) {
    loadRecipients();
  }
}

function editRecipient(id) {
  apiGet(`/recipients/${id}`).then((res) => {
    if (res.code === 200) {
      showRecipientModal(res.data);
    }
  });
}

function showGroupModal() {
  const modal = new bootstrap.Modal(document.getElementById('group-modal'));
  const form = document.getElementById('group-form');
  form.reset();
  modal.show();
}

async function saveGroup() {
  const data = {
    name: document.getElementById('group-name').value,
    description: document.getElementById('group-description').value,
  };

  const res = await apiPost('/recipients/groups', data);
  alert(res.msg);
  if (res.code === 200) {
    bootstrap.Modal.getInstance(document.getElementById('group-modal')).hide();
    loadRecipients();
  }
}

function importRecipients() {
  const content = prompt('请输入CSV格式数据（姓名,邮箱,分组），每行一条：');
  if (!content) return;

  const lines = content.split('\n').filter(Boolean);
  const data = lines.map((line) => {
    const parts = line.split(',');
    return {
      name: parts[0]?.trim() || '',
      email: parts[1]?.trim() || '',
      group: parts[2]?.trim() || '',
    };
  }).filter((item) => item.name && item.email);

  apiPost('/recipients/import', { data }).then((res) => {
    alert(res.msg);
    if (res.code === 200) {
      loadRecipients();
    }
  });
}

async function loadLogs(page = 1) {
  const status = document.getElementById('log-status-filter').value;
  const url = `/mail/logs?page=${page}&limit=10${status ? `&status=${status}` : ''}`;
  const res = await apiGet(url);

  const tbody = document.getElementById('log-list');
  if (res.data.list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><i class="bi bi-clock-history"></i><p>暂无发送日志</p></td></tr>';
    renderPagination(0, 1, 10);
    return;
  }
  tbody.innerHTML = res.data.list
    .map(
      (log) => `
      <tr>
        <td>${formatTime(log.sentAt)}</td>
        <td>${log.subject}</td>
        <td>${log.to.join(', ')}</td>
        <td>
          <span class="badge ${log.status === 'success' ? 'badge-success' : 'badge-danger'}">
            ${log.status === 'success' ? '成功' : '失败'}
          </span>
        </td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="showLogDetail('${log.id}')">详情</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteLog('${log.id}')">删除</button>
        </td>
      </tr>
    `
    )
    .join('');

  renderPagination(res.data.total, res.data.page, res.data.limit);
}

function renderPagination(total, page, limit) {
  const pages = Math.ceil(total / limit);
  const nav = document.getElementById('log-pagination');

  if (pages <= 1) {
    nav.innerHTML = '';
    return;
  }

  let html = '<ul class="pagination">';
  if (page > 1) {
    html += `<li class="page-item"><a class="page-link" href="#" onclick="loadLogs(${page - 1}); return false;">上一页</a></li>`;
  }

  for (let i = 1; i <= pages; i++) {
    html += `<li class="page-item ${i === page ? 'active' : ''}"><a class="page-link" href="#" onclick="loadLogs(${i}); return false;">${i}</a></li>`;
  }

  if (page < pages) {
    html += `<li class="page-item"><a class="page-link" href="#" onclick="loadLogs(${page + 1}); return false;">下一页</a></li>`;
  }
  html += '</ul>';
  nav.innerHTML = html;
}

function showLogDetail(id) {
  apiGet(`/mail/logs/${id}`).then((res) => {
    if (res.code === 200) {
      const log = res.data;
      const content = `
        <div class="mb-3">
          <label class="form-label">主题</label>
          <p class="form-control-plaintext">${log.subject}</p>
        </div>
        <div class="mb-3">
          <label class="form-label">收件人</label>
          <p class="form-control-plaintext">${log.to.join(', ')}</p>
        </div>
        <div class="mb-3">
          <label class="form-label">抄送</label>
          <p class="form-control-plaintext">${log.cc && log.cc.length > 0 ? log.cc.join(', ') : '-'}</p>
        </div>
        <div class="mb-3">
          <label class="form-label">密送</label>
          <p class="form-control-plaintext">${log.bcc && log.bcc.length > 0 ? log.bcc.join(', ') : '-'}</p>
        </div>
        <div class="mb-3">
          <label class="form-label">状态</label>
          <span class="badge ${log.status === 'success' ? 'badge-success' : 'badge-danger'}">
            ${log.status === 'success' ? '成功' : '失败'}
          </span>
        </div>
        ${log.errorMessage ? `
          <div class="mb-3">
            <label class="form-label">错误信息</label>
            <p class="form-control-plaintext text-danger">${log.errorMessage}</p>
          </div>
        ` : ''}
        <div class="mb-3">
          <label class="form-label">发送时间</label>
          <p class="form-control-plaintext">${formatTime(log.sentAt)}</p>
        </div>
      `;
      document.getElementById('log-detail-content').innerHTML = content;
      const modal = new bootstrap.Modal(document.getElementById('log-detail-modal'));
      modal.show();
    }
  });
}

async function deleteLog(id) {
  if (!confirm('确定要删除这条日志吗？')) return;
  const res = await apiDelete(`/mail/logs/${id}`);
  alert(res.msg);
  if (res.code === 200) {
    loadLogs();
  }
}

async function loadAttachments() {
  const res = await apiGet('/attachments');
  const tbody = document.getElementById('attachment-list');
  if (res.data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-state"><i class="bi bi-paperclip"></i><p>暂无附件</p></td></tr>';
    return;
  }
  tbody.innerHTML = res.data
    .map(
      (attachment) => `
      <tr>
        <td>${attachment.originalName}</td>
        <td>${formatSize(attachment.size)}</td>
        <td>${attachment.mimeType}</td>
        <td>${formatTime(attachment.createdAt)}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteAttachment('${attachment.id}')">删除</button>
        </td>
      </tr>
    `
    )
    .join('');
}

function uploadAttachment() {
  const input = document.createElement('input');
  input.type = 'file';
  input.multiple = true;
  input.onchange = async (e) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/attachments', {
        method: 'POST',
        body: formData,
      });
      const res = await response.json();
      alert(res.msg);
    }
    loadAttachments();
  };
  input.click();
}

async function deleteAttachment(id) {
  if (!confirm('确定要删除这个附件吗？')) return;
  const res = await apiDelete(`/attachments/${id}`);
  alert(res.msg);
  if (res.code === 200) {
    loadAttachments();
  }
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString('zh-CN');
}

document.getElementById('quick-send-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const configId = document.getElementById('quick-config').value;
  const to = [document.getElementById('quick-to').value];
  const subject = document.getElementById('quick-subject').value;
  const content = document.getElementById('quick-content').value;

  const res = await apiPost('/mail/send', {
    configId,
    to,
    subject,
    content,
    contentType: 'text',
  });

  alert(res.msg);
  if (res.code === 200) {
    e.target.reset();
    loadHome();
    loadLogs();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
});