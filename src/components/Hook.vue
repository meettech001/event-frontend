<template>
    <h2>Component</h2>
    <p>This is the component</p>
    <p id="pResult">{{ text }}</p>
    <button @click="counter++">Add One</button>
    <p>{{ counter }}</p>
</template>
<script>
export default {
    name: "Hook",
    data() {
        return { text: "", counter: 0 };
    },
    beforeCreated() {
        console.log('Component before created');
    },
    created() {
        console.log('Component created');
    },
    mounted() {
        console.log('Component mounted');
    },
    updated() {
        console.log('Component updated');
    },
    unmounted() {
        console.log('Component destroyed');
    },
    renderTracked(evt) {
        console.log("renderTracked: ", evt);
        //alert("renderTracked");
    },
    renderTriggered(evt) {
        console.log("renderTriggered: ", evt)
       // alert("renderTriggered");
    }
}
</script>
