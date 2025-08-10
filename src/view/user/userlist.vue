<template>
  <v-col cols="12">
    <!-- Snackbar -->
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
            <v-expansion-panel-title>Search User</v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-row>
                <v-col cols="1" class="text-right"><p>Name</p></v-col>
                <v-col cols="3">
                  <v-text-field v-model="pagination.search.name" variant="outlined" density="compact"
                    placeholder="Search by name" @keypress.enter="GetAll" />
                </v-col>

                <v-col cols="1"></v-col>
                <v-col cols="1" class="text-right"><p>Role</p></v-col>
                <v-col cols="3">
                  <v-autocomplete v-model="pagination.search.role_id" :items="roleList"
                    label="Select Role" item-title="name" item-value="id" variant="outlined" density="compact" />
                </v-col>

                <v-col cols="3" class="text-right">
                  <v-btn size="small" color="warning" @click="Reset" class="mr-4">Cancel</v-btn>
                  <v-btn size="small" color="primary" @click="GetAll">Search</v-btn>
                </v-col>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-col>
    </v-row>

    <!-- User Table -->
    <v-card v-show="isPageActive">
      <v-card-title class="bg-black">
        <router-link :to="{ name: 'UserEntry' }">
          <v-btn icon="mdi-plus-circle" class="mr-2" size="small"></v-btn>
        </router-link>
        User List
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <v-data-table-server
          :loading="loading"
          @update:options="GetAll"
          :items-length="recordsTotal"
          :headers="header"
          :items="items"
          v-model:page="pagination.page"
          v-model:sort-by="pagination.sortBy"
          v-model:items-per-page="pagination.itemsPerPage"
          :items-per-page-options="pagination.itemsPerPageOption"
        >
          <template #item.action="{ item }">
            <v-icon size="25" class="mr-2" color="red" @click="Delete(item.id)">mdi-delete-circle</v-icon>
            <router-link :to="{ name: 'UserEntry', query: { id: item.id } }">
              <v-icon size="25" color="orange">mdi-table-edit</v-icon>
            </router-link>
          </template>

          <template v-slot:item.image="{ item }">
                        <v-avatar v-if="item.image">
                            <v-img :src="item.image" alt="Item Image"></v-img>
                        </v-avatar>
                        <v-avatar v-else>
                            <v-img src="../../assets/logo.png" alt="Image"></v-img>
                        </v-avatar>
                    </template>

          <template #item.role="{ item }">
            {{ item.role?.name || '' }}
          </template>
        </v-data-table-server>
      </v-card-text>
    </v-card>

    <router-view />
    <ConfirmDialog ref="confirmRef" @confirm="ConfirmDelete" />
    <UnauthorizeDialog ref="unauthorizeRef" />
  </v-col>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import ConfirmDialog from '@/view/Common/ConfirmDialog.vue'
import UnauthorizeDialog from '../Common/UnauthorizeDialog.vue'
import userService from '@/services/user.service'
import constants from '@/utils/constants'

const unauthorizeRef = ref(null)
const confirmRef = ref(null)
const route = useRoute()

const isPageActive = ref(false)
const loading = ref(false)
const snackbar = ref(false)
const color = ref('')
const text = ref('')
const defaultImage = "../../assets/logo.png"

const selectedId = ref(0)
const roleList = ref([])
const items = ref([])
const recordsTotal = ref(0)

const header = [
  { title: "Action", key: 'action', sortable: false },
  { title: "Name", key: 'name', sortable: true },
  { title: "Role", key: 'role', sortable: true },
  { title: "E-mail", key: 'email', sortable: true },
  { title: "Image", key: 'image', sortable: false },
  { title: "Password", key: 'password', sortable: false },
]

const pagination = ref({
  page: 1,
  itemsPerPage: 10,
  itemsPerPageOption: [1, 2, 4, 6, 8, 10, 20, 40, 60, 80, 100],
  sortBy: [{ key: 'id', order: 'desc' }],
  search: {
    name: '',
    role_id: null,
  },
})

const GetAll = () => {
  loading.value = true
  userService.GetAll(pagination.value)
    .then(res => {
      items.value = res.data.data
      recordsTotal.value = res.data.total
    })
    .catch(err => {
      if (err.message === constants.UnauthorizeMsg) {
        unauthorizeRef.value.OpenDialog()
      } else {
        color.value = 'red darken-2'
        text.value = err.message
        snackbar.value = true
      }
    })
    .finally(() => loading.value = false)
}

const GetRoleList = () => {
  userService.GetRoleList()
    .then(res => roleList.value = res.data)
    .catch(err => {
      color.value = 'red darken-2'
      text.value = err.message
      snackbar.value = true
    })
}

const Reset = () => {
  pagination.value.search.name = ''
  pagination.value.search.role_id = null
  GetAll()
}

const Delete = (id) => {
  selectedId.value = id
  confirmRef.value.OpenDialog('Delete User', 'Are you sure you want to delete this user?')
}

const ConfirmDelete = (confirm) => {
  if (confirm) {
    userService.Delete(selectedId.value)
      .then(res => {
        color.value = res.data.success ? 'success' : 'red darken-2'
        text.value = res.data.message
        snackbar.value = true
        GetAll()
      })
      .catch(err => {
        color.value = 'red darken-2'
        text.value = err.message
        snackbar.value = true
      })
  }
}

watch(() => route.matched.length, (newVal) => {
  isPageActive.value = newVal === 1
  if (isPageActive.value) GetAll()
})

onMounted(() => {
  isPageActive.value = route.matched.length === 1
  GetRoleList()
  if (isPageActive.value) GetAll()
})
</script>
