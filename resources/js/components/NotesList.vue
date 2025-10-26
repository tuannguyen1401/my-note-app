<template>
  <div>
    <h2>Notes List</h2>
    
    <!-- Notes List -->
    <div class="notes-list">
      <div 
        v-for="note in notes" 
        :key="note.id"
        class="note-item"
        :class="{ pinned: note.is_pinned }"
        @click="editNote(note)"
      >
        <div class="note-title">{{ note.title }}</div>
        <div class="note-content">
          <span v-if="note.type === 'text'">{{ note.content }}</span>
          <a v-else-if="note.type === 'link' && note.url" 
             :href="note.url" 
             target="_blank" 
             rel="noopener noreferrer"
             class="note-link">
            {{ note.content }}
          </a>
        </div>
        
        <div class="note-meta">
          <span>{{ formatDate(note.updated_at) }}</span>
          <div class="note-actions">
            <button 
              @click="editNote(note)"
              class="btn btn-sm"
            >
              Edit
            </button>
            <button 
              @click="deleteNote(note.id)"
              class="btn btn-sm btn-danger"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="notes.length === 0" class="empty-state">
      <h3>No notes yet</h3>
      <p>Create your first note!</p>
    </div>

    <!-- Pagination -->   
    <div v-if="pagination && pagination.last_page > 1" class="pagination">
      <div class="pagination-info">
        Page {{ pagination.current_page }} of {{ pagination.last_page }} 
        ({{ pagination.total }} notes total)
      </div>
      <button 
        @click="loadNotes(pagination.current_page - 1)"
        :disabled="pagination.current_page <= 1"
      >
        Previous
      </button>
      <button 
        @click="loadNotes(pagination.current_page + 1)"
        :disabled="!pagination.has_more"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const notes = ref([])
const pagination = ref(null)

const loadNotes = async (page = 1) => {
  try {
    const response = await axios.get(`/api/notes?page=${page}`)
    if (response.data.success) {
      notes.value = response.data.notes
      pagination.value = response.data.pagination
    }
  } catch (err) {
    console.error('Failed to load notes:', err)
  }
}

const editNote = (note) => {
  router.push(`/edit/${note.id}`)
}

const deleteNote = async (noteId) => {
  if (!confirm('Are you sure you want to delete this note?')) return
  
  try {
    const response = await axios.delete(`/api/notes/${noteId}`)
    if (response.data.success) {
      notes.value = notes.value.filter(n => n.id !== noteId)
    }
  } catch (err) {
    alert('Failed to delete note')
  }
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

onMounted(() => {
  loadNotes()
})
</script>

<style scoped>
.note-item {
  position: relative;
  border: 2px solid #0f0f0f;
  border-radius: 8px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  cursor: pointer;
}

.note-item::before {
  border: 2px solid #0f0f0f;
}

.note-item:hover::before {
  opacity: 1;
}

.note-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
}
</style>