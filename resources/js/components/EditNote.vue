<template>
  <div>
    <h2>Edit Note</h2>
    
    <div v-if="loading" class="loading-state">
      <div class="loading"></div>
      Loading note...
    </div>
    
    <form v-else @submit.prevent="updateNote" class="add-note-form">
      <div class="note-type">
        <label>
          <input 
            v-model="note.type" 
            type="radio" 
            value="text"
            required
          >
          Text Note
        </label>
        <label>
          <input 
            v-model="note.type" 
            type="radio" 
            value="link"
            required
          >
          Link Note
        </label>
      </div>
      
      <div class="form-group">
        <label>Title</label>
        <input 
          v-model="note.title" 
          type="text" 
          class="form-control"
          required
        >
      </div>
      
      <div class="form-group">
        <label>Content</label>
        <textarea 
          v-model="note.content" 
          class="form-control"
          rows="4"
          required
        ></textarea>
      </div>
      
      <div v-if="note.type === 'link'" class="form-group">
        <label>URL</label>
        <input 
          v-model="note.url" 
          type="url" 
          class="form-control"
          placeholder="https://example.com"
          required
        >
      </div>
      
      <div class="form-group">
        <label>
          <input 
            v-model="note.is_pinned" 
            type="checkbox"
          >
          Pin this note
        </label>
      </div>
      
      <div class="form-actions">
        <button 
          type="button"
          @click="$router.push('/')"
          class="btn btn-secondary"
        >
          Cancel
        </button>
        <button 
          type="submit" 
          class="btn"
          :disabled="saving"
        >
          <span v-if="saving" class="loading"></span>
          {{ saving ? 'Updating...' : 'Update Note' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const route = useRoute()
const loading = ref(true)
const saving = ref(false)
const note = ref({
  type: 'text',
  title: '',
  content: '',
  url: '',
  is_pinned: false
})

const loadNote = async () => {
  try {
    const response = await axios.get(`/api/notes/${route.params.id}`)
    if (response.data.success) {
      note.value = response.data.note
    }
  } catch (err) {
    alert('Failed to load note')
    router.push('/')
  } finally {
    loading.value = false
  }
}

const updateNote = async () => {
  saving.value = true
  
  try {
    const response = await axios.put(`/api/notes/${route.params.id}`, note.value)
    if (response.data.success) {
      router.push('/')
    }
  } catch (err) {
    alert('Failed to update note')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  loadNote()
})
</script>

<style scoped>
.loading-state {
  text-align: center;
  padding: 50px;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.form-actions .btn {
  width: auto;
}
</style>
