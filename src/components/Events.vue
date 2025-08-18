<template>
    <div class="row mb-3">
        <div class="col-sm-2">
            <button class="btn  btn-primary" @click="fetchData">Fetch Events</button>
        </div>
        <div class="col-sm-12">
            <table v-if="events.length" class="table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>UserId</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Start time</th>
                        <th>End time</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="event in events" :key="event.id">
                        <td>{{ event.id }}</td>
                        <td>{{ event.user_id }}</td>
                        <td>{{ event.title }}</td>
                        <td>{{ event.description }}</td>
                        <td>{{ event.start_time }}</td>
                        <td>{{ event.end_time }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

</template>
<!-- <script>
import axios from 'axios'

export default {
    name: 'Events',
    data() {
        return {
            events: []
        }
    },
    methods: {
        async fetchData() {
            const token="6|yIaK089C4xVu7IUMh7p5HTAaZcld6pFpuU9mlvTh804c1254"
            axios.post('http://13.event-booking.mit/api/events', {}, {
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })
                .then(response => {
                    console.log(response.data);
                    this.events = response.data.data;
                })
                .catch(error => {
                    console.error('Error:', error.response?.data || error.message);
                });

        }
    }

}
</script> -->

<script setup>
import { ref } from 'vue';
import axios from 'axios'

const events = ref([]);

const fetchData = async () => {
    const token = "6|yIaK089C4xVu7IUMh7p5HTAaZcld6pFpuU9mlvTh804c1254"
    axios.post('http://13.event-booking.mit/api/events', {}, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
        .then(response => {
            console.log(response.data);
            events.value = response.data.data;
        })
        .catch(error => {
            console.error('Error:', error.response?.data || error.message);
        });

};
</script>