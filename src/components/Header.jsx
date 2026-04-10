import { Heart, Plus, BarChart3, User, MapPin, Menu } from 'lucide-react'
import { useState } from 'react'

export default function Header({ currentPage, setCurrentPage, userMode, setUserMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', page: 'home', icon: MapPin },
    { label: 'Post Help', page: 'create', icon: Plus },
    { label: 'Volunteer', page: 'volunteer', icon: BarChart3 },
    { label: 'Profile', page: 'profile', icon: User },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <span className="font-bold text-xl text-gray-900 hidden sm:inline">RealMessage</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.page}
                  onClick={() => setCurrentPage(item.page)}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    currentPage === item.page
                      ? 'bg-blue-100 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* User Mode Toggle & Mobile Menu */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUserMode('seeker')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  userMode === 'seeker'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                Seeker
              </button>
              <button
                onClick={() => setUserMode('volunteer')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  userMode === 'volunteer'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                Helper
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.page}
                  onClick={() => {
                    setCurrentPage(item.page)
                    setMobileMenuOpen(false)
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    currentPage === item.page
                      ? 'bg-blue-100 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              )
            })}
            <div className="px-4 py-2 flex gap-2">
              <button
                onClick={() => setUserMode('seeker')}
                className={`flex-1 px-3 py-1 rounded text-sm font-medium transition-colors ${
                  userMode === 'seeker'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                Seeker
              </button>
              <button
                onClick={() => setUserMode('volunteer')}
                className={`flex-1 px-3 py-1 rounded text-sm font-medium transition-colors ${
                  userMode === 'volunteer'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                Helper
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}