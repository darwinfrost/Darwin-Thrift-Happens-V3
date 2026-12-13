import Cookies from "js-cookie";

export default function gethAuthHeader(){
    const token = Cookies.get("jwt-authentication")
    return{
        headers: {Authorization: `Bearer ${token}`}
    }
}