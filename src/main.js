import { createApp } from 'vue'
import App from './App.vue'
import Home from './components/Content.vue'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import Todo from './components/Todo.vue'
import DynamicComponent from './components/DynamicComponent.vue'
import BaseModal from './components/BaseModal.vue';
import Events from './components/Events.vue';
import Products from './components/Products.vue';
import Login from './components/Login.vue';
import Dashboard from './components/Dashboard.vue';
import { createRouter, createWebHistory } from 'vue-router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import EventDetail from './components/EventDetail.vue'

const router = createRouter({
    history:createWebHistory(),
    routes:[
        {path:'/', component:Home},
        {path:'/events', component: Events},
        {path:'/products', component: Products},
        {path: '/todos', component: Todo},
        {path: '/login', component: Login},
        {path: '/dashboard', component: Dashboard, requireAuth: true},
        {path: '/event/detail', component: EventDetail, requireAuth: true},
         {path: '/logout', component: Dashboard, requireAuth: true},
    ]
});
const app = createApp(App)
app.use(router)
// app.component('DynamicComponent', DynamicComponent)
// app.component('BaseModal', BaseModal)
app.component('Header', Header)
app.component('Footer', Footer)
app.mount('#app')
