import { MapPin, Clock, Users, ChevronRight } from 'lucide-react'

export default function PostCard({ post, onClick, userMode }) {
  const urgencyColor = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-green-100 text-green-700',
  }

  const categoryColor = {
    food: 'bg-amber-100 text-amber-700',
    blood: 'bg-red-100 text-red-700',
    help: 'bg-blue-100 text-blue-700',
    shelter: 'bg-purple-100 text-purple-700',
    medical: 'bg-pink-100 text-pink-700',
    other: 'bg-gray-100 text-gray-700',
  }

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md hover:border-gray-300 transition-all text-left"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          {/* Title & Category */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-semibold text-gray-900 truncate text-lg">{post.title}</h3>
            <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${categoryColor[post.category]}`}>
              {post.category}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.description}</p>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{post.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{post.timeAgo}</span>
            </div>
            {post.volunteers && (
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{post.volunteers} volunteers</span>
              </div>
            )}
          </div>

          {/* Status Badge */}
          <div className="flex gap-2">
            <span className={`px-2 py-1 rounded text-xs font-medium ${urgencyColor[post.urgency]}`}>
              {post.urgency.charAt(0).toUpperCase() + post.urgency.slice(1)} Priority
            </span>
            {post.fulfilled && (
              <span className="px-2 py-1 rounded text-xs font-medium bg-gray-200 text-gray-700">
                Fulfilled
              </span>
            )}
          </div>
        </div>

        {/* Arrow */}
        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
      </div>
    </button>
  )
}