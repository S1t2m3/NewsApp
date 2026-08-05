import Navbar from "./Components/Navbar"
import Category from "./Components/Category"
import News from "./page/News"
import Footer from "./Components/Footer"
import { useNewsContext } from "./context/NewsContext"
import NotificationSidebar from "./Components/NotificationSidebar"
import { useState } from "react"

function App() {
    const [isOpen,setIsOpen]=useState(false);
   
    return (
        <>
        <Navbar className="sticky top-0 z-20"  
        isOpen={isOpen}
        setIsOpen={setIsOpen}/>
        <Category className="py-10 sticky top-7 z-10 bg-base-100"/>
        <News className="pb-10"/>
        <Footer/> 
        <NotificationSidebar  isOpen={isOpen}/>
        </>
     
        
    )
}

export default App
