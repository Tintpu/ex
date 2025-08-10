<template>
  <v-col cols="12">
    <!-- Snackbar -->
    <v-snackbar v-model="snackbar" :color="color" location="top right" timeout="2000">
      {{ text }}
      <template v-slot:actions>
        <v-icon @click="snackbar = false">mdi-close</v-icon>
      </template>
    </v-snackbar>

    <!-- Title -->
     <v-card elevation="20">
    <v-card-title class="bg-black text-white font-weight-bold">
      Sale History
    </v-card-title>
    <v-divider></v-divider>

    <!-- Sale History Table -->
     
      <v-card-text>
    <v-data-table-server
      :loading="loading"
      @update:options="loadSaleHistory"
      :items-length="recordsTotal"
      :headers="headers"
      v-model:items-per-page="pagination.itemsPerPage"
      :items-per-page-options="pagination.itemsPerPageOptions"
      v-model:sort-by="pagination.sortBy"
      :items="items"
      v-model:page="pagination.page"
    >
      <template #item.item_per_price="{ item }">
        ${{ Number(item.item_per_price).toLocaleString() }}
      </template>

      <template #item.total_amount="{ item }">
        ${{ Number(item.total_amount).toLocaleString() }}
      </template>

      <template #item.item_name="{ item }">
        {{ item.item?.name || 'N/A' }}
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
import saleHistoryService from "@/services/sale_history.service";
import UnauthorizeDialog from '../Common/UnauthorizeDialog.vue'
import saleService from '@/services/sale.service';
import constants from '@/utils/constants'; // constants.UnauthorizeMsg သုံးရန်
import ConfirmDialog from '@/view/Common/ConfirmDialog.vue'

const items = ref([]);
const recordsTotal = ref(0);
const loading = ref(false);
const snackbar = ref(false);
const text = ref('');
const color = ref('red');
const unauthorizeRef = ref();

const headers = [
  // { title: 'Sale ID', key: 'sale_id' },
  { title: 'Item Name', key: 'item_name' },
  { title: 'Quantity', key: 'item_count' },
  { title: 'Price', key: 'item_per_price' },
  { title: 'Total', key: 'total_amount' }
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

const loadSaleHistory = async (options) => {
  if (options) {
    pagination.value.page = options.page;
    pagination.value.itemsPerPage = options.itemsPerPage;
    pagination.value.sortBy = options.sortBy;
  }

  loading.value = true;
  try {
    const res = await saleHistoryService.GetAll(pagination.value);
    items.value = res.data.data.map(row => ({
      ...row,
      item_name: row.item?.name || 'N/A'
    }));
    recordsTotal.value = res.data.total;
  } catch (err) {
    if (err.message === constants.UnauthorizeMsg || err.response?.status === 401) {
      unauthorizeRef.value.OpenDialog();
    } else {
      text.value = err.message || 'Failed to load sale history';
      snackbar.value = true;
    }
  } finally {
    loading.value = false;
  }
};


function ConfirmDelete() {
  // သင့် logic ထည့်ပါ (ဥပမာ: row delete, reset, etc)
}


onMounted(() => loadSaleHistory());
</script>
