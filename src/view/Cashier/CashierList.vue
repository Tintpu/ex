<template>
  <v-row>
    <!-- Left: Category and Items -->
    <v-col cols="8" class="pl-4">
      <!-- Category Section -->
      <v-row>
        <v-col cols="12">
          <p class="text-h6 text-primary font-weight-bold">Category</p>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="2" v-for="item in categoryList" :key="item.id">
          <v-card class="d-flex align-center rounded-xl" :elevation="10" @click="ChangeSelectedId(item.id)"
            :color="item.id == selectedCategoryId ? 'primary' : ''">

            <v-card-text>
              <v-row class="justify-center">
                <v-col cols="6" class="text-center">
                  <v-img src="../../assets/logo.png" width="80" contain></v-img>
                </v-col>
              </v-row>
              <v-row class="justify-center">
                <v-col class="text-center">
                  <p class="text-h6 font-weight-bold">{{ item.name }}</p>
                </v-col>
              </v-row>
            </v-card-text>
            
          </v-card>
        </v-col>
      </v-row>

      <!-- Items -->
      <v-row>
        <v-col cols="12">
          <p class="text-h6 text-primary font-weight-bold">Choose Item</p>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="3" v-for="item in itemList" :key="item.id">
          <v-card class="d-flex align-center rounded-xl" :elevation="10">
            <v-card-text>
              <v-row class="justify-center">
                <v-col cols="6" class="text-right">
                  <v-img src="../../assets/logo.png" width="80" contain></v-img>
                </v-col>
              </v-row>
              <v-row class="justify-center">
                <v-col class="text-center">
                  <p class="text-subtitle-1 font-weight-bold">{{ item.name }}</p>
                </v-col>
              </v-row>
              <v-row class="justify-center">
                <v-col cols="8" class="text-start">
                  <p class="font-weight-bold">{{ item.price }}</p>
                </v-col>
                <v-col cols="4" class="text-center">
                  <v-icon color="primary" @click="OpenCart(item)">mdi-cart</v-icon>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <!-- Cart Dialog -->
      <CartDialog ref="cartRef" @add-to-cart="AddToCart" />
    </v-col>

    <!-- Right: Receipt -->
    <v-col cols="4">
      <v-col cols="12" class="text-h6 font-weight-bold mb-2 text-center bg-orange">Receipt</v-col>
      <v-card class="pa-4 text-center" elevation="2">
        <div class="mt-n2">
          <div class="font-weight-bold">POS Shopping</div>
          <div>Address</div>
          <div class="mb-4">09xxxxxxxx</div>
        </div>
        <v-divider></v-divider>

        <v-row class="font-weight-bold">
          <v-col cols="4" class="text-left">Name</v-col>
          <v-col cols="4" class="text-center">QTY</v-col>
          <v-col cols="4" class="text-right">Price</v-col>
        </v-row>
        <v-divider></v-divider>

        <!-- Cart Items -->



        <div v-for="item in cart" :key="item.id">
          <v-row>
            <v-col cols="4" class="text-left">{{ item.name }}</v-col>
            <v-col cols="4" class="text-left pa-0">
              <v-row align="center" justify="center" no-gutters>
                <v-col cols="3" class="pa-0 text-center">
                  <v-btn icon small @click="decrease(item)" variant="plain">
                    <v-icon color="error" size="20">mdi-minus</v-icon>
                  </v-btn>
                </v-col>
                <v-col cols="6" class="pa-0 text-center" style="line-height: 40px;">
                  <span class="font-weight-bold">{{ item.qty }}</span>
                </v-col>
                <v-col cols="3" class="pa-0 text-center">
                  <v-btn icon small @click="increase(item)" variant="plain">
                    <v-icon color="success" size="20">mdi-plus</v-icon>
                  </v-btn>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="4" class="text-right">{{ item.price * item.qty }}</v-col>
          </v-row>
        </div>

        <v-divider class="my-2"></v-divider>

        <!-- Total -->
        <v-row>
          <v-col cols="8" class="font-weight-bold text-left">Total</v-col>
          <v-col cols="4" class="font-weight-bold text-right">{{ total }}</v-col>
        </v-row>

        <v-divider class="my-2"></v-divider>
        <div class="text-center font-weight-bold mb-2">Thank You</div>
        <v-row>
          <v-col cols="6">
            <v-btn color="primary" block @click="CancelCart">Cancel</v-btn>
          </v-col>
          <v-col cols="6">
            <v-btn color="orange" block @click="SaveReceipt">RECEIPT</v-btn>
          </v-col>
        </v-row>
      </v-card>
    </v-col>

    <router-view></router-view>
    <ConfirmDialog ref="confirmRef"/>
    <UnauthorizeDialog ref="unauthorizeRef" />
    
  </v-row>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import dropdownService from "@/services/dropdown.service";
