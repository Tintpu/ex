<template>
    <v-navigation-drawer :elevation="10">
        <v-list>
            <v-list-item>
                <div class="d-flex align-center">
                    <!-- Image on the left -->
                    <v-img
                        src="https://www.jobnet.com.mm/image/o9SXyF4kPWv_4nhtaCnNLF7UNW_ctaPmBmxP3M-vPZt6ahvTGL_wXi84968yn7TsFgTbo5wPJ8c="
                        max-width="40"
                        max-height="40"
                        class="mr-3"
                    ></v-img>

                    <!-- Text on the right -->
                    <p class="text-h6 mb-0 text-green">Naung Yoe</p>
                </div>
            </v-list-item>
        </v-list>

        <v-list>
            <v-list-item v-for="item in items" :key="item.id" :to="item.to" :title="item.title" :prepend-icon="item.icon" />
        </v-list>
    </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'

const items = ref([
    { id: 1, title: 'Home', icon: 'mdi mdi-home', to: '/' },
    { id: 2, title: 'Cashier', icon: 'mdi mdi-network-pos', to: '/cashier' },
    { id: 3, title: 'Category', icon: 'mdi mdi-shape-plus-outline', to: '/category' },
    { id: 4, title: 'Item', icon: 'mdi mdi-invoice-list-outline', to: '/item' },
    { id: 5, title: 'Role', icon: 'mdi mdi-account-details', to: '/role' },
    { id: 6, title: 'User', icon: 'mdi mdi-account-box', to: '/user' },
    { id: 7, title: 'Sale', icon: 'mdi mdi-cart-outline', to: '/sale' },
    { id: 8, title: 'Sale History', icon: 'mdi mdi-history', to: '/salehistory' },
])
</script>
