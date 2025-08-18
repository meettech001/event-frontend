<template>
    <div class="container mt-5">
    <h2 class="mb-4 text-center">📝 My Todo List</h2>

    <!-- Input to Add Todo -->
    <div class="input-group mb-3">
      <input type="text" name="newItem" v-model="newItem" class="form-control" placeholder="Add new todo..." @keydown:enter="addItem" />
      <button class="btn btn-primary" @click="addItem">Add</button>
    </div>

    <!-- Todo List -->
    <ul class="list-group" id="todoList">
        <TodoItem  v-for="todo in todos" :key="todo"  :itemName="todo" v-on:removeItem="removeItem"  class="btn btn-sm btn-danger"/>
    </ul>
  </div>
</template>
<!-- <script>
export default {
    name: 'Todo',
    data() {
        return {
            newItem:"",
            todos: ['Learn Vue.js', 'Build a Todo App'],
        };
    },
    methods:{
        addItem(){
            if (this.newItem == ""){
                alert("Please add some details")
                return;
            }
            this.todos.push(this.newItem)
            this.newItem = '';
        },
        removeItem(itemName){
            alert("Are you sure want to remove?")
            const index = this.todos.indexOf(itemName);
            this.todos.splice(index,1)
        }

    },
    components: {
        TodoItem   
    }
}; -->
<script setup>
import TodoItem from './TodoItem.vue';
import {ref} from 'vue';

//local state
const newItem = ref("");
const todos = ref(['Learn Vue.js', 'Build a Todo App']);

function addItem(){
    if (newItem.value == ""){
        alert("Please add some details")
        return;
    }
    todos.value.push(newItem.value);
    newItem.value = "";
}

function removeItem(itemName) {
  alert('Are you sure want to remove?');
  const index = todos.value.indexOf(itemName);
  if (index !== -1) {
    todos.value.splice(index, 1);
  }
}

</script>