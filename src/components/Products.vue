<template>
    <div class="row  mb-3">
        <div class="col-sm-2">
            <button class="btn  btn-primary" @click="fetchData">Fetch Products</button>
        </div>
        <div class="col-sm-12">
        <table v-if="products.length" class="table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>In Stock?</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="product in products" :key="product.id">
                    <td>{{ product.id }}</td>
                    <td>{{ product.name }}</td>
                    <td>{{ product.description }}</td>
                    <td>{{ product.price }}</td>
                    <td>{{ product.category }}</td>
                    <td>{{ product.inStock ? 'Yes' : 'No' }}</td>
                </tr>
            </tbody>
        </table>
        </div>
    </div>

</template>
<script>
export default {
    name: 'Products',
    data() {
        return {
            products: []
        }
    },
    methods: {
        async fetchData() {
            const data = await fetch("/products.json")
            this.products = await data.json();

        }
    }

}
</script>