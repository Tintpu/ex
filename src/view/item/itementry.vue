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
                <router-link :to="{ name: 'ItemList' }">
                    <v-btn icon="mdi-arrow-left-circle" class="mr-2" size="small"></v-btn>
                </router-link>
                Item Entry
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text>
                <v-form v-model="isValid" @submit.prevent="Save">
                    <v-row class="mt-3">
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Item Name</p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field require :rules="nameRules" v-model="item.name" variant="outlined"
                                density="compact" @keypress.enter="Save"></v-text-field>
                        </v-col>
                                            
                    </v-row>




                    <v-row class="mt-3">
                    <v-col cols="2" class="text-right-mt-3">
                            <p>Category Name</p>
                        </v-col>
                        <v-col cols="4">
                            <v-autocomplete v-model="item.category_id" :items="categoryList"  
                            label="Selete Category" item-title="name" item-value="id" variant="outlined" density="compact" :rules="[v => !!v || 'Category is required']">

                            </v-autocomplete>
                        </v-col>
                        </v-row>



                        <v-row class="mt-3">
                    <v-col cols="2" class="text-right-mt-3">
                            <p>Category Name</p>
                        </v-col>
                        <v-col cols="4">
                            <v-number-input v-model="item.price" label="Price" variant="outlined" density="compact"
                            :rules="[v => !!v || 'Image URL is required']"></v-number-input>
                        </v-col>
                        </v-row>

                        

                        
                    <!-- <v-row>
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Category</p>
                        </v-col>
                        <v-col cols="4">
                            <v-select v-model="item.category_id" :items="categories" item-title="name" item-value="id"
                                label="Select Category" variant="outlined" density="compact"
                                :rules="[v => !!v || 'Category is required']"></v-select>
                        </v-col>
                    </v-row> -->
                    
                    <!-- <v-row>
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Price</p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field v-model="item.price" type="number" label="Price" prefix="$" variant="outlined"
                                density="compact" :rules="[v => v > 0 || 'Price is required']"></v-text-field>
                        </v-col>
                    </v-row> -->




                    <v-row class="mt-n6">
                        <v-col cols="6" class="text-right">
                            <v-btn type="button" size="small" color="warning" class="mr-2"
                                @click="onCancel">Cancel</v-btn>
                            <v-btn type="submit" size="small" color="primary">Save</v-btn>
                        </v-col>
                    </v-row>
                </v-form>
            </v-card-text>
        </v-card>
    </v-col>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import itemService from '@/services/item.service'


const route = useRoute()
const router = useRouter()

var isValid = ref(false)
var snackbar = ref(false)
var color = ref('')
var text = ref('')
var categoryList=ref([])
const nameRules = [(v) => !!v || 'Name is required']

const onCancel = () => {
    router.push({ name: 'ItemList' })
}

var categories = ref([])

var item = ref({
    id: 0,
    name: '',
    category_id: null,
    image: '',
    price: null, // add price field
})

const Save = () => {
    if (isValid.value) {
        // fetch('http://localhost:4000/api/item', {           //formsave
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(item.value)
        // }).then((res) => res.json()).then((res) => {
        //     color.value = res.success ? 'success' : 'red darken-2'
        //     text.value = res.message
        //     snackbar.value = true
        // })


            itemService.Save(item.value).then((res) => {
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
    // fetch(`http://localhost:4000/api/item/getbyid?id=${id}`, {
    //     method: "GET",
    //     headers: {
    //         "Content-Type": "application/json",
    //     },
    // })
    //     .then((res) => res.json()).then((res) => {
    //         console.log(res)
    //         item.value = res
    //     }).catch((err) => {
    //         text.value = err.message
    //         color.value = 'red darken-2'
    //     });


        itemService.GetById(id).then((res) => {
        item.value = res.data
    }).catch((err) => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    }).finally(() => {
        
    });


}





const GetCategoryList = () => {
    // fetch('http://localhost:4000/api/dropdown/get_category_list',{
    //     method: 'GET',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     }
    // })        .then(res => res.json())
    //     .then(res => {
    //         categoryList.value=res
    //     })
    //     .catch(err => {
    //         text.value = err.message
    //         color.value = 'red darken-2'
    //         snackbar.value = true
    //     });

    itemService.GetCategoryList().then((res) => {
        categoryList.value = res.data
    }).catch((err) => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    });






    
}




const fetchCategories = () => {
    // fetch('http://localhost:4000/api/category')
    //     .then(res => res.json())
    //     .then(res => {
    //         categories.value = res.data || []
    //     })


    itemService.fetchCategories().then(res => {
        categories.value = res.data || []
    }).catch(err => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    });
}




onMounted(() => {
    GetCategoryList()
    fetchCategories()
    var id = route.query.id ? route.query.id : 0
    if (id > 0) {
        GetById(id)
    }
})


</script>