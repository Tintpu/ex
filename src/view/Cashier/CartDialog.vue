<template>
  <v-dialog v-model="dialog" width="25%">
    <v-card :elevation="10">
      <v-card-text>
        <!-- Logo -->
        <v-row class="justify-center">
          <v-col cols="6" class="text-center">
            <v-img src="../../assets/logo.png"></v-img>
          </v-col>
        </v-row>

        <!-- Name -->
        <v-row>
          <v-col cols="12" class="text-center">
            <p class="font-weight-bold">{{ item.name }}</p>
          </v-col>
        </v-row>

        <!-- Price -->
        <v-row>
          <v-col cols="12" class="text-center">
            <p class="font-weight-bold">{{ item.price }}</p>
          </v-col>
        </v-row>

        <!-- Quantity Selector -->
        <v-row justify="center">
          <v-col cols="12" class="d-flex justify-center">
            <div
              class="d-flex align-center"
              style="border: 1px solid #ddd; border-radius: 4px; width: 160px; height: 40px;"
            >
              <v-btn icon variant="plain" class="ma-0" style="min-width: 40px; height: 100%; border-right: 1px solid #ddd;" @click="decrease">
                <v-icon>mdi-minus</v-icon>
              </v-btn>

              <div class="text-center" style="flex: 1; font-weight: 500;">
                {{ quantity }}
              </div>

              <v-btn icon variant="plain" class="ma-0" style="min-width: 40px; height: 100%; border-left: 1px solid #ddd;" @click="increase">
                <v-icon>mdi-plus</v-icon>
              </v-btn>
            </div>
          </v-col>
        </v-row>

        <!-- Buttons -->
        <v-row class="justify-center">
          <v-col cols="5" class="text-center">
            <v-btn color="red" block @click="dialog = false">CANCEL</v-btn>
          </v-col>
          <v-col cols="5" class="text-center">
            <v-btn color="green" block @click="addToCart">ADD TO CART</v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref } from 'vue';

const emit = defineEmits(['add-to-cart']); // Declare event

const dialog = ref(false);
const item = ref({
  id: null,
  name: '',
  price: 0,
  image: '',
});
const quantity = ref(1);

// Increase/Decrease
const increase = () => quantity.value++;
const decrease = () => {
  if (quantity.value > 1) quantity.value--;
};

// Emit and Close
const addToCart = () => {
  const cartItem = {
    id: item.value.id,
    name: item.value.name,
    price: item.value.price,
    qty: quantity.value,
  };
  emit('add-to-cart', cartItem);
  dialog.value = false;
};

// Expose to parent
const OpenDialog = (data) => {
  item.value = data;
  quantity.value = 1;
  dialog.value = true;
};

defineExpose({ OpenDialog });
</script>
