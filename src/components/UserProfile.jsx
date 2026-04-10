import { Settings, LogOut, Edit2, MapPin, Mail, Phone, Calendar, Star } from 'lucide-react'
import { useState } from 'react'

export default function UserProfile() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Alex Thompson',
    role: 'Community Helper',
    bio: 'Passionate about community service and helping those in need.',
    location: 'Downtown District',
    email: 'alex.thompson@email.com',
    phone: '+1 (555) 123-4567',
    joinDate: 'Joined March 2024',
    rating: 4.9,
    posts: 18,
    following: 24,
  })

  const [editData, setEditData] = useState(profile)

  const recentActivity = [
    { date: 'Today', action: 'Completed food donation request', impact: '+3 lives helped' },
    { date: 'Yesterday', action: 'Posted medical supplies need', impact: 'Awaiting responses' },
    { date: 'Mar 28', action: 'Fulfilled emergency shelter request', impact: '+2 lives helped' },
  ]

  const badges = [
    { icon: '🌟', label: 'Super Helper', date: 'Mar 2024' },
    { icon: '💙', label: 'Heart of Gold', date: 'Feb 2024' },
    { icon: '⚡', label: 'Quick Responder', date: 'Jan 2024' },
  ]

  const handleSaveProfile = () => {
    setProfile(editData)
    setIsEditing(false)
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
          {/* Profile Info */}
          <div className="flex gap-6 items-start flex-1">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-3xl font-bold text-white">{profile.name.charAt(0)}</span>
            </div>

            <div className="flex-1">
              {!isEditing ? (
                <>
                  <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                  <p className="text-blue-600 font-medium mb-3">{profile.role}</p>
                  <p className="text-gray-600 mb-4">{profile.bio}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-2xl font-bold text-gray-900">{profile.rating}</span>
                    <span className="text-yellow-400 text-xl">★</span>
                    <span className="text-gray-600 ml-2">({profile.posts} requests)</span>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 w-full md:w-auto">
            {!isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex-1 md:flex-none flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </button>
                <button className="flex-1 md:flex-none flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSaveProfile}
                  className="flex-1 md:flex-none px-4 py-2 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setEditData(profile)
                  }}
                  className="flex-1 md:flex-none px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>

        {/* Contact Info */}
        {!isEditing && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Location</p>
                <p className="text-gray-900 font-medium">{profile.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                <p className="text-gray-900 font-medium">{profile.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                <p className="text-gray-900 font-medium">{profile.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Member Since</p>
                <p className="text-gray-900 font-medium">{profile.joinDate}</p>
              </div>
            </div>
          </div>
        )}

        {isEditing && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-gray-200">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Email</label>
              <input
                type="email"
                value={editData.email}
                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Phone</label>
              <input
                type="tel"
                value={editData.phone}
                onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-600 mb-2">Location</label>
              <input
                type="text"
                value={editData.location}
                onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{profile.posts}</div>
          <p className="text-sm text-gray-600 mt-1">Requests</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{profile.following}</div>
          <p className="text-sm text-gray-600 mt-1">Connections</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="flex items-center justify-center gap-1">
            <span className="text-2xl font-bold text-purple-600">3</span>
            <span className="text-lg">🏆</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">Badges</p>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Achievements & Badges</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {badges.map((badge, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl mb-2">{badge.icon}</div>
              <h3 className="font-semibold text-gray-900">{badge.label}</h3>
              <p className="text-xs text-gray-500 mt-1">{badge.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivity.map((activity, idx) => (
            <div key={idx} className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-gray-900 font-medium">{activity.action}</p>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-gray-600">{activity.date}</p>
                  <span className="text-sm text-green-600 font-medium">{activity.impact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-red-900 mb-4">Account Settings</h2>
        <button className="flex items-center gap-2 px-4 py-2 text-red-700 font-medium hover:bg-red-100 rounded-lg transition-colors">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </main>
  )
}