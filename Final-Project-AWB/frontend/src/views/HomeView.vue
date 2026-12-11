<script setup>
import { onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { useTaskStore } from '../stores/tasks.js';

const store = useTaskStore();
onMounted(store.fetchTasks);
</script>

<template>
    <section class="hero">
        <h1>Organisez votre travail d'équipe</h1>
        <p>TaskFlow vous aide à suivre vos tâches et leur priorité.</p>
        <RouterLink to="/tasks" class="btn primary">Voir mes tâches</RouterLink>
    </section>
    <section class="stats">
        <div class="card"><strong>{{ store.stats.total }}</strong><span>Tâches</span></div>
        <div class="card"><strong>{{ store.stats.remaining }}</strong><span>À faire</span></div>
        <div class="card"><strong>{{ store.stats.done }}</strong><span>Terminées</span></div>
    </section>
    <p v-if="store.error" class="error">{{ store.error }}</p>
</template>