import CartDialog from "./CartDialog.vue";
import saleService from "@/services/sale.service";
import saleHistoryService from "@/services/sale_history.service";
import { useRouter } from 'vue-router';
import ConfirmDialog from '@/view/Common/ConfirmDialog.vue'
import UnauthorizeDialog from '../Common/UnauthorizeDialog.vue'
import constants from '@/utils/constants'

const router = useRouter();

const categoryList = ref([]);
const selectedCategoryId = ref(null);
const itemList = ref([]);

const cartRef = ref();
const cart = ref([]);
const unauthorizeRef = ref();
const total = computed(() =>
  cart.value.reduce((sum, item) => sum + item.price * item.qty, 0)
);

const GetCategoryList = () => {
  dropdownService.GetCategoryList()
    .then((res) => {
      categoryList.value = [{ id: null, name: 'All', image: null, deleted: false }, ...res.data];
    })
    .catch((err) => console.error(err));
};

const GetItemList = () => {
  dropdownService.GetItemListByCategoryId(selectedCategoryId.value)
    .then((res) => {
      itemList.value = res.data;
    })
    .catch((err) => {
      console.error(err);
    });
};

const ChangeSelectedId = (id) => {
  selectedCategoryId.value = id;
  GetItemList();
};

const OpenCart = (item) => {
  cartRef.value.OpenDialog(item);
};

const AddToCart = (item) => {
  const existing = cart.value.find(i => i.id === item.id);
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.value.push({ ...item });
  }
};

const increase = (item) => item.qty++;
const decrease = (item) => {
  if (item.qty > 1) item.qty--;
  else cart.value = cart.value.filter(i => i.id !== item.id);
};

const SaveReceipt = async () => {
  if (cart.value.length === 0) {
    // item မရှိရင် ဘာမှမလုပ်ပါနဲ့ (alert မထုတ်ပါနဲ့)
    return;
  }

  const invalidItem = cart.value.find(item => !item.name || !item.price);
  if (invalidItem) {
    alert('Please select item name and price for all items before saving receipt.');
    return;
  }

  const totalItems = cart.value.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = total.value;

  // item မရှိရင် alert မထုတ်ပါနဲ့
  // if (totalAmount === 0) {
  //   alert('Have not item!');
  //   return;
  // }


  // const saleDate = new Date().toISOString().slice(0, 10);
   // Myanmar Time (UTC+6:30) ISO string
const now = new Date();
// Myanmar Time (UTC+6:30)
const mmTime = new Date(now.getTime() + (6.5 * 60 * 60 * 1000));

// ISO string ကို အစိတ်အပိုင်းခွဲပြီး +06:30 နဲ့ချိတ်ပါ
const pad = n => n.toString().padStart(2, '0');
const year = mmTime.getFullYear();
const month = pad(mmTime.getMonth() + 1);
const day = pad(mmTime.getDate());
const hour = pad(mmTime.getHours());
const min = pad(mmTime.getMinutes());
const sec = pad(mmTime.getSeconds());
const ms = mmTime.getMilliseconds().toString().padStart(3, '0');

const saleDate = `${year}-${month}-${day}T${hour}:${min}:${sec}.${ms}+06:30`;
console.log(saleDate); // ဥပမာ 2025-07-21T15:56:12.843+06:30

  const payload = {
    total_items: totalItems,
    total_amount: totalAmount,
    sale_date: saleDate
  };

  try {
  // tbl_sale ထဲသွင်းရန်
  const res = await saleService.Create(payload);
  // ဒီမှာ success ကိုသာစစ်ပါ
  if (res.data && res.data.success && res.data.sale_id) {
    // tbl_sale_history ထဲသွင်းရန်
    const sale_id = res.data.sale_id;
    const saleHistoryArr = cart.value.map(item => ({
      sale_id,
      item_id: item.id,
      item_count: item.qty,
      item_per_price: item.price,
      total_amount: item.qty * item.price
    }));
    await saleHistoryService.CreateMany(saleHistoryArr);
    alert('Receipt saved successfully!');
    cart.value = [];
  } else {
    // success မဟုတ်ရင် (Unauthorized အပါအဝင်) error ပြပါ
    // Unauthorized check
      if (res.data?.message === 'Unauthorized') {
        unauthorizeRef.value.OpenDialog();
      } else {
        // Error handling
  console.error('Sale create error:', res.data);
  alert('Error: ' + (res.data?.message || res.data?.error || 'Failed to save sale.'));
  return;
      }
      return;
    }
  } catch (err) {
    // Unauthorized check
    if (err.response?.status === 401 || err.response?.status === 403 || err.response?.data?.message === 'Unauthorized') {
      unauthorizeRef.value.OpenDialog();
    } else {
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
    return;
  }
};


const CancelCart = () => {
  cart.value = [];
};

function ConfirmDelete() {
  cart.value = [];
}

onMounted(() => {
  GetCategoryList();
  GetItemList();
});
</script>

<!-- This file is renamed and now represents: CashierList.vue -->