<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
    <header class="navbar">
        <RouterLink to="/" class="brand">TaskFlow</RouterLink>
        <nav>
            <RouterLink to="/">Accueil</RouterLink>
            <RouterLink to="/tasks">Tâches</RouterLink>
            <RouterLink to="/about">À propos</RouterLink>
        </nav>
    </header>
    <main class="container">
        <RouterView />
    </main>
    <footer class="footer">TaskFlow, projet final Vue.js et Node.js</footer>
</template>
