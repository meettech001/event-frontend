<!-- components/Header.vue -->
<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">VueApp</a>
      <div>
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link active" to="/">Home</router-link>
          </li>
          <li class="nav-item" v-if="auth.isLoggedIn">
             <router-link class="nav-link" to="/products">Products</router-link>
          </li>
          <li class="nav-item" v-if="auth.isLoggedIn">
             <router-link class="nav-link" to="/events">Events</router-link>
          </li>
          <li class="nav-item" v-if="auth.isLoggedIn">
             <router-link class="nav-link" to="/todos">Todo list</router-link>
          </li>
          <li class="nav-item" v-if="auth.isLoggedIn">
             <router-link class="nav-link" to="/dashboard">Dashboard</router-link>
          </li>
          <li class="nav-item" v-if="auth.isLoggedIn">
             <a href="#" class="nav-link" @click="logout" >Logout</a>
          </li>
          <li class="nav-item" v-else>
             <router-link class="nav-link" to="/login">Login</router-link>
          </li>
          
        </ul>
      </div>
    </div>
  </nav>
</template>
<script setup>
import { useRouter } from 'vue-router';  
import { inject } from 'vue';
const router = useRouter();
const auth = inject('auth', null);


const logout = () => {
  auth.logout();
  router.push('/login');
};  
</script>
