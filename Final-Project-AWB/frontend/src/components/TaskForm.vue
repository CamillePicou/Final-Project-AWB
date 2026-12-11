<script setup>
import { ref } from 'vue';

const emit = defineEmits(['submit']);
const title = ref('');
const priority = ref('medium');

function submit() {
    if (!title.value.trim()) return;
    emit('submit', { title: title.value, priority: priority.value });
    title.value = '';
    priority.value = 'medium';
}
</script>

<template>
    <form class="task-form" @submit.prevent="submit">
        <input v-model="title" type="text" placeholder="Nouvelle tâche" aria-label="Titre de la tâche">
        <select v-model="priority" aria-label="Priorité">
            <option value="low">Basse</option>
            <option value="medium">Moyenne</option>
            <option value="high">Haute</option>
        </select>
        <button type="submit" class="btn primary">Ajouter</button>
    </form>
</template>
