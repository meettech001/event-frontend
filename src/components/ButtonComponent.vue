<template>
  <button @click="sendClickEvent" >{{name}}</button>
</template>

<script>
export default {
    name: 'ButtonComponent',
    props: ['id', 'name'],
    methods: {
        sendClickEvent() {
            this.$emit('button-clicked', this.id);
        }
    }
}
</script>