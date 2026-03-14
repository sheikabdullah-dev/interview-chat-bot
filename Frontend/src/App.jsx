import { useState } from "react"
import Navbar from "./components/Navbar"
import Dashboard from "./components/Dashboard"
import ChatView from "./components/ChatView"

export default function App(){

  const [page,setPage] = useState("dashboard")

  return(

    <div style={{display:"flex",height:"100vh"}}>

      <Navbar/>

      <div style={{flex:1,padding:"20px"}}>

        {page==="dashboard" && 
          <Dashboard startChat={()=>setPage("chat")}/>
        }

        {page==="chat" && 
          <ChatView back={()=>setPage("dashboard")}/>
        }

      </div>

    </div>

  )
}