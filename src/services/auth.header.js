

class AuthHeader{
    GetToken() {
        var user = localStorage.getItem('pos_user');
        if(user){
            var data=JSON.parse(user);
            return `Bearer ${data.token}`;
        }else{
            return null;
        }
    }

}


export default new AuthHeader;
