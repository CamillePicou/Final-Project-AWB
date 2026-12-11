import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { api } from '../api.js';

export const useTaskStore = defineStore('tasks', () => {
    const tasks = ref([]);
    const loading = ref(false);
    const error = ref('');
    const filter = ref('all');

    const filtered = computed(() => {
        if (filter.value === 'done') return tasks.value.filter(t => t.completed);
        if (filter.value === 'todo') return tasks.value.filter(t => !t.completed);
        return tasks.value;
    });

    const stats = computed(() => {
        const done = tasks.value.filter(t => t.completed).length;
        return { total: tasks.value.length, done, remaining: tasks.value.length - done };
    });

    async function run(action) {
        error.value = '';
        try {
            return await action();
        } catch (e) {
            error.value = e.message;
        }
    }

    async function fetchTasks() {
        loading.value = true;
        await run(async () => { tasks.value = await api.list(); });
        loading.value = false;
    }

    async function addTask(data) {
        await run(async () => { tasks.value.push(await api.create(data)); });
    }

    async function updateTask(id, data) {
        await run(async () => {
            const updated = await api.update(id, data);
            const i = tasks.value.findIndex(t => t.id === id);
            if (i !== -1) tasks.value[i] = updated;
        });
    }

    async function removeTask(id) {
        await run(async () => {
            await api.remove(id);
            tasks.value = tasks.value.filter(t => t.id !== id);
        });
    }

    return { tasks, loading, error, filter, filtered, stats, fetchTasks, addTask, updateTask, removeTask };
});
