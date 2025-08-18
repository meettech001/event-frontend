<template>
    <div class="container mt-5">
        <div class="row">
            <h2>Dynamic Components</h2>
            <p>App.vue switches between which component to show.</p>
            <button class="btn btn-sm btn-primary" @click="counter++">Switch Component </button>
        </div>
        <div class="row">
            <KeepAlive include="Note, BgColor">
                <component :is="activeComp" />
            </KeepAlive>

        </div>
    </div>
</template>
<!-- <script>
import Food from './Food.vue';
import Note from './Note.vue';
import BgColor from './BgColor.vue';
export default {
    data() {
        return {
            counter: 1

        }
    },
    watch:{
        counter(val){
            if (val > 3){
                this.counter = 1
            }
        }
    },
    computed: {
        activeComp() {
            if (this.counter == 1) {
                return "Food"
            } else if (this.counter == 2) {
                return "Note"
            }else{
                return "BgColor"
            }
        }
    },
    components: {
        Food,
        Note,
        BgColor
    }
}
</script> -->

<script setup>
import Food from './Food.vue';
import Note from './Note.vue';
import BgColor from './BgColor.vue';
import {ref, watch, computed} from 'vue';

const counter = ref(1)

watch(counter, (val) => {
    if (val > 3){
        counter.value = 1
    }
});

const activeComp = computed(()=>{
    if (counter.value == 1){
        return "Food";
    }else if (counter.value == 2){
        return "Note";
    }else{
        return "BgColor";
    }
});

defineOptions({
    components:{
        Food,
    Note,
    BgColor
    }
})

</script>