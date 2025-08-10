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
                <router-link :to="{ name: 'UserList' }">
                    <v-btn icon="mdi-arrow-left-circle" class="mr-2" size="small"></v-btn>
                </router-link>
                User Entry
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text>
                <v-form v-model="isValid" @submit.prevent="Save">
                    <v-row class="mt-3">
                        <v-col cols="2" class="text-right-mt-3">
                            <p>User Name<span class="text-red">*</span></p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field require :rules="nameRules" v-model="user.name" variant="outlined"
                                density="compact" @keypress.enter="Save"></v-text-field>
                        </v-col>

                    </v-row>




                    <v-row class="mt-3">
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Role<span class="text-red">*</span></p>
                        </v-col>
                        <v-col cols="4">
                            <v-autocomplete v-model="user.role_id" :items="roleList" label="Selete Role"
                                item-title="name" item-value="id" variant="outlined" density="compact"
                                :rules="[v => !!v || 'Role is required']">

                            </v-autocomplete>
                        </v-col>
                    </v-row>




                    <v-row class="mt-3">
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Email<span class="text-red">*</span></p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field v-model="user.email" :rules="emailRules" label="Email" variant="outlined"
                                density="compact"></v-text-field>
                        </v-col>
                    </v-row>



                    <v-row class="mt-3">
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Password</p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field :disabled="user.id>0" v-model="user.password" :rules="passwordRules" label="Password"
                                :type="showPassword ? `text` : `password`" variant="outlined" density="compact" 
                                :append-inner-icon="showPassword ? `mdi-eye` : `mdi-eye-off`" required clearable
                                @click:append-inner="showPassword = !showPassword"
                                
                                ></v-text-field>
                        </v-col>
                    </v-row>






                    <!-- <v-row>
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Role</p>
                        </v-col>
                        <v-col cols="4">
                            <v-select v-model="user.role_id" :items="categories" item-title="name" item-value="id"
                                label="Select Role" variant="outlined" density="compact"
                                :rules="[v => !!v || 'Role is required']"></v-select>
                        </v-col>
                    </v-row> -->

                    <!-- <v-row>
                        <v-col cols="2" class="text-right-mt-3">
                            <p>Price</p>
                        </v-col>
                        <v-col cols="4">
                            <v-text-field v-model="user.price" type="number" label="Price" prefix="$" variant="outlined"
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
import userService from '@/services/user.service'


const route = useRoute()
const router = useRouter()

var showPassword = ref(false)           //eye hide password
var isValid = ref(false)
var snackbar = ref(false)
var color = ref('')
var text = ref('')
var roleList = ref([])
const nameRules = [(v) => !!v || 'Name is required']

var categories = ref([])

const onCancel = () => {
    router.push({ name: 'UserList' })
}




const emailRules = [
    v => !!v || 'Email is required',
    v => /.+@.+\..+/.test(v) || 'Email must be valid'
]





const passwordRules = [
    v => !!v || 'Password is required',
    v => v.length >= 6 || 'Password must be at least 6 characters'
]




var user = ref({
    id: 0,
    name: '',
    role_id: null,
    image: '',
    email: '',
    password: '', // add price field
})




const Save = () => {
    if (isValid.value) {
        // fetch('http://localhost:4000/api/user', {           //formsave
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(user.value)
        // }).then((res) => res.json()).then((res) => {
        //     color.value = res.success ? 'success' : 'red darken-2'
        //     text.value = res.message
        //     snackbar.value = true
        // })


            userService.Save(user.value).then((res) => {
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
    // fetch(`http://localhost:4000/api/user/getbyid?id=${id}`, {
    //     method: "GET",
    //     headers: {
    //         "Content-Type": "application/json",
    //     },
    // })
    //     .then((res) => res.json()).then((res) => {
    //         console.log(res)
    //         user.value = res
    //     }).catch((err) => {
    //         text.value = err.message
    //         color.value = 'red darken-2'
    //     });



        userService.GetById(id).then((res) => {
        user.value = res.data
    }).catch((err) => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    }).finally(() => {
        
    });
}






const GetRoleList = () => {
    // fetch('http://localhost:4000/api/dropdown/get_role_list', {
    //     method: 'GET',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     }
    // }).then(res => res.json())
    //     .then(res => {
    //         roleList.value = res
    //     })
    //     .catch(err => {
    //         text.value = err.message
    //         color.value = 'red darken-2'
    //         snackbar.value = true
    //     });

    userService.GetRoleList().then(res => {
        roleList.value = res.data
    }).catch(err => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    });
}





const fetchCategories = () => {
    // fetch('http://localhost:4000/api/role')
    //     .then(res => res.json())
    //     .then(res => {
    //         categories.value = res.data || []
    //     })

    userService.fetchCategories().then(res => {
        categories.value = res.data || []
    }).catch(err => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    });
}





onMounted(() => {
    GetRoleList()
    fetchCategories()
    var id = route.query.id ? route.query.id : 0
    if (id > 0) {
        GetById(id)
    }
})


</script>