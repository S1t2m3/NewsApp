import { useContext, useState } from "react";
import { createContext } from "react";
import api from '../config/axios'

//creating context 
const NewsContext=createContext();
//providing context
const NewsContextProvider=({children})=>{
    //state to store news
    const [news,setNews]=useState([]);
    //loader
    const [loading,setLoading]=useState(false);
    //to fetch data
     const fetchNews=async (url)=>{
        setLoading(true);
        try{
            const response=await api.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`);
            setLoading(false);
            return response.data;
        }
        catch(error){
            console.log(error);
            setLoading(false);
        }
    }
    //value to share to components
    const value={
        news,
        setNews,
        fetchNews,
        loading
    };

    return (
        <NewsContext.Provider value={value}>
            {children}
        </NewsContext.Provider>
    )
}
//using context
const useNewsContext=()=>{
    return useContext(NewsContext);
}

export {NewsContextProvider,useNewsContext};