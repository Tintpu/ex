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

                <router-link :to="{ name: 'CategoryList' }">
                    <v-btn icon="mdi-arrow-left-circle" class="mr-2" size="small"></v-btn>
                </router-link>
                Category Entry
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text>
                <v-form v-model="isValid" @submit.prevent="Save">
                    <v-row class="mt-3">
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Category Name</p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field require :rules="nameRules" v-model="category.name" variant="outlined"
                                density="compact" @keypress.enter="Save"></v-text-field>
                        </v-col>
                    </v-row>
                    <v-row class="mt-n6">
                        <v-col cols="6" class="text-right">
                            <v-btn type="button" size="small" color="warning" class="mr-2" @click="onCancel">Cancel</v-btn>
                            <v-btn type="submit" size="small" color="primary" >Save</v-btn>
                        </v-col>
                    </v-row>
                </v-form>
            </v-card-text>
        </v-card>
    </v-col>
</template>

<script setup>
import { useRoute,useRouter } from 'vue-router'
import categoryService from '@/services/category.service'


const route = useRoute()
const router = useRouter()

var isValid = ref(false)
var snackbar = ref(false)
var color = ref('')
var text = ref('')
const nameRules = [(v) => !!v || 'Name is required']


const onCancel = () => {
    router.push({ name: 'CategoryList' })
}

var category = ref({
    id: 0,
    name: '',
    image: '',
})

const Save = () => {
    if (isValid.value) {
        // fetch('http://localhost:4000/api/category', {           //formsave
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(category.value)
        // }).then((res) => res.json()).then((res) => {
        //     color.value = res.success ? 'success' : 'red darken-2'
        //     text.value = res.message
        //     snackbar.value = true
        // })

        categoryService.Save(category.value).then((res) => {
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
    // fetch(`http://localhost:4000/api/category/getbyid?id=${id}`, {
    //     method: "GET",
    //     headers: {
    //         "Content-Type": "application/json",
    //     },
    // })
    //     .then((res) => res.json())
    //     .then((res) => {
    //         console.log(res)
    //         category.value = res
    //     }).catch((err) => {
    //         text.value = err.message
    //         color.value = 'red darken-2'
    //     });

    categoryService.GetById(id).then((res) => {
        category.value = res.data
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
