import { ArrowLeft, MapPin, Clock, Users, Phone, Star } from 'lucide-react'
import { useState } from 'react'

export default function PostDetail({ post, onBack }) {
  const [hasResponded, setHasResponded] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)

  const urgencyColor = {
    high: 'bg-red-100 text-red-700 border-red-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-green-100 text-green-700 border-green-200',
  }

  const categoryColor = {
    food: 'bg-amber-100 text-amber-700 border-amber-200',
    blood: 'bg-red-100 text-red-700 border-red-200',
    help: 'bg-blue-100 text-blue-700 border-blue-200',
    shelter: 'bg-purple-100 text-purple-700 border-purple-200',
    medical: 'bg-pink-100 text-pink-700 border-pink-200',
    other: 'bg-gray-100 text-gray-700 border-gray-200',
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button onClick={onBack} className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Requests
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex justify-between items-start gap-4 mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${categoryColor[post.category]}`}>
                {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{post.timeAgo}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{post.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{post.volunteers} people responding</span>
              </div>
            </div>

            <div className="flex gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${urgencyColor[post.urgency]}`}>
                {post.urgency.charAt(0).toUpperCase() + post.urgency.slice(1)} Priority
              </span>
              {post.fulfilled && (
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-200 text-gray-700 border border-gray-300">
                  Fulfilled
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">About This Request</h2>
            <p className="text-gray-700 leading-relaxed">{post.description}</p>
          </div>

          {/* Author Info */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">About the Requester</h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-blue-600">{post.author.charAt(0)}</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{post.author}</h3>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>4.8 rating • 12 requests fulfilled</span>
                </div>
              </div>
            </div>
          </div>

          {/* Comments */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Comments ({Math.floor(Math.random() * 8) + 2})</h2>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-3 pb-4 border-b border-gray-200 last:border-b-0">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="font-semibold text-gray-900">Helper {i}</p>
                        <p className="text-xs text-gray-500 mt-1">{Math.floor(Math.random() * 48)} hours ago</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mt-2 text-sm">
                      I can help with this! I'm available this weekend and can provide assistance.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* CTA Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-20">
            {!hasResponded ? (
              <>
                <h3 className="font-semibold text-gray-900 mb-4">Want to Help?</h3>
                <button
                  onClick={() => setShowContactForm(true)}
                  className="w-full mb-3 px-4 py-2 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700 transition-colors"
                >
                  Respond to Request
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                  Save Request
                </button>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="font-semibold text-gray-900">Response Sent!</p>
                <p className="text-sm text-gray-600 mt-2">
                  The requester will contact you soon.
                </p>
              </div>
            )}
          </div>

          {/* Requester Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Request Details</h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-gray-500">Category</dt>
                <dd className="text-gray-900 font-medium capitalize">{post.category}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500">Urgency</dt>
                <dd className="text-gray-900 font-medium capitalize">{post.urgency}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500">Location</dt>
                <dd className="text-gray-900 font-medium">{post.location}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500">Responses</dt>
                <dd className="text-gray-900 font-medium">{post.volunteers} people</dd>
              </div>
            </dl>
          </div>

          {/* Safety Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Safety Tips</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ Verify requester details</li>
              <li>✓ Meet in safe locations</li>
              <li>✓ Tell someone where you're going</li>
              <li>✓ Never share personal info upfront</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Respond to Request</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Your Name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Your contact number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Message</label>
                <textarea
                  placeholder="Tell them how you can help..."
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowContactForm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setHasResponded(true)
                  setShowContactForm(false)
                }}
                className="flex-1 px-4 py-2 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700"
              >
                Send Response
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}