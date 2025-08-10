

<template>
    
    <v-dialog v-model="dialog" width="17%" persistent>
        <v-toolbar color="red darken-2">
            <v-toolbar-title class="text-h6 ">Unauthorized</v-toolbar-title>
        
        </v-toolbar>

        <v-card rounded="0">
            <v-card-text>
                <v-row>
                    <v-col cols="12" class="align-center">Login Required</v-col>
                </v-row>

                <v-row class="justify-center">
                    <v-col cols="12">
                       <v-btn size="small" color="primary" @click="dialog = false" class="mr-4">Cancel</v-btn>
<v-btn size="small" @click="GoLogin" color="warning">Go Back Login</v-btn>
                    </v-col>
                </v-row>

            </v-card-text>
        </v-card>

    </v-dialog>

</template>


<script setup>

import { useRouter } from 'vue-router';
const router = useRouter();


var dialog = ref(false)
const OpenDialog = () => {
    dialog.value = true;
}
const GoLogin = () => {
    var user= localStorage.getItem('pos_user')
    if(user){
        localStorage.removeItem('pos_uer')  //remove user from local storage
    }
    router.push({ name: 'Login' })
}
defineExpose({
    OpenDialog
})

</script>