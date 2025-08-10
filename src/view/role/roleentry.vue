<template>
    <!-- for error message when backend stop-->
    <v-snackbar v-model="snackbar" :color="color" location="top right" timeout="2000">
        {{ text }}
        <template v-slot:actions>
            <v-icon v-on:click="snackbar = !snackbar">mdi-close</v-icon>
        </template>
        <!-- for error message when backend stop-->
    </v-snackbar>
    <v-col cols="12">
        <v-card>
            <v-card-title class="bg-black">

                <router-link :to="{ name: 'RoleList' }">
                    <v-btn icon="mdi-arrow-left-circle" class="mr-2" size="small"></v-btn>
                </router-link>
                Role Entry
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text>
                <v-form v-model="isValid" @submit.prevent="Save">
                    <v-row class="mt-3">
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Role Name</p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field require :rules="nameRules" v-model="role.name" variant="outlined"
                                density="compact" @keypress.enter="Save"></v-text-field>
                        </v-col>
                    </v-row>
                    <v-row class="mt-n6">
                        <v-col cols="6" class="text-right">
                            <v-btn type="button" size="small" color="warning" class="mr-2" @click="onCancel">Cancel</v-btn>
                            <v-btn type="submit" size="small" color="primary">Save</v-btn>
                        </v-col>
                    </v-row>
                </v-form>
            </v-card-text>
        </v-card>
    </v-col>
</template>

<script setup>
import { useRoute,useRouter } from 'vue-router'
import roleService from '@/services/role.service'

const route = useRoute()
const router = useRouter()

var isValid = ref(false)
var snackbar = ref(false)
var color = ref('')
var text = ref('')
const nameRules = [(v) => !!v || 'Name is required']


const onCancel = () => {
    router.push({ name: 'RoleList' })
}

var role = ref({
    id: 0,
    name: '',
    image: '',
})

const Save = () => {
    if (isValid.value) {
        // fetch('http://localhost:4000/api/role', {           //formsave
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(role.value)
        // }).then((res) => res.json()).then((res) => {
        //     color.value = res.success ? 'success' : 'red darken-2'
        //     text.value = res.message
        //     snackbar.value = true
        // })

            roleService.Save(role.value).then((res) => {
            color.value = res.data.success ? 'success' : 'red darken-2'
            text.value = res.data.message
            snackbar.value = true
            
        }).catch((err) => {
            text.value = err.message
            color.value = 'red darken-2'
            snackbar.value = true
        }).finally(() => {
            
        });

    }
}





const GetById = (id) => {
    // fetch(`http://localhost:4000/api/role/getbyid?id=${id}`, {
    //     method: "GET",
    //     headers: {
    //         "Content-Type": "application/json",
    //     },
    // })
    //     .then((res) => res.json())
    //     .then((res) => {
    //         console.log(res)
    //         role.value = res
    //     }).catch((err) => {
    //         text.value = err.message
    //         color.value = 'red darken-2'
    //     });


    roleService.GetById(id).then((res) => {
        role.value = res.data
    }).catch((err) => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    }).finally(() => {
        
    });
}


onMounted(() => {
    var id = route.query.id ? route.query.id : 0
    if (id > 0) {
        GetById(id)
    }
})


</script>
