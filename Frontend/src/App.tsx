import { useState } from "react"
import Navbar from "./components/Navbar"
import Dashboard from "./components/Dashboard"
import ChatView from "./components/ChatView"

export default function App() {

  const [page,setPage] = useState<"dashboard" | "chat">("dashboard")

  return (

    <div className="app-container">

      <Navbar/>

      <main className="main-stage">

        {page === "dashboard" && 
          <Dashboard startChat={()=>setPage("chat")} />
        }

        {page === "chat" &&
          <ChatView back={()=>setPage("dashboard")} />
        }

      </main>

    </div>

  )
}