<template>

    <v-card height="100%" class="d-flex align-center justify-center">

        <v-snackbar v-model="snackbar" :color="color" location="top right" timeout="2000">
            {{ text }}
            <template v-slot:actions>
                <v-icon v-on:click="snackbar = !snackbar">mdi-close</v-icon>
            </template>
            <!-- for error message when backend stop-->
        </v-snackbar>

        <v-card-text>
            <v-row class="justify-center">
                <v-col cols="4">
                    <v-card>
                        <v-card-text class="text-center">
                            <v-row class="justify-center">
                                <v-col cols="4">
                                    <v-img src="@/assets/logo.png" width="130"></v-img>

                                </v-col>
                            </v-row>
                            <p class="text-h6 font-weight-bold text-ptomary">Login</p>
                            <v-row class="justify-center mt-4">
                                <v-col cols="10">
                                    <v-text-field v-model="user.username" placeholder="Username" variant="outlined"
                                        density="compact" prepend-inner-icon="mdi-account"></v-text-field>
                                </v-col>
                            </v-row>



                            <v-row class="justify-center mt-4">
                                <v-col cols="10">
                                    <v-text-field v-model="user.password" prepend-inner-icon="mdi-lock"
                                        :type="showPassword ? 'text' : 'password'"
                                        :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                                        @click:append-inner="showPassword = !showPassword" variant="outlined"
                                        density="compact" placeholder="Password" required clearable
                                        @keypress.enter="Login"
                                        
                                        ></v-text-field>
                                </v-col>
                            </v-row>



                            <v-row class="justify-center mt-0">
                                <v-col cols="10">
                                    <v-btn @click="Login" class="mt-4" color="primary" block>Login</v-btn>
                                </v-col>
                            </v-row>




                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row>
        </v-card-text>
    </v-card>


</template>

<script setup>
import { useRouter } from 'vue-router'
import authService from '@/services/auth.service'
var router = useRouter()


var snackbar = ref(false)
var color = ref('')
var text = ref('')
var showPassword = ref(false)


var user = ref(
    {
        username: '',
        password: '',
    }
)

const Login = () => {
    // fetch('http://localhost:4000/api/auth/login', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(user.value),
    // }).then((res)=>res.json()).then((res) => {
    //     if (res.success) {
    //         // Handle successful login, e.g., redirect to dashboard
    //         router.push({ name: 'Home' })    //go to homes login
    //         snackbar.value = true

    //     } else {
    //         // Handle login error, e.g., show a snackbar with an error message
    //         snackbar.value = true
    //         color.value = 'red darken-2'
    //         text.value = res.message
    //     }
    // }).catch((error) => {
    //     // console.error('Login error:', error)
    //     snackbar.value = true
    //     color.value = 'red darken-2'
    //     text.value = 'An error occurred during login.'
    // }).finally(() => {

    // })  

    authService.Login(user.value).then((res) => {
        if (res.success) {
            router.push({ name: 'Home' })    //go to homes login

        } else {
            snackbar.value = true
            color.value = 'red darken-2'
            text.value = res.message
        }
    }).catch((err) => {
        text.value = err.message
        color.value = 'red darken-2'
        snackbar.value = true
    }).finally(() => {

    });


}


</script>