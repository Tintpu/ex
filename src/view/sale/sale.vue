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
    <v-expansion-panels>
      <v-expansion-panel>
        <v-expansion-panel-title>Search Sales</v-expansion-panel-title>
        <v-expansion-panel-text>
          <v-row>
            <v-col cols="2" class="text-right">
              <p>Date</p>
            </v-col>
            <v-col cols="4">
              <v-text-field
                v-model="pagination.search.sale_date"
                @keypress.enter="loadSales"
                placeholder="YYYY-MM-DD"
                variant="outlined"
                density="compact"
              />
            </v-col>
            <v-col cols="6" class="text-right">
              <v-btn size="small" color="warning" class="mr-4" @click="Reset">Cancel</v-btn>
              <v-btn size="small" color="primary" @click="loadSales">Search</v-btn>
              <v-btn size="small" color="success" @click="ExportExcel" prepend-icon="mdi-file-excel">Export Excel</v-btn>
            </v-col>
          </v-row>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>

    <!-- Title -->
     <v-card elevation="20">
    <v-card-title class="bg-black text-white font-weight-bold">
      Sale List
    </v-card-title>
    <v-divider></v-divider>


     <!-- Sale Table -->
    
    <v-card-text>
   
    <v-data-table-server
      :loading="loading"
      @update:options="loadSales"
      :items-length="recordsTotal"
      :headers="headers"
      v-model:items-per-page="pagination.itemsPerPage"
      :items-per-page-options="pagination.itemsPerPageOptions"
      v-model:sort-by="pagination.sortBy"
      :items="items"
      v-model:page="pagination.page"
    >
      <!-- <template #headers.id="{ column, toggleSort }">
        <span style="cursor: pointer;" @click="toggleSort">
          ID
        </span>
      </template> -->

      <template #item.total_amount="{ item }">
      ${{ item.total_amount }}
    </template>

      <template #item.sale_date="{ item }">
    {{ formatMMDate(item.sale_date) }}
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
import { ref, onMounted } from 'vue';
import ConfirmDialog from '@/view/Common/ConfirmDialog.vue'
import UnauthorizeDialog from '../Common/UnauthorizeDialog.vue'
import saleService from '@/services/sale.service';
import constants from '@/utils/constants'; // constants.UnauthorizeMsg သုံးရန်


const items = ref([]);
const recordsTotal = ref(0);
const loading = ref(false);
const snackbar = ref(false);
const text = ref('');
const color = ref('');
const unauthorizeRef = ref();

const headers = [
  // { title: 'ID', key: 'id', sortable: true },
  { title: 'Total Items', key: 'total_items', sortable: true },
  { title: 'Total Amount', key: 'total_amount', sortable: true },
  { title: 'Sale Date', key: 'sale_date', sortable: true }
];

const pagination = ref({
  page: 1,
  itemsPerPage: 10,
  itemsPerPageOptions: [1, 2, 4, 6, 8, 10, 20, 40, 80],
  sortBy: [{ key: 'id', order: 'desc' }],
  search: {
    sale_date: ''
  }
});

const loadSales = async (options) => {
  loading.value = true;
  saleService.GetAll(pagination.value)
    .then((res) => {
      items.value = res.data.data;
      recordsTotal.value = res.data.total;
    })
    .catch((err) => {
      if (err.message === constants.UnauthorizeMsg) {
        unauthorizeRef.value.OpenDialog();
      } else {
        text.value = err.message || 'Failed to load sales';
        color.value = 'red darken-2';
        snackbar.value = true;
      }
    })
    .finally(() => {
      loading.value = false;
    });
};

const ExportExcel = async () => {
  try {
    const res = await saleService.ExportExcel(pagination.value);
    if (res.data) {
      const fileUrl = window.URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = fileUrl;
      a.download = 'sale_history.xlsx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(fileUrl);
    } else {
      text.value = 'No data to export';
      color.value = 'red darken-2';
      snackbar.value = true;
    }
  } catch (err) {
    text.value = err.message || 'Export failed';
    color.value = 'red darken-2';
    snackbar.value = true;
  }
};




function formatMMDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();
  const hour = d.getHours().toString().padStart(2, '0');
  const min = d.getMinutes().toString().padStart(2, '0');
  const sec = d.getSeconds().toString().padStart(2, '0');
  return `${day}-${month}-${year} ${hour}:${min}:${sec}`;
}


function ConfirmDelete() {
  // သင့် logic ထည့်ပါ (ဥပမာ: row delete, reset, etc)
  // ဥပမာ:
  // items.value = [];
}


const Reset = () => {
  pagination.value.search.sale_date = '';
  loadSales();
};

onMounted(loadSales);
</script>
