<template>
    <div class="form-control">
        <h2>Component Two</h2>
        <input type="text" v-model="msg" placeholder="Write something...">
        <p>Your message:</p>
        <p><strong>{{ msg }}</strong></p>
    </div>
</template>

<script setup>
import {ref} from 'vue';
const msg = ref('');
</script>

<style scoped>
    strong {
      background-color: yellow;
      padding: 5px;
    }
</style>                  