<template>
  <div>
    <div class="header">
      <h1>My Notes</h1>
      <div class="user-info">
        Welcome, {{ user.name }}
        <button @click="logout" class="logout-btn">Logout</button>
      </div>
    </div>

    <div class="nav-menu">
      <button @click="$router.push('/')" class="btn">📝 Notes List</button>
      <button @click="$router.push('/add')" class="btn btn-success">➕ Add Note</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  user: Object
})

const emit = defineEmits(['logout'])

const logout = () => {
  emit('logout')
}
</script>

<style scoped>
.nav-menu {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}

.nav-menu .btn {
  width: auto;
  padding: 8px 16px;
}
</style>
