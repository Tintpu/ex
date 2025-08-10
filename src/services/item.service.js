

// import { head } from "node_modules/axios/index.cjs";
// import { a } from "node_modules/unplugin-vue-router/dist/types-CTGkmk9e";
import api from "./api";
import AuthHeader from "./auth.header";

class ItemService{
    GetAll(param){         
                //Get All Categories in role list.uve
        let config={
            headers:{
                'Content-Type':'application/json',
                'Authorization': AuthHeader.GetToken(),
            },

            params:{
            length:param.itemsPerPage,
            sortBy:param.sortBy[0] ? param.sortBy[0].key:'id',
            sortOrder:param.sortBy[0] ? param.sortBy[0].order:'desc',
            page:param.page,
            name:param.search.name ? param.search.name:'',
            category_id:param.search.category_id ? param.search.category_id:'',

        }
    }
    console.log(config);
        return api.get(`/item`, config);

    }


    ExportExcel(param){         
                    //Get All Categories in category list.uve
            let config={
                headers:{
                    'Content-Type':'application/json',
                    'Authorization': AuthHeader.GetToken(),
                },
    
                params:{
                length:-1,
                sortBy:param.sortBy[0] ? param.sortBy[0].key:'id',
                sortOrder:param.sortBy[0] ? param.sortBy[0].order:'desc',
                page:1,
                name:param.search.name ? param.search.name:'',
    
            },
            responseType: 'blob' // Set response type to blob for file download
        }
        console.log(config);
            return api.get(`/item/excel`, config);
    
    
    
    }
    
    
    
    ExportWord(param) {
        let config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': AuthHeader.GetToken(),
            },
            params: {
                length: -1,
                sortBy: param.sortBy[0] ? param.sortBy[0].key : 'id',
                sortOrder: param.sortBy[0] ? param.sortBy[0].order : 'desc',
                page: 1,
                name: param.search.name ? param.search.name : '',
            },
            responseType: 'blob' // Set response type to blob for file download
        };
        console.log(config);
        return api.get(`/item/word`, config);
    }


    GetById(id){
        let config={
            headers:{
                'Content-Type':'application/json',
            },
            params:{
                id:id,
            }
        }
        return api.get(`/item/getbyid`, config );

    }
    Save(data){
        let config={
            headers:{
                'Content-Type':'application/json',
            },
        }
        return api.post(`/item`, data, config) 
    }


    Delete(id){
        let config={
            headers:{
                'Content-Type':'application/json',
            },
            params:{
                id:id,
            }
        }
        return api.delete(`/item/delete`, config);
    }


    GetCategoryList(){
        let config={
            headers:{
                'Content-Type':'application/json',
            }
        }
        return api.get(`/dropdown/get_category_list`, config);
    }

}


export default new ItemService();