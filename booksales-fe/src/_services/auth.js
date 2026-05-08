import { API } from "../_api"

export const login = async({email, password}) => {
  try {
    const { data } = await API.post('/login', {email, password})
    return data
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const logout = async({token}) => {
  try {
    const { data } = await API.post('/logout', { token }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`
      }
    })
    localStorage.removeItem('accessToken')
    return data
  } catch (error) {
    console.log(error)
    throw error
    
  }
}

export const register = async (userData) => {
  try {
    const { data } = await API.post('/register', userData)
    return data
  } catch(error) {
    console.error(error)
    throw error
  }
}






export const useDecodeToken = (token) => {
  if (!token || token === "undefined") {
    return { success: false, message: "No Token", data: null };
  }

  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    const decoded = JSON.parse(jsonPayload);
    const isExpired = decoded.exp * 1000 < Date.now();

    return {
      success: !isExpired,
      message: isExpired ? "Token Expired" : "Token Valid",
      data: decoded
    };
  } catch (error) {
      return { success: false, 
      message: "Invalid Token Format", 
      data: null };
  }
}