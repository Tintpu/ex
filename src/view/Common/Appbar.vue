<template>
  <Drawbar v-model="draw" />
  <v-app-bar :elevation="10" >
    <v-app-bar-nav-icon @click="draw = !draw"></v-app-bar-nav-icon>

    <v-app-bar-title>
      <span
        v-for="(char, index) in title.split('')"
        :key="index"
        :style="{ color: colors[index % colors.length] }"
      >
        {{ char }}
      </span>
    </v-app-bar-title>

    <v-spacer></v-spacer>
    <v-icon class="mr-4" @click="Logout" color="primary">mdi-logout-variant</v-icon>


  </v-app-bar>
</template>

<script setup>
import { ref } from 'vue'
import Drawbar from './Drawbar.vue'
import { useRouter } from 'vue-router'

const draw = ref(true)
const title = ref("POS")


var router = useRouter()
const Logout= () => {
    var user= localStorage.getItem('pos_user')
    if(user){
        localStorage.removeItem('pos_user')  //remove user from local storage
    }
    router.push({ name: 'Login' })
}




// Color cycle
const colors = ['red', 'green', 'blue']
</script>
