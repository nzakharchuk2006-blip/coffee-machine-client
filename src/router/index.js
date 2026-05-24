import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DrinksView from '../views/DrinksView.vue'
import CustomersView from '../views/CustomersView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/drinks',
        name: 'drinks',
        component: DrinksView
    },
    {
        path: '/customers',
        name: 'customers',
        component: CustomersView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router