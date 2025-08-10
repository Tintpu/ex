

// import { head } from "node_modules/axios/index.cjs";
// import { a } from "node_modules/unplugin-vue-router/dist/types-CTGkmk9e";
import api from "./api";
import AuthHeader from "./auth.header";

class UserService{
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
            role_id:param.search.role_id ? param.search.role_id:'',

        }
    }
    console.log(config);
        return api.get(`/user`, config);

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
        return api.get(`/user/getbyid`, config );

    }
    Save(data){
        let config={
            headers:{
                'Content-Type':'application/json',
            },
        }
        return api.post(`/user`, data, config) 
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
        return api.delete(`/user/delete`, config);
    }

    GetRoleList(){
            let config={
                headers:{
                    'Content-Type':'application/json',
                }
            }
            return api.get(`/dropdown/get_role_list`, config);
        }

}


export default new UserService();