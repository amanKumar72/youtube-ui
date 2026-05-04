import { VideoService } from '../services/videoService';

export function VideoCard({ video }) {
  const {
    id,
    snippet: {
      title,
      channelTitle,
      publishedAt,
      thumbnails,
    },
    statistics: {
      viewCount,
      likeCount,
    },
    contentDetails: {
      duration,
    },
  } = video;

  const thumbnailUrl = thumbnails.medium?.url || thumbnails.high?.url || thumbnails.default?.url;
  const formattedDuration = VideoService.formatDuration(duration);
  const formattedViews = VideoService.formatViewCount(viewCount);
  const formattedLikes = VideoService.formatLikeCount(likeCount);
  const timeAgo = VideoService.timeAgo(publishedAt);

  const handleVideoClick = () => {
    // Open YouTube video in new tab
    window.open(`https://www.youtube.com/watch?v=${id}`, '_blank');
  };

  const handleChannelClick = (e) => {
    e.stopPropagation();
    // Open YouTube channel in new tab
    window.open(`https://www.youtube.com/channel/${video.snippet.channelId}`, '_blank');
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={handleVideoClick}
    >
      {/* Video Thumbnail */}
      <div className="relative">
        <img
          src={(() => {
            console.log('thumbnailUrl', thumbnailUrl);
            return 'https://i.ytimg.com/vi/WuH0T9FHDZ4/mqdefault.jpg';
          })()}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            console.log('Error loading image', e);
            e.currentTarget.src = 'https://via.placeholder.com/320x180?text=Video+Thumbnail';
          }}
        />
        
        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {formattedDuration}
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-red-600 rounded-full p-3 size-8">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Video Info */}
      <div className="p-3">
        <div className="flex space-x-2">
          {/* Channel Avatar */}
          <div className="flex-shrink-0 mt-1">
            <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-600 text-xs font-medium">
                {channelTitle.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>

          {/* Video Details */}
          <div className="flex-1 min-w-0">
            {/* Title */}
            <h3 className="font-medium text-gray-900 line-clamp-2 text-sm leading-tight mb-1 group-hover:text-blue-600 transition-colors">
              {title}
            </h3>

            {/* Channel Name */}
            <div className="flex items-center space-x-1 text-xs text-gray-600 mb-1">
              <button
                onClick={handleChannelClick}
                className="font-medium hover:text-gray-900 transition-colors"
              >
                {channelTitle}
              </button>
            </div>

            {/* Video Stats */}
            <div className="flex items-center space-x-2 text-xs text-gray-600">
              <span>{formattedViews}</span>
              <span>•</span>
              <span>{timeAgo}</span>
            </div>

            {/* Like Count (shown on hover) */}
            <div className="flex items-center space-x-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.85-1.26l3.03-7.08c.09-.23.12-.47.12-.66v-2z"/>
              </svg>
              <span className="text-xs text-gray-600">{formattedLikes}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
