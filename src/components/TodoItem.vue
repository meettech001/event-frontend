<template>
    <li class="list-group-item d-flex justify-content-between align-items-center">
        {{ itemName }}
        <button  v-bind ="$attrs" @click="removeItem">Delete</button>
    </li>
</template>
<!-- <script>
export default {
    name: 'TodoItem',
    props: {
        itemName: {
            type: String,
            required: true
        }
    },
    methods:{
        removeItem(){
            this.$emit("remove-item", this.itemName)
        }
    }

};
</script> -->

<script setup>
import {ref} from 'vue';
const props = defineProps({
    itemName: {
            type: String,
            required: true
        }
})

const emit = defineEmits(['remove-item']);

function removeItem(){
    emit("remove-item", props.itemName)
}
</script>