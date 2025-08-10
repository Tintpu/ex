import api from "./api";
import AuthHeader from "./auth.header";

class SaleHistoryService {
    GetAll(param) {
        // Get all sale history in salehistorylist.vue
        let config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': AuthHeader.GetToken(),
            },
            params: {
                length: param.itemsPerPage,
                sortBy: param.sortBy[0] ? param.sortBy[0].key : 'id',
                sortOrder: param.sortBy[0] ? param.sortBy[0].order : 'desc',
                page: param.page,
                sale_date: param.search.sale_date ? param.search.sale_date : '',
                item_id: param.search.item_id ? param.search.item_id : '',
            }
        };
        console.log(config);
        return api.get(`/salehistory`, config);
    }

    GetById(id) {
        let config = {
            headers: {
                'Content-Type': 'application/json',
            },
            params: {
                id: id,
            }
        };
        return api.get(`/salehistory/getbyid`, config);
    }

    // GetItemList() {
    //     let config = {
    //         headers: {
    //             'Content-Type': 'application/json',
    //         }
    //     };
    //     return api.get(`/dropdown/get_item_list`, config);
    // }

 

    CreateMany(data) {
  return api.post('/salehistory', data, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': AuthHeader.GetToken(),
    }
  });
}

}

export default new SaleHistoryService();

