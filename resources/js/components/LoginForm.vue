<template>
  <div class="auth-form">
    <h2>{{ isLogin ? 'Login' : 'Register' }}</h2>
    
    <form @submit.prevent="isLogin ? handleLogin() : handleRegister()">
      <div v-if="!isLogin" class="form-group">
        <label>Name</label>
        <input 
          v-model="form.name" 
          type="text" 
          class="form-control"
          placeholder="Your name"
          required
        >
      </div>
      
      <div class="form-group">
        <label>Email</label>
        <input 
          v-model="form.email" 
          type="email" 
          class="form-control"
          placeholder="your@email.com"
          required
        >
      </div>
      
      <div class="form-group">
        <label>Password</label>
        <input 
          v-model="form.password" 
          type="password" 
          class="form-control"
          placeholder="Password"
          required
        >
      </div>
      
      <div v-if="!isLogin" class="form-group">
        <label>Confirm Password</label>
        <input 
          v-model="form.password_confirmation" 
          type="password" 
          class="form-control"
          placeholder="Confirm password"
          required
        >
      </div>
      
      <button 
        type="submit" 
        class="btn"
        :disabled="loading"
      >
        <span v-if="loading" class="loading"></span>
        {{ loading ? 'Please wait...' : (isLogin ? 'Login' : 'Register') }}
      </button>
    </form>
    
    <div class="auth-switch">
      <button @click="isLogin = !isLogin">
        {{ isLogin ? "Don't have an account? Register" : "Already have an account? Login" }}
      </button>
    </div>
    
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import axios from 'axios'

const isLogin = ref(true)
const loading = ref(false)
const error = ref('')

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const emit = defineEmits(['login-success'])

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const response = await axios.post('/api/login', {
      email: form.email,
      password: form.password
    })
    
    if (response.data.success) {
      emit('login-success', response.data)
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}

const handleRegister = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const response = await axios.post('/api/register', form)
    
    if (response.data.success) {
      emit('login-success', response.data)
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}
</script>
