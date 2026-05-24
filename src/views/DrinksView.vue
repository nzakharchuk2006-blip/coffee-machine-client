<script setup>
import { onMounted, ref } from 'vue'
import api from '../api/api.js'

const drinks = ref([])
const loading = ref(false)
const error = ref('')

const form = ref({
  id: null,
  name: '',
  price: 0,
  portions: 0,
  description: ''
})

const loadDrinks = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await api.get('/drinks')
    drinks.value = response.data
  } catch (e) {
    error.value = 'Не вдалося завантажити список напоїв'
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  form.value = {
    id: null,
    name: '',
    price: 0,
    portions: 0,
    description: ''
  }
}

const saveDrink = async () => {
  error.value = ''

  try {
    if (form.value.id) {
      await api.put(`/drinks/${form.value.id}`, form.value)
    } else {
      await api.post('/drinks', form.value)
    }

    resetForm()
    await loadDrinks()
  } catch (e) {
    error.value = 'Не вдалося зберегти напій'
  }
}

const editDrink = (drink) => {
  form.value = { ...drink }
}

const deleteDrink = async (id) => {
  if (!confirm('Видалити цей напій?')) {
    return
  }

  try {
    await api.delete(`/drinks/${id}`)
    await loadDrinks()
  } catch (e) {
    error.value = 'Не вдалося видалити напій'
  }
}

onMounted(loadDrinks)
</script>

<template>
  <div>
    <h1>Напої</h1>

    <div v-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <div class="card mb-4">
      <div class="card-header">
        {{ form.id ? 'Редагування напою' : 'Додавання напою' }}
      </div>

      <div class="card-body">
        <form @submit.prevent="saveDrink">
          <div class="mb-3">
            <label class="form-label">Назва</label>
            <input v-model="form.name" type="text" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Ціна</label>
            <input v-model.number="form.price" type="number" step="0.01" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Кількість порцій</label>
            <input v-model.number="form.portions" type="number" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Опис</label>
            <input v-model="form.description" type="text" class="form-control">
          </div>

          <button type="submit" class="btn btn-success me-2">
            Зберегти
          </button>

          <button type="button" class="btn btn-outline-secondary" @click="resetForm">
            Очистити
          </button>
        </form>
      </div>
    </div>

    <div v-if="loading">
      Завантаження...
    </div>

    <table v-else class="table table-bordered table-striped">
      <thead>
      <tr>
        <th>ID</th>
        <th>Назва</th>
        <th>Ціна</th>
        <th>Порції</th>
        <th>Опис</th>
        <th>Дії</th>
      </tr>
      </thead>

      <tbody>
      <tr v-for="drink in drinks" :key="drink.id">
        <td>{{ drink.id }}</td>
        <td>{{ drink.name }}</td>
        <td>{{ drink.price }}</td>
        <td>{{ drink.portions }}</td>
        <td>{{ drink.description }}</td>
        <td>
          <button class="btn btn-warning btn-sm me-2" @click="editDrink(drink)">
            Редагувати
          </button>

          <button class="btn btn-danger btn-sm" @click="deleteDrink(drink.id)">
            Видалити
          </button>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>