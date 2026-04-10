import { Search, Filter, Map } from 'lucide-react'
import { useState } from 'react'
import PostCard from './PostCard'

export default function HomePage({ onViewPost, userMode }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('list') // 'list' or 'map'

  // Mock data
  const posts = [
    {
      id: 1,
      title: 'Need Food Supplies for Family',
      description: 'Family of 4 needs groceries for the next week. Any help appreciated.',
      category: 'food',
      location: 'Downtown, 2km away',
      timeAgo: '2 hours ago',
      urgency: 'high',
      volunteers: 3,
      fulfilled: false,
      author: 'Sarah M.',
      lat: 40.7128,
      lng: -74.0060,
    },
    {
      id: 2,
      title: 'Blood Donation Needed',
      description: 'Need O+ blood for emergency surgery. Hospital: County General.',
      category: 'blood',
      location: 'County General Hospital, 5km',
      timeAgo: '30 minutes ago',
      urgency: 'high',
      volunteers: 5,
      fulfilled: false,
      author: 'Dr. James',
      lat: 40.7150,
      lng: -74.0100,
    },
    {
      id: 3,
      title: 'Help Moving to New Apartment',
      description: 'Need 3-4 people to help move furniture and boxes. 2-3 hours work.',
      category: 'help',
      location: 'Midtown, 1.5km',
      timeAgo: '4 hours ago',
      urgency: 'medium',
      volunteers: 2,
      fulfilled: false,
      author: 'Alex T.',
      lat: 40.7200,
      lng: -74.0050,
    },
    {
      id: 4,
      title: 'Need Emergency Shelter',
      description: 'Homeless individual needs safe place for tonight due to weather.',
      category: 'shelter',
      location: 'Central Station, 3km',
      timeAgo: '1 hour ago',
      urgency: 'high',
      volunteers: 1,
      fulfilled: false,
      author: 'Social Services',
      lat: 40.7350,
      lng: -74.0020,
    },
    {
      id: 5,
      title: 'Medical Supplies Needed',
      description: 'Clinic needs diabetic test strips and insulin. Non-profit serving low-income.',
      category: 'medical',
      location: 'East End Clinic, 4km',
      timeAgo: '6 hours ago',
      urgency: 'medium',
      volunteers: 0,
      fulfilled: false,
      author: 'Dr. Patricia',
      lat: 40.7100,
      lng: -74.0150,
    },
    {
      id: 6,
      title: 'Tutoring for High School Math',
      description: 'Student struggling with calculus. Parent seeking volunteer tutor.',
      category: 'help',
      location: 'Riverside, 2.5km',
      timeAgo: '8 hours ago',
      urgency: 'low',
      volunteers: 1,
      fulfilled: false,
      author: 'Parent Guardian',
      lat: 40.7050,
      lng: -74.0120,
    },
  ]

  const categories = ['all', 'food', 'blood', 'help', 'shelter', 'medical']

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {userMode === 'seeker' ? 'Find Help When You Need It' : 'Make a Real Impact'}
        </h1>
        <p className="text-lg text-gray-600">
          {userMode === 'seeker'
            ? 'Post your needs and connect with compassionate helpers nearby.'
            : 'Discover ways to help your community and make a difference.'}
        </p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex flex-col gap-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help, food, medical..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category & View Toggle */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  viewMode === 'map'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <Map className="w-4 h-4 inline mr-1" />
                Map
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts List */}
      {viewMode === 'list' && (
        <div className="space-y-3">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onClick={() => onViewPost(post)}
                userMode={userMode}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No posts found. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      )}

      {/* Map View */}
      {viewMode === 'map' && (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-[500px] flex items-center justify-center">
          <div className="text-center">
            <Map className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Map view coming soon. {filteredPosts.length} posts available in your area.</p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-3xl font-bold text-blue-600">{posts.length}</div>
          <div className="text-gray-600 text-sm mt-1">Active Requests</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-3xl font-bold text-green-600">{posts.reduce((sum, p) => sum + p.volunteers, 0)}</div>
          <div className="text-gray-600 text-sm mt-1">Volunteers Helping</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-3xl font-bold text-purple-600">1,240</div>
          <div className="text-gray-600 text-sm mt-1">Lives Helped</div>
        </div>
      </div>
    </main>
  )
}