import api from "./api";
import AuthHeader from "./auth.header";

class SaleService {
  GetAll(param) {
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
        sale_date: param.search.sale_date || '',
      }
    };
    return api.get(`/sale`, config);
  }


  // Save(data){
  //       let config = {
  //           headers : {
  //               'Content-Type':'application/json'
  //           }
  //       }
  //       return api.post('/sale',data,config)
  //      }

       
  Create(data) {
    return api.post('/sale', data, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': AuthHeader.GetToken(),
      }
    });
  }
}
export default new SaleService();



       
