import React,{createContext,useContext,useEffect,useState} from 'react';
import {load,save,change,authenticate,SESSION,KEY} from './store.js';
import {seed} from './seed.js';
const Context=createContext(null);
export const useLMS=()=>useContext(Context);
export function LMSProvider({children}){const [db,setDb]=useState(()=>load()),[session,setSession]=useState(()=>localStorage.getItem(SESSION)),[dark,setDark]=useState(()=>localStorage.getItem('learnsphere.theme')==='dark'),[toast,setToast]=useState(null);const user=db.users.find(u=>u.id===session);
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);localStorage.setItem('learnsphere.theme',dark?'dark':'light');},[dark]);useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(null),4000);return()=>clearTimeout(timer)},[toast]);
 function commit(next){save(next);setDb(next)}function signIn(id){localStorage.setItem(SESSION,id);setSession(id)}function logout(){localStorage.removeItem(SESSION);setSession(null)}
 function login(email,password){const u=authenticate(db,email,password);if(!u)throw new Error('Invalid email or password.');signIn(u.id);return u;}
 function act(action,p={},message){try{const {db:next,result}=change(db,session,action,p);commit(next);if(action==='register')signIn(result.id);if(message)setToast({message});return {ok:true,result};}catch(e){setToast({message:e.message,error:true});return {ok:false,error:e.message};}}
 function reset(){if(!window.confirm('Reset all demo data and sign out? Your changes will be lost.'))return;try{commit(seed());logout();setToast({message:'Demo data reset.'});}catch(e){setToast({message:e.message,error:true});}}
 return <Context.Provider value={{db,user,login,logout,act,reset,dark,toggleDark:()=>setDark(x=>!x),toast,dismissToast:()=>setToast(null)}}>{children}</Context.Provider>}
