import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import HomePage from './components/HomePage'
import CreatePost from './components/CreatePost'
import VolunteerDashboard from './components/VolunteerDashboard'
import UserProfile from './components/UserProfile'
import PostDetail from './components/PostDetail'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedPost, setSelectedPost] = useState(null)
  const [userMode, setUserMode] = useState('seeker') // 'seeker' or 'volunteer'

  const handleViewPost = (post) => {
    setSelectedPost(post)
    setCurrentPage('detail')
  }

  const handleBack = () => {
    setCurrentPage('home')
    setSelectedPost(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} userMode={userMode} setUserMode={setUserMode} />
      
      {currentPage === 'home' && <HomePage onViewPost={handleViewPost} userMode={userMode} />}
      {currentPage === 'create' && <CreatePost onBack={() => setCurrentPage('home')} />}
      {currentPage === 'volunteer' && <VolunteerDashboard />}
      {currentPage === 'profile' && <UserProfile />}
      {currentPage === 'detail' && <PostDetail post={selectedPost} onBack={handleBack} />}
    </div>
  )
}

export default App
