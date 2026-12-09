import { create } from "zustand";
import { axiosAPI } from "../lib/axios";

export const authState =create((set,get)=>({
    authUser: null,
    isLoggingIn: false,
    isSigningUp: false,
    isUpdating: false,
    isCheckingAuth: true,
    error:null,
    isVerifying: false,
    isLoggingOut: false,


 checkAuth :async() =>{
       set({
            isCheckingAuth: true,
           
        })
    try {
        // Keep isCheckingAuth true until the reply arrives, so protected routes don't bounce to /login on a direct link.
        const res = await axiosAPI.get('/user/check')
        set({
            isCheckingAuth: false,
            authUser: res.data,
        })
    } catch {
        // 401 just means nobody is logged in
        set({
            isCheckingAuth: false,
           authUser: null
        })
    }
    finally{
     
    }
    },

    signup: async(data) => {
        set({isSigningUp: true})
        try {
            const res = await axiosAPI.post('/user/signup',data)
            set({
                isSigningUp: false,
                authUser: res.data.user
            })
            return true;
        } catch (error) {
            set({
                isSigningUp: false,
                error: error.response?.data?.error || "Couldn't create the account. Try again."
            })
            return false;
        }
        finally{
            set({isSigningUp: false})
        }
    },
     login: async(data) => {
        set({isLoggingIn: true})
        try {
            await axiosAPI.post('/user/login',data)
            // The login reply has no fullName or userType, so load the full user the session cookie now points to.
            const me = await axiosAPI.get('/user/check')
            set({
                isLoggingIn: false,
                error: null,
                authUser: me.data
            })
            return true
        } catch (error) {
            set({
                isSigningUp: false,
                error: error.response?.data?.error || "Couldn't log in. Check your connection and try again."
            })
            return false
        }
        finally{
            set({isLoggingIn: false})
        }
    },

verifyy:async(data)=>{
    set({isVerifying: true})
    try {
        await axiosAPI.post('/user/verify',data)
        // Verifying also signs the user in (the backend sets the session cookie).
        let user = {...get().authUser, isVerified:true}
        try {
            user = (await axiosAPI.get('/user/check')).data
        } catch { /* keep the partial user */ }
        set({
            isVerifying: false,
            error: null,
            authUser: user
        })
        return true
    } catch (error) {
        set({
             error: error.response?.data?.error || "Couldn't verify the code. Try again."
        })
        return false
    }
    finally{
        set({
            isVerifying: false
        })
    }
},
logout: async()=>{
    set({isLoggingOut: false})
    try {
        const res = await axiosAPI.post('/user/logout')
        set({
            isLoggingOut: true,
            authUser: null
        })
    } catch (error) {
        
    }
}
    
}))
