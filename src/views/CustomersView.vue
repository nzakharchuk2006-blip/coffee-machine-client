<script setup>
import { onMounted, ref } from 'vue'
import api from '../api/api.js'

const customers = ref([])
const error = ref('')

const loadCustomers = async () => {
  try {
    const response = await api.get('/customers')
    customers.value = response.data
  } catch (e) {
    error.value = 'Не вдалося завантажити список користувачів'
  }
}

onMounted(loadCustomers)
</script>

<template>
  <div>
    <h1>Користувачі</h1>

    <div v-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <table class="table table-bordered table-striped">
      <thead>
      <tr>
        <th>ID</th>
        <th>ПІБ</th>
        <th>Email</th>
        <th>Телефон</th>
        <th>Рахунок</th>
        <th>Баланс</th>
      </tr>
      </thead>

      <tbody>
      <tr v-for="customer in customers" :key="customer.id">
        <td>{{ customer.id }}</td>
        <td>{{ customer.fullName }}</td>
        <td>{{ customer.email }}</td>
        <td>{{ customer.phoneNumber }}</td>
        <td>{{ customer.account?.cardNumber }}</td>
        <td>{{ customer.account?.balance }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>