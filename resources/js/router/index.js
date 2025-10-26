import { createRouter, createWebHistory } from 'vue-router'
import NotesList from '../components/NotesList.vue'
import AddNote from '../components/AddNote.vue'
import EditNote from '../components/EditNote.vue'

const routes = [
  {
    path: '/',
    name: 'NotesList',
    component: NotesList
  },
  {
    path: '/add',
    name: 'AddNote',
    component: AddNote
  },
  {
    path: '/edit/:id',
    name: 'EditNote',
    component: EditNote
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
