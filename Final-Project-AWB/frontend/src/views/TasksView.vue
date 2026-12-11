<script setup>
import { onMounted } from 'vue';
import { useTaskStore } from '../stores/tasks.js';
import TaskForm from '../components/TaskForm.vue';
import TaskItem from '../components/TaskItem.vue';

const store = useTaskStore();
onMounted(store.fetchTasks);

const filters = [
    { value: 'all', label: 'Toutes' },
    { value: 'todo', label: 'À faire' },
    { value: 'done', label: 'Terminées' },
];
</script>

<template>
    <h1>Mes tâches</h1>
    <TaskForm @submit="store.addTask" />
    <div class="filters">
        <button
            v-for="f in filters"
            :key="f.value"
            class="btn"
            :class="{ primary: store.filter === f.value }"
            @click="store.filter = f.value"
        >{{ f.label }}</button>
    </div>
    <p v-if="store.error" class="error">{{ store.error }}</p>
    <p v-if="store.loading">Chargement...</p>
    <ul v-else-if="store.filtered.length" class="task-list">
        <TaskItem
            v-for="task in store.filtered"
            :key="task.id"
            :task="task"
            @toggle="store.updateTask(task.id, { completed: !task.completed })"
            @rename="title => store.updateTask(task.id, { title })"
            @remove="store.removeTask(task.id)"
        />
    </ul>
    <p v-else class="empty">Aucune tâche à afficher.</p>
</template>
