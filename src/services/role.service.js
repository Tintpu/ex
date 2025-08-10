

// import { head } from "node_modules/axios/index.cjs";
// import { a } from "node_modules/unplugin-vue-router/dist/types-CTGkmk9e";
import api from "./api";
import AuthHeader from "./auth.header";

class RoleService{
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

        }
    }
    console.log(config);
        return api.get(`/role`, config);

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
        return api.get(`/role/getbyid`, config );

    }
    Save(data){
        let config={
            headers:{
                'Content-Type':'application/json',
            },
        }
        return api.post(`/role`, data, config) 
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
        return api.delete(`/role/delete`, config);
    }

}


export default new RoleService();