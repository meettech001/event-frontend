<template>
    <div :style="{ backgroundColor: bgColor }">
        <h2>Component Three</h2>
        <p>Choose a new background-color:</p>
        <input type="color" v-model="bgColor">
        <strong>{{ bgColor }}</strong>
    </div>
</template>

<script setup>
import {ref} from 'vue';
const bgColor = ref('');
</script>

<style></style>                  