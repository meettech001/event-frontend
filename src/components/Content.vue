<!-- components/HomePage.vue -->
<template>
	<div id="carouselExample" class="carousel slide" data-bs-ride="carousel">
		<div class="carousel-inner">
			<div class="carousel-item active" v-for="(image, index) in corouselImages" :key="index">
				<img :src="image" class="d-block w-100" alt="...">
			</div>
		</div>

		<button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
			<span class="carousel-control-prev-icon"></span>
		</button>
		<button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
			<span class="carousel-control-next-icon"></span>
		</button>
	</div>
	<div class="album py-5 bg-light">
		<div class="container">
			<div class="row" v-if="events.length">
				<Feature #fetureData v-for="event in events" :key="event.id">
					<div class="col-md-4">
						<div class="card mb-4 box-shadow">
							<img class="card-img-top"
								data-src="holder.js/100px225?theme=thumb&amp;bg=55595c&amp;fg=eceeef&amp;text=Thumbnail"
								alt="Thumbnail [100%x225]"
								src="data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22348%22%20height%3D%22225%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20348%20225%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_198b3c3cbdd%20text%20%7B%20fill%3A%23eceeef%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A17pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_198b3c3cbdd%22%3E%3Crect%20width%3D%22348%22%20height%3D%22225%22%20fill%3D%22%2355595c%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%22116.7265625%22%20y%3D%22120.3%22%3EThumbnail%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E"
								data-holder-rendered="true" style="height: 225px; width: 100%; display: block;">
							<div class="card-body">
								<p class="card-text">{{ event.title }}</p>
								<div class="d-flex justify-content-between align-items-center">
									<div class="btn-group">
										<ButtonComponent class="btn btn-sm btn-outline-secondary" :id="event.id" name="Book"
											@click="showModal = true" />
									</div>
									<small class="text-muted">9 mins</small>
								</div>
							</div>
						</div>
					</div>
				</Feature>
			</div>

		</div>
	</div>
	<div class="container mt-5">
		<div class="text-center mb-4">
			<h1 class="display-4">{{ title }}</h1>
			<p class="lead">{{ pageDescription }}</p>
		</div>

		<Feature v-slot:featureDescription>
			<p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
				industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
				scrambled it to make a type specimen book.</p>
		</Feature>

		<BaseModal :visible="showModal" @close="showModal = false">
			<h2>Hello from Modal!</h2>
			<p>This is reusable and teleported to <code>body</code>.</p>
		</BaseModal>
		<Hook />
	</div>
</template>



<!-- <script>
export default {
	name: 'Content',
	props: {
		pageDescription: {
			type: String,
			default: 'Hello World',
			validator: function (value) {
				if (20 < value.length && value.length < 50) {
					return true;
				} else {
					return false;
				}
			}
		},
		title: {
			type: String,
			required: true
		}
	},
	data() {
		return {
			features: [
				{ id: 1, title: 'Feature 1', description: 'Reactive data binding and intuitive templating.' },
				{ id: 2, title: 'Feature 2', description: 'Component-based architecture with easy reusability.' },
				{ id: 3, title: 'Feature 3', description: 'Clean integration with Bootstrap for fast UI development.' }
			],
			showModal: false
		};
	},
	methods: {
		sendClickEvent(id) {
			//alert(id);
		}
	},
	components: {
		Feature,
		ButtonComponent,
		BaseModel,
		Hook
	}
};
</script> -->

<script setup>

import Feature from './Feature.vue';
import ButtonComponent from './ButtonComponent.vue';
import BaseModel from './BaseModal.vue';
import Hook from './Hook.vue';
import axios from 'axios';
import { ref } from 'vue';
const events = ref([]);

let features = async () => {
    const token = "6|yIaK089C4xVu7IUMh7p5HTAaZcld6pFpuU9mlvTh804c1254"
    axios.get('http://localhost:8080/feature-events', {}, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
        .then(response => {
            console.log(response.data.data);
            events.value = response.data.data;
        })
        .catch(error => {
            console.error('Error:', error.response?.data || error.message);
        });

};

let showModal = ref(false);

let corouselImages = ref([
	'/images/corousel/img1.jpg',
	'/images/corousel/img2.jpg',
	'/images/corousel/img3.jpg'
]);
const props = defineProps({
	pageDescription: {
		type: String,
		default: 'Hello World',
		validator: function (value) {
			if (20 < value.length && value.length < 50) {
				return true;
			} else {
				return false;
			}
		}
	},
	title: {
		type: String,
		required: true
	}
});

import { onMounted } from "vue";
import { Carousel } from "bootstrap";

onMounted(() => {
	const myCarousel = document.querySelector("#carouselExample");
	new Carousel(myCarousel, {
		interval: 2000, // auto-slide every 2 seconds
		ride: "carousel"
	});
	features();
});
</script>
