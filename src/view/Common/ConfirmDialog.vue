
 
<template>
    <v-dialog v-model="model" persistent width="30%">
        <v-toolbar color="warning">
            <v-toolbar-title>
                    {{ title }}
            </v-toolbar-title>
        </v-toolbar>

        <v-card>
            <v-card-text>{{ message }}</v-card-text>
            <v-card-actions>
                <v-spacer> </v-spacer>
                <v-btn color="primary" @click="okClick" >OK</v-btn>
                <v-btn color="warning" @click="CancelClick">Cancel</v-btn>
            </v-card-actions>
        </v-card>

    </v-dialog>
</template>

<script setup>


    var emit = defineEmits(['confirm'])
    var model =ref(false)
    var title =ref('')
    var message =ref('')
    const OpenDialog =(titleText, messageText)=>{
        title.value=titleText
        message.value=messageText
        model.value=true                //defomeExpose open
    }

    const okClick=()=>{
        emit('confirm',true)
        model.value= false
    }
    const CancelClick=()=>{
        emit('confirm',false)
        model.value= false
    }
    
    defineExpose({          //child in use
        OpenDialog
    })

</script>