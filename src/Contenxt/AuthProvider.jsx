import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../utilities/firebase.init';
import { GoogleAuthProvider } from 'firebase/auth';




const AuthProvider = ({children }) => {
    


    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(false)

    const createUser = (email,passowrd) =>{
        setLoading(true)
    return createUserWithEmailAndPassword(auth,email,passowrd)
}

    const signInUser = (email,passowrd) =>{
        setLoading(true)
    return signInWithEmailAndPassword(auth,email,passowrd)
}

const logOut = () =>{
    return signOut(auth)
}

const googleProvider = new GoogleAuthProvider();
const signInWithGoogle = ()=>{
    return signInWithPopup(auth,googleProvider)
}

useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, currentUser =>{
        setUser(currentUser)
        console.log('currentUser',currentUser)
        if(currentUser){
            const loggedUser = {email: currentUser.email}
            fetch(`https://smart-deals-api-server-nu.vercel.app/getToken`,{
                method:'POST',
                headers:{
                    'content-type':'application/json'
                },
                body:JSON.stringify(loggedUser)
            })
            .then(res=>res.json())
            .then(data =>{
                console.log("after getting token",data.token)
                localStorage.setItem('token',data.token)
            })
        }
    })
    return ()=>{
        unsubscribe()
    }
    
},[])





const info = {
    createUser,
    user,
    setUser,
    loading,
    setLoading,
    signInUser,
    signInWithGoogle,
    logOut
}

    return (
       <AuthContext value={info}>
            {children}
       </AuthContext>
    );
};

export default AuthProvider;