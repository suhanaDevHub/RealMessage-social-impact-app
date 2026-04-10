import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Heart, Activity, Award, TrendingUp } from 'lucide-react'
import PostCard from './PostCard'

export default function VolunteerDashboard() {
  // Mock volunteer data
  const volunteerStats = {
    hoursContributed: 124,
    requestsFulfilled: 18,
    livesImpacted: 52,
    rating: 4.9,
  }

  const impactData = [
    { name: 'Food Aid', value: 8, color: '#F59E0B' },
    { name: 'Medical Help', value: 5, color: '#EC4899' },
    { name: 'General Help', value: 3, color: '#3B82F6' },
    { name: 'Blood Donation', value: 2, color: '#EF4444' },
  ]

  const hoursData = [
    { week: 'Week 1', hours: 8 },
    { week: 'Week 2', hours: 12 },
    { week: 'Week 3', hours: 15 },
    { week: 'Week 4', hours: 18 },
    { week: 'Week 5', hours: 14 },
    { week: 'Week 6', hours: 22 },
  ]

  const activeRequests = [
    {
      id: 1,
      title: 'Food Supplies for Family',
      category: 'food',
      location: 'Downtown, 2km away',
      timeAgo: '2 hours ago',
      urgency: 'high',
      volunteers: 3,
      fulfilled: false,
      description: 'Family of 4 needs groceries...',
    },
    {
      id: 2,
      title: 'Help Moving Apartment',
      category: 'help',
      location: 'Midtown, 1.5km',
      timeAgo: '4 hours ago',
      urgency: 'medium',
      volunteers: 2,
      fulfilled: false,
      description: 'Need 3-4 people to help move...',
    },
  ]

  const pastRequests = [
    { id: 101, title: 'Emergency Shelter', status: 'completed', date: 'March 15', rating: 5 },
    { id: 102, title: 'Medical Supplies', status: 'completed', date: 'March 10', rating: 5 },
    { id: 103, title: 'Tutoring Session', status: 'completed', date: 'March 5', rating: 4 },
  ]

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Volunteer Dashboard</h1>
        <p className="text-lg text-gray-600">Track your impact and find ways to help</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Hours Contributed</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{volunteerStats.hoursContributed}</p>
            </div>
            <Activity className="w-10 h-10 text-blue-100" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Requests Fulfilled</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{volunteerStats.requestsFulfilled}</p>
            </div>
            <Heart className="w-10 h-10 text-red-100" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Lives Impacted</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{volunteerStats.livesImpacted}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-green-100" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Your Rating</p>
              <div className="flex items-center gap-1 mt-1">
                <p className="text-3xl font-bold text-gray-900">{volunteerStats.rating}</p>
                <span className="text-yellow-400">★</span>
              </div>
            </div>
            <Award className="w-10 h-10 text-purple-100" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Hours Contributed Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Hours Contributed</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hoursData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Impact by Category */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Impact by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={impactData} cx="50%" cy="50%" labelLine={false} label={(entry) => entry.name} outerRadius={100} fill="#8884d8" dataKey="value">
                {impactData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Active Requests */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Open Requests Needing Help</h2>
        <div className="space-y-3">
          {activeRequests.map((post) => (
            <PostCard key={post.id} post={post} onClick={() => {}} userMode="volunteer" />
          ))}
        </div>
      </div>

      {/* Past Contributions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Past Contributions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Request</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Rating</th>
              </tr>
            </thead>
            <tbody>
              {pastRequests.map((request) => (
                <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900 font-medium">{request.title}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{request.date}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {request.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex gap-1">
                      {Array(request.rating)
                        .fill(0)
                        .map((_, i) => (
                          <span key={i} className="text-yellow-400">★</span>
                        ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Achievement Section */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">🏆 Your Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white rounded-lg">
            <div className="text-2xl mb-2">🌟</div>
            <p className="text-sm font-medium text-gray-900">Super Helper</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg">
            <div className="text-2xl mb-2">💙</div>
            <p className="text-sm font-medium text-gray-900">Heart of Gold</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg">
            <div className="text-2xl mb-2">⚡</div>
            <p className="text-sm font-medium text-gray-900">Quick Responder</p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg opacity-50">
            <div className="text-2xl mb-2">🔥</div>
            <p className="text-sm font-medium text-gray-900">Streak (Unlock Soon)</p>
          </div>
        </div>
      </div>
    </main>
  )
}