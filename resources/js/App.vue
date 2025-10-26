<template>
  <div class="container">
    <!-- Login Form -->
    <LoginForm 
      v-if="!user" 
      @login-success="handleLoginSuccess"
    />

    <!-- Main App -->
    <div v-else>
      <Header :user="user" @logout="logout" />
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import Header from './components/Header.vue'
import LoginForm from './components/LoginForm.vue'

const router = useRouter()
const user = ref(null)

// Configure axios defaults
axios.defaults.baseURL = window.location.origin
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['Accept'] = 'application/json'

// Methods
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    localStorage.setItem('auth_token', token)
  } else {
    delete axios.defaults.headers.common['Authorization']
    localStorage.removeItem('auth_token')
  }
}

const handleLoginSuccess = (data) => {
  user.value = data.user
  setAuthToken(data.token)
  router.push('/')
}

const logout = async () => {
  try {
    await axios.post('/api/logout')
  } catch (err) {
    console.error('Logout error:', err)
  } finally {
    user.value = null
    setAuthToken(null)
  }
}

// Check for existing auth on mount
onMounted(async () => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    setAuthToken(token)
    try {
      const response = await axios.get('/api/user')
      if (response.data.success) {
        user.value = response.data.user
      }
    } catch (err) {
      setAuthToken(null)
    }
  }
})
</script>