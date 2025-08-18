<template>
    <form @submit.prevent="login" class="needs-validation" novalidate>
        <div class="form-row">
            <div class="col-md-4 mb-3">
                <label for="validationCustom01">Email</label>
                <input name="email" type="email" class="form-control" aria-describedby="emailHelp" v-model="email" required>
                
            </div>
            <div class="col-md-4 mb-3">
                <label for="validationCustom01">Password</label>
                <input name="password" type="email" class="form-control" aria-describedby="emailHelp" v-model="password" :class="{ 'is-invalid': err }" required>
                <div  v-if="err" class="invalid-feedback">
                    {{ err }}
                </div>
            </div>
           
            <button type="submit" class="btn btn-primary">Submit</button>
        </div>
    </form>

</template>
<script setup>
import { inject, ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const err = ref('');
const router = useRouter();
const auth = inject('auth', null);

const login = () => {
    // Handle login logic here
    console.log('Email:', email.value);
    console.log('Password:', password.value);

    const token = "6|yIaK089C4xVu7IUMh7p5HTAaZcld6pFpuU9mlvTh804c1254"

    axios.post('http://13.event-booking.mit/api/login', { email: email.value, password: password.value }, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    }).then(response => {
        auth.login(response.data.token, response.data.user);
        router.push('/dashboard');

    }).catch(error => {
        err.value =  error.response?.data.message || error.message;
        
    })
};
</script>