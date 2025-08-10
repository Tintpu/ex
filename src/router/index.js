/**
 * router/index.ts
 */

import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/view/Home.vue'
import Login from '@/view/Login.vue'
import CategoryList from '@/view/category/categorylist.vue'
import ItemList from '@/view/item/itemlist.vue'
import CategoryEntry from '@/view/category/categoryentry.vue'
import ItemEntry from '@/view/item/itementry.vue'
import RoleList from '@/view/role/rolelist.vue'
import UserList from '@/view/user/userlist.vue'
import RoleEntry from '@/view/role/roleentry.vue'
import UserEntry from '@/view/user/userentry.vue'
import Cashier from '@/view/Cashier/CashierList.vue'

// Only list views for sale and sale history
import SaleList from '@/view/sale/sale.vue'
import SaleHistory from '@/view/sale/salehistory.vue'

const routes = [
  {
    path: '/',
    component: Home,
    name: 'Home'
  },
  {
    path: '/cashier',
    component: Cashier,
    name: 'Cashier'
  },
  {
    path: '/login',
    component: Login,
    name: 'Login'
  },
  {
    path: '/item',
    component: ItemList,
    name: 'ItemList',
    children: [
      {
        path: 'item-entry',
        component: ItemEntry,
        name: 'ItemEntry'
      }
    ]
  },
  {
    path: '/category',
    component: CategoryList,
    name: 'CategoryList',
    children: [
      {
        path: 'category-entry',
        component: CategoryEntry,
        name: 'CategoryEntry'
      }
    ]
  },
  {
    path: '/role',
    component: RoleList,
    name: 'RoleList',
    children: [
      {
        path: 'role-entry',
        component: RoleEntry,
        name: 'RoleEntry'
      }
    ]
  },
  {
    path: '/user',
    component: UserList,
    name: 'UserList',
    children: [
      {
        path: 'user-entry',
        component: UserEntry,
        name: 'UserEntry'
      }
    ]
  },
  // ✅ Sale List only
  {
    path: '/sale',
    component: SaleList,
    name: 'SaleList'
  },
  // ✅ Sale History List only
  {
    path: '/salehistory',
    component: SaleHistory,
    name: 'SaleHistory'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router
