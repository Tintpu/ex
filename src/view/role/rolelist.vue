<template>
  <v-col cols="12">
    <!-- Snackbar for error messages -->
    <v-snackbar v-model="snackbar" :color="color" location="top right" timeout="2000">
      {{ text }}
      <template v-slot:actions>
        <v-icon @click="snackbar = false">mdi-close</v-icon>
      </template>
    </v-snackbar>

    <!-- Search Panel -->
    <v-row>
      <v-col cols="12">
        <v-expansion-panels>
          <v-expansion-panel>
            <v-expansion-panel-title>Search Role</v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-row>
                <v-col cols="2" class="text-right">
                  <p>Role Name</p>
                </v-col>
                <v-col cols="4">
                  <v-text-field
                    @keypress.enter="GetAll"
                    v-model="pagination.search.name"
                    variant="outlined"
                    density="compact"
                    placeholder="Search by name"
                  />
                </v-col>
                <v-col cols="6" class="text-right">
                  <v-btn size="small" color="warning" @click="Reset" class="mr-4">Cancel</v-btn>
                  <v-btn size="small" color="primary" @click="GetAll">Search</v-btn>
                </v-col>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-col>
    </v-row>

    <!-- Role Table -->
    <v-card elevation="20" v-show="isPageActive">
      <v-card-title class="bg-black">
        <router-link :to="{ name: 'RoleEntry' }">
          <v-btn icon="mdi-plus-circle" class="mr-2" size="small"></v-btn>
        </router-link>
        Role List
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <v-data-table-server
          :loading="loading"
          @update:options="GetAll"
          :items-length="recordsTotal"
          :headers="header"
          v-model:items-per-page="pagination.itemsPerPage"
          :items-per-page-options="pagination.itemsPerPageOptions"
          v-model:sort-by="pagination.sortBy"
          :items="items"
          v-model:page="pagination.page"
        >
          <template v-slot:item.action="{ item }">
            <v-icon size="25" class="mr-2" color="red" @click="Delete(item.id)">mdi-delete-circle</v-icon>
            <router-link :to="{ name: 'RoleEntry', query: { id: item.id } }">
              <v-icon size="25" class="mt-1" color="orange">mdi-table-edit</v-icon>
            </router-link>
          </template>

          <template v-slot:item.image="{ item }">
            <v-avatar v-if="item.image">
              <v-img :src="item.image" alt="Role Image" />
            </v-avatar>
            <v-avatar v-else>
              <v-img src="@/assets/logo.png" alt="Default Image" />
            </v-avatar>
          </template>
        </v-data-table-server>
      </v-card-text>
    </v-card>

    <router-view></router-view>
    <ConfirmDialog ref="confirmRef" @confirm="ConfirmDelete" />
    <UnauthorizeDialog ref="unauthorizeRef" />
  </v-col>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import ConfirmDialog from '@/view/Common/ConfirmDialog.vue'
import UnauthorizeDialog from '@/view/Common/UnauthorizeDialog.vue'
import roleService from '@/services/role.service'
import constants from '@/utils/constants'

// Refs & State
const unauthorizeRef = ref(null)
const confirmRef = ref(null)
const selectedId = ref(0)
const isPageActive = ref(false)
const route = useRoute()

const loading = ref(false)
const snackbar = ref(false)
const text = ref('')
const color = ref('')
const items = ref([])
const recordsTotal = ref(0)

// Table Header
const header = ref([
  { title: "Action", sortable: false, key: 'action' },
  { title: "Name", sortable: true, key: 'name' },
  { title: "Image", sortable: true, key: 'image' }
])

// Pagination & Search
const pagination = ref({
  page: 1,
  itemsPerPage: 10,
  itemsPerPageOptions: [1, 2, 4, 6, 8, 10, 20, 40, 80, 100],
  sortBy: [{ key: 'id', order: 'desc' }],
  search: {
    name: '',
  }
})

// Fetch roles
const GetAll = () => {
  loading.value = true
  roleService.GetAll(pagination.value)
    .then((res) => {
      items.value = res.data.data
      recordsTotal.value = res.data.total
    })
    .catch((err) => {
      if (err.message === constants.UnauthorizeMsg) {
        unauthorizeRef.value.OpenDialog()
      } else {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
      }
    })
    .finally(() => {
      loading.value = false
    })
}

// Reset search
const Reset = () => {
  pagination.value.search.name = ''
  GetAll()
}

// Delete dialog
const Delete = (id) => {
  selectedId.value = id
  confirmRef.value.OpenDialog('Delete Role', 'Are you sure you want to delete this role?')
}

// Confirm delete
const ConfirmDelete = (confirmed) => {
  if (confirmed) {
    roleService.Delete(selectedId.value)
      .then((res) => {
        color.value = res.data.success ? 'success' : 'red darken-2'
        text.value = res.data.message
        snackbar.value = true
        GetAll()
      })
      .catch((err) => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
      })
  } else {
    selectedId.value = 0
  }
}

// Watch for route changes
watch(() => route.matched.length, (newVal) => {
  isPageActive.value = newVal === 1
  if (isPageActive.value) {
    GetAll()
  }
})

// Initial mount
onMounted(() => {
  isPageActive.value = route.matched.length === 1
})
</script>
