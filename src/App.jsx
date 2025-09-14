import { Route, Routes } from "react-router-dom"
import Login from "./components/pages/Login"
import Feed from "./components/pages/Feed"
import Messages from "./components/pages/Messages"
import ChatBox from "./components/pages/ChatBox"
import Connection from "./components/pages/Connection"
import Discover from "./components/pages/Discover"
import Profile from "./components/pages/Profile"
import CreatePost from "./components/pages/CreatePost"
import { useUser } from "@clerk/clerk-react"
import Layout from "./components/pages/Layout"
import { Toaster } from "react-hot-toast"


function App() {

  const {user} = useUser()

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={ !user? <Login /> : <Layout />}>
          <Route index element={<Feed />} />
          <Route path="messages" element={<Messages />} />
          <Route path="messages/:userId" element={<ChatBox />} />
          <Route path="connections" element={<Connection />} />
          <Route path="discover" element={<Discover />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile/:profileId" element={<Profile />} />
          <Route path="create_post" element={<CreatePost />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
