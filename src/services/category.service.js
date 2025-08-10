

// import { head } from "node_modules/axios/index.cjs";
// import { a } from "node_modules/unplugin-vue-router/dist/types-CTGkmk9e";
import api from "./api";
import AuthHeader from "./auth.header";

class CategoryService{
    GetAll(param){         
                //Get All Categories in category list.uve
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

        }
    }
    console.log(config);
        return api.get(`/category`, config);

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
        return api.get(`/category/excel`, config);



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
    return api.get(`/category/word`, config);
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
        return api.get(`/category/getbyid`, config );

    }
    Save(data){
        let config={
            headers:{
                'Content-Type':'application/json',
            },
        }
        return api.post(`/category`, data, config) 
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
        return api.delete(`/category/delete`, config);
    }

}


export default new CategoryService();