import React from 'react'
import Wrapper from './Wrapper'
import { useNewsContext } from '../context/NewsContext';

function Category({className}) {
    const {fetchNews,setNews}=useNewsContext();

    let categories=["business","entertainment","general","health","science","sports","technology"];

    const handleClick=async(category)=>{
        const data=await fetchNews(`/everything?q=${category}`);
        setNews(data.articles);
    }

  return (
    <div className={`${className}`}>
    <Wrapper>
        <div className={`max-w-full w-fit m-auto flex overflow-x-auto px-3 scrollbar-none gap-4`}>
            {
                categories.map((category)=>(
                    <button 
                    onClick={()=>handleClick(category)}
                    key={category} 
                    className="btn font-bold btn-soft btn-accent ">{category}</button>
                ))
            }
           
        </div>
    </Wrapper>
    </div>
  )
}

export default Category