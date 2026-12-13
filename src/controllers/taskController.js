const { readTasks, writeTasks } = require('../utils/taskStore');

const FIELDS = ['title', 'description', 'status', 'priority', 'assignee', 'project'];
const STATUSES = ['pending', 'in-progress', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];

// İstek gövdesinden sadece izin verilen alanları alır
function pickFields(body) {
  const data = {};
  FIELDS.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
}

// Temel kontrol: hata varsa mesaj, yoksa null döner
function checkData(data) {
  if (data.title !== undefined && (typeof data.title !== 'string' || !data.title.trim())) {
    return 'title boş olamaz';
  }
  if (data.status !== undefined && !STATUSES.includes(data.status)) {
    return `status şunlardan biri olmalı: ${STATUSES.join(', ')}`;
  }
  if (data.priority !== undefined && !PRIORITIES.includes(data.priority)) {
    return `priority şunlardan biri olmalı: ${PRIORITIES.join(', ')}`;
  }
  return null;
}

const findIndex = (tasks, id) => tasks.findIndex((t) => t.id === Number(id));
const notFound = (res) => res.status(404).json({ error: 'Görev bulunamadı' });

exports.getAllTasks = (req, res) => {
  res.json(readTasks());
};

exports.getTaskById = (req, res) => {
  const tasks = readTasks();
  const index = findIndex(tasks, req.params.id);
  if (index === -1) return notFound(res);
  res.json(tasks[index]);
};

exports.createTask = (req, res) => {
  const data = pickFields(req.body);
  if (data.title === undefined) {
    return res.status(400).json({ error: 'title zorunludur' });
  }
  const error = checkData(data);
  if (error) return res.status(400).json({ error });

  const tasks = readTasks();
  const task = {
    id: tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1,
    description: '',
    status: 'pending',
    priority: 'medium',
    assignee: null,
    project: null,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  tasks.push(task);
  writeTasks(tasks);
  res.status(201).json(task);
};

exports.updateTask = (req, res) => {
  const data = pickFields(req.body);
  if (Object.keys(data).length === 0) {
    return res.status(400).json({ error: 'Güncellenecek alan gönderilmedi' });
  }
  const error = checkData(data);
  if (error) return res.status(400).json({ error });

  const tasks = readTasks();
  const index = findIndex(tasks, req.params.id);
  if (index === -1) return notFound(res);

  tasks[index] = { ...tasks[index], ...data, updatedAt: new Date().toISOString() };
  writeTasks(tasks);
  res.json(tasks[index]);
};

exports.deleteTask = (req, res) => {
  const tasks = readTasks();
  const index = findIndex(tasks, req.params.id);
  if (index === -1) return notFound(res);

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);
  res.json({ message: 'Görev silindi', task: deleted });
};
