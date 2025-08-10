<template>
  <v-app>
    <Appbar v-if="route.name != 'Login'" />
    <v-main>
    <router-view />
    </v-main>
    <Footer  v-if="route.name != 'Login'"/>
  </v-app>
</template>

<script setup>
  import Appbar from './view/Common/Appbar.vue';
  import Footer from './view/Common/Footer.vue';
  import {useRoute,useRouter} from 'vue-router'
  const route = useRoute()
  const router = useRouter()

  const CheckIsLogin = () => {
    const user = localStorage.getItem('pos_user')
    if (!user) {
      router.push({ name: 'Login' })
    }
  };
  



  onMounted(() => {
    CheckIsLogin()
  });

</script> 
