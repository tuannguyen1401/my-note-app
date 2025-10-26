<template>
  <div>
    <h2>Add New Note</h2>
    
    <form @submit.prevent="createNote" class="add-note-form">
      <div class="note-type">
        <label>
          <input 
            v-model="newNote.type" 
            type="radio" 
            value="text"
            required
          >
          Text Note
        </label>
        <label>
          <input 
            v-model="newNote.type" 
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
          v-model="newNote.title" 
          type="text" 
          class="form-control"
          placeholder="Note title"
          required
        >
      </div>
      
      <div class="form-group">
        <label>Content</label>
        <textarea 
          v-model="newNote.content" 
          class="form-control"
          rows="3"
          placeholder="Write your note content here..."
          required
        ></textarea>
      </div>
      
      <div v-if="newNote.type === 'link'" class="form-group">
        <label>URL</label>
        <input 
          v-model="newNote.url" 
          type="url" 
          class="form-control"
          placeholder="https://example.com"
          required
        >
      </div>
      
      <div class="form-group">
        <label>
          <input 
            v-model="newNote.is_pinned" 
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
          class="btn btn-success"
          :disabled="loading"
        >
          <span v-if="loading" class="loading"></span>
          {{ loading ? 'Creating...' : 'Create Note' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const loading = ref(false)

const newNote = reactive({
  type: 'text',
  title: '',
  content: '',
  url: '',
  is_pinned: false
})

const createNote = async () => {
  loading.value = true
  
  try {
    const response = await axios.post('/api/notes', newNote)
    if (response.data.success) {
      router.push('/')
    }
  } catch (err) {
    alert('Failed to create note')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.form-actions .btn {
  width: auto;
}
</style>
