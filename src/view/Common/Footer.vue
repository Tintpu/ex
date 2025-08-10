<template >
    <v-bottom-navigation :elevation="15" class="d-flex align-center bg-grey">
        <p> &copy; {{ date }}, Internship Training, NY</p>
    </v-bottom-navigation>
</template>
<script setup>
var date = new Date().getFullYear();
</script>

