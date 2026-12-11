<script setup>
import { ref } from 'vue';

const props = defineProps({ task: { type: Object, required: true } });
const emit = defineEmits(['toggle', 'remove', 'rename']);

const labels = { low: 'Basse', medium: 'Moyenne', high: 'Haute' };
const editing = ref(false);
const draft = ref('');

function startEdit() {
    draft.value = props.task.title;
    editing.value = true;
}

function saveEdit() {
    if (draft.value.trim() && draft.value.trim() !== props.task.title) {
        emit('rename', draft.value.trim());
    }
    editing.value = false;
}
</script>

<template>
    <li class="task" :class="{ done: task.completed }">
        <input type="checkbox" :checked="task.completed" @change="emit('toggle')" :aria-label="`Terminer ${task.title}`">
        <input v-if="editing" v-model="draft" class="edit" @keyup.enter="saveEdit" @keyup.esc="editing = false" @blur="saveEdit">
        <span v-else class="title" @dblclick="startEdit">{{ task.title }}</span>
        <span class="badge" :class="task.priority">{{ labels[task.priority] }}</span>
        <button class="btn icon" @click="startEdit" aria-label="Modifier">Modifier</button>
        <button class="btn icon danger" @click="emit('remove')" aria-label="Supprimer">Supprimer</button>
    </li>
</template>
