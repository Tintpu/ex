<template>
  <v-col cols="12">
    <v-snackbar v-model="snackbar" :color="color" location="top right" timeout="2000">
      {{ text }}
      <template v-slot:actions>
        <v-icon @click="snackbar = false">mdi-close</v-icon>
      </template>
    </v-snackbar>

    <v-row>
      <v-col cols="12">
        <v-expansion-panels>
          <v-expansion-panel>
            <v-expansion-panel-title>Search Item</v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-row>
                <v-col cols="1" class="text-right" ><p>Name</p></v-col>
                <v-col cols="2" class="mr-4">
                  <v-text-field
                    v-model="pagination.search.name"
                    variant="outlined"
                    density="compact"
                    placeholder="Search by name"
                    @keypress.enter="GetAll"
                  ></v-text-field>
                </v-col>
                

                <v-col cols="1" class="text-right"><p>Category</p></v-col>
                <v-col cols="2">
                  <v-autocomplete
                    v-model="pagination.search.category_id"
                    :items="categoryList"
                    label="Select Category"
                    item-title="name"
                    item-value="id"
                    variant="outlined"
                    density="compact"
                  ></v-autocomplete>
                </v-col>

                <v-col cols="5" class="text-right">
                  <v-btn size="small" color="warning" @click="Reset" class="mr-4">Cancel</v-btn>
                  <v-btn size="small" color="primary" @click="GetAll" class="mr-4">Search</v-btn>
                  <v-btn size="small" color="success" @click="ExportExcel" prepend-icon="mdi-file-excel" class="mr-4">Export
                    Excel</v-btn>
                  <v-btn size="small" color="info" @click="ExportWord" prepend-icon="mdi-file-word">
                    Export Word
                  </v-btn>
                </v-col>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-col>
    </v-row>

    <v-card evaluation="20" v-show="isPageActive">
      <v-card-title class="bg-black">
        <router-link :to="{ name: 'ItemEntry' }">
          <v-btn icon="mdi-plus-circle" class="mr-2" size="small"></v-btn>
        </router-link>
        Item List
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
            <router-link :to="{ name: 'ItemEntry', query: { id: item.id } }">
              <v-icon size="25" class="mt-1" color="orange">mdi-table-edit</v-icon>
            </router-link>
          </template>

          <template v-slot:item.image="{ item }">
            <v-avatar v-if="item.image">
              <v-img :src="item.image" alt="Item Image"></v-img>
            </v-avatar>
            <v-avatar v-else>
              <v-img src="../../assets/logo.png" alt="Default"></v-img>
            </v-avatar>
          </template>

          <template v-slot:item.category="{ item }">
            {{ item.category?.name || '' }}
          </template>

          <template v-slot:item.price="{ item }">
            ${{ item.price }}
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
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import ConfirmDialog from '@/view/Common/ConfirmDialog.vue'
import UnauthorizeDialog from '../Common/UnauthorizeDialog.vue'
import itemService from '@/services/item.service'
import constants from '@/utils/constants'

const route = useRoute()
const confirmRef = ref(null)
const unauthorizeRef = ref(null)

const categoryList = ref([])
const selectedId = ref(0)
const isPageActive = ref(false)
const loading = ref(false)
const text = ref('')
const snackbar = ref(false)
const color = ref('')
const items = ref([])
const recordsTotal = ref(0)

const header = ref([
  { title: "Action", key: 'action', sortable: false },
  { title: "Name", key: 'name', sortable: true },
  { title: "Category Name", key: 'category', sortable: true },
  { title: "Image", key: 'image', sortable: false },
  { title: "Price", key: 'price', sortable: true }
])

const pagination = ref({
  page: 1,
  itemsPerPage: 10,
  itemsPerPageOptions: [1, 2, 4, 6, 8, 10, 20, 40, 80, 100],
  sortBy: [{ key: 'id', order: 'desc' }],
  search: {
    name: '',
    category_id: null,
  },
})

const GetAll = () => {
  loading.value = true
  itemService.GetAll(pagination.value)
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

const ExportExcel = () => {
  itemService.ExportExcel(pagination.value)
    .then((res) => {
      if (res.data) {
        const fileUrl = window.URL.createObjectURL(res.data)
        const a = document.createElement('a')
        a.href = fileUrl
        a.download = 'item_list.xlsx'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(fileUrl)
      } else {
        text.value = 'No data to export'
        color.value = 'red darken-2'
        snackbar.value = true
      }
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
}



const ExportWord = () => {
  itemService.ExportWord(pagination.value)
    .then((res) => {
      if (res.data) {
        const fileUrl = window.URL.createObjectURL(res.data)
        const a = document.createElement('a')
        a.href = fileUrl
        a.download = 'item_list.docx'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(fileUrl)
      } else {
        text.value = 'No data to export'
        color.value = 'red darken-2'
        snackbar.value = true
      }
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
}


const Reset = () => {
  pagination.value.search.name = ''
  pagination.value.search.category_id = null
  GetAll()
}

const Delete = (id) => {
  selectedId.value = id
  confirmRef.value.OpenDialog('Delete Item', 'Are you sure you want to delete this item?')
}

const ConfirmDelete = (val) => {
  if (val) {
    itemService.Delete(selectedId.value)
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

const GetCategoryList = () => {
  itemService.GetCategoryList()
    .then(res => {
      categoryList.value = res.data
    })
    .catch(err => {
      text.value = err.message
      color.value = 'red darken-2'
      snackbar.value = true
    })
}

watch(() => route.matched.length, (newVal) => {
  isPageActive.value = newVal === 1
  if (isPageActive.value) GetAll()
})

onMounted(() => {
  isPageActive.value = route.matched.length === 1
  GetCategoryList()
  if (isPageActive.value) GetAll()
})
</script>
