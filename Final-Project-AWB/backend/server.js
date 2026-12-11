const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;
const file = path.join(__dirname, 'data.json');
const priorities = ['low', 'medium', 'high'];

app.use(cors());
app.use(express.json());

const load = () => JSON.parse(fs.readFileSync(file, 'utf8'));
const save = tasks => fs.writeFileSync(file, JSON.stringify(tasks, null, 2));

app.get('/api/tasks', (req, res) => {
    res.json(load());
});

app.get('/api/stats', (req, res) => {
    const tasks = load();
    const done = tasks.filter(t => t.completed).length;
    res.json({ total: tasks.length, done, remaining: tasks.length - done });
});

app.get('/api/tasks/:id', (req, res) => {
    const task = load().find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
});

app.post('/api/tasks', (req, res) => {
    const title = (req.body.title || '').trim();
    const priority = req.body.priority || 'medium';
    if (!title) return res.status(400).json({ error: 'Title is required' });
    if (!priorities.includes(priority)) return res.status(400).json({ error: 'Invalid priority' });
    const tasks = load();
    const id = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    const task = { id, title, priority, completed: false };
    tasks.push(task);
    save(tasks);
    res.status(201).json(task);
});

app.put('/api/tasks/:id', (req, res) => {
    const tasks = load();
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (req.body.title !== undefined) {
        if (!String(req.body.title).trim()) return res.status(400).json({ error: 'Title is required' });
        task.title = String(req.body.title).trim();
    }
    if (req.body.priority !== undefined) {
        if (!priorities.includes(req.body.priority)) return res.status(400).json({ error: 'Invalid priority' });
        task.priority = req.body.priority;
    }
    if (req.body.completed !== undefined) task.completed = Boolean(req.body.completed);
    save(tasks);
    res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tasks = load();
    if (!tasks.some(t => t.id === id)) return res.status(404).json({ error: 'Task not found' });
    save(tasks.filter(t => t.id !== id));
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`TaskFlow API running at http://localhost:${port}`);
});
