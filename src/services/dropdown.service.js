

import api from './api';
import authHeader from './auth.header';

class DropdownService {



    GetCategoryList() {
        let config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader.GetToken(),
            }
        }
        return api.get('/dropdown/get_category_list',config)  
    }





        GetItemListByCategoryId(id){
            let config={
                headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader.GetToken(),
            },
            params:{
                category_id:id ? id:0
            }
            }

           return api.get('/dropdown/get_item_list_by_category_id',config)
        }

}

export default new DropdownService();