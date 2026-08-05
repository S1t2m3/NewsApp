import React,{useState,useEffect} from 'react'
import { useNewsContext } from '../context/NewsContext';

function NotificationSidebar({isOpen}) {
  const [topHeadlines,setTopHeadlines]=useState([]);
  const {fetchNews}=useNewsContext();

  useEffect(()=>{
    (async ()=>{
      const headlines=await fetchNews("/top-headlines?country=us");
      setTopHeadlines(headlines.articles)
    })();
  },[]);

  return (
    <div className={`
    fixed
    top-17
    right-0
    h-full
    w-80
    bg-base-100
    shadow-xl
    transition-all
    duration-300
    z-80
    ease-in-out
    overflow-y-auto h-full
    ${
      isOpen
        ? "translate-x-0 opacity-100"
        : "translate-x-full opacity-0"
    }
  `}>
      {
        topHeadlines.map((headline,index)=>{
          return <TopHeadline headline={headline} key={index}/>
        })
      }
    </div>
  )
}
const TopHeadline=({headline})=>{

  return(
    <div className="flex items-center gap-5 p-3 hover:bg-base-200 cursor-pointer rounded-lg transition-colors">
  <img
    src={headline?.urlToImage}
    alt={headline?.title}
    className="w-16 h-16 object-cover rounded-md shrink-0"
  />
  <div className="flex-1 overflow-hidden">
    <h2 className="font-semibold text-sm line-clamp-2">
     {headline?.title} 
    </h2>

    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
     {headline?.description}  
    </p>
  </div>
</div>
  )
}

export default NotificationSidebar