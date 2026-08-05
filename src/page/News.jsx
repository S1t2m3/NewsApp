import {useEffect, useState} from 'react'
import Wrapper from '../Components/Wrapper';
import { useNewsContext } from "../context/NewsContext"
import Loader from '../Components/Loader';

function News({className}) {
    const [page,setPage]=useState(1);
    const {news,setNews,fetchNews,loading}=useNewsContext();

    //loads data on initial render
    useEffect(()=>{
        (async ()=>{
            const data=await fetchNews(`/everything?q=india&page=${page}&pageSize=8`);
            setNews(data.articles);
        })();
    },[page]);

    if(loading) return <Loader className="m-auto w-fit py-20"/>
  return (
    <div>
    <Wrapper>
        <div className={`grid grid-cols-4 max-sm:grid-cols-2 max-md:grid-cols-3 gap-5 ${className}`}>
        {
            news.map((newsDetails,index)=>{
                return <NewsCard key={index} details={newsDetails}/>;
            })
        }
        </div>
    </Wrapper>
        <div className='flex justify-center gap-5'>
            <button 
            disabled={page===1}
            onClick={()=>setPage((prev)=>(prev-1))}
            className="btn btn-dash btn-warning font-bold">prev...</button>
            <button 
            onClick={()=>setPage((prev)=>prev+1)}
            className="btn btn-dash btn-warning font-bold">next...</button>
        </div>
    </div>
  )
}
const NewsCard=({details})=>{
    return(
    <div className="card bg-base-200 shadow-sm">
    <figure>
        <img
        className='aspect-video object-contain w-full'
        src={details?.urlToImage} />
    </figure>
    <div className="card-body">
        <h2 className="card-title line-clamp-2">{details?.title}</h2>
        <p className='line-clamp-3'>{details?.description}</p>
        <div className="card-actions justify-end mt-4">
        <button onClick={()=>window.open(details.url)} className="btn badge-outline">Read More</button>
        </div>
    </div>
</div>
    )
}

export default News