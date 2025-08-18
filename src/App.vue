<script setup>
import { provide, ref, computed, reactive } from 'vue';

const token = ref(localStorage.getItem('token') || null);
const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));

const isLoggedIn = computed(() => !!token.value);

const login = (newToken, newUser) => {
  token.value = newToken;
  user.value = newUser;
  localStorage.setItem('token', newToken);
  localStorage.setItem('user', JSON.stringify(newUser));
};

const logout = () => {
  token.value = null;
  user.value = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

const auth = reactive({
  token,
  user,
  isLoggedIn,
  login,
  logout
});
provide('auth', auth);
</script>

<template>
  <Header />
  <div class="container mt-4">
    <router-view />
  </div>
  <Footer />
</template>
