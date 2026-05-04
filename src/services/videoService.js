const API_ENDPOINT = 'https://api.freeapi.app/api/v1/public/youtube/videos';

export class VideoService {
  static async getAllVideos() {
    try {
      const allVideos = [];
      let currentPage = 1;
      let totalPages = 1;
      
      do {
        const url = `${API_ENDPOINT}?page=${currentPage}&limit=50`;
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.success) {
          throw new Error(data.message || 'Failed to fetch videos');
        }
        
        // Extract video items from the nested structure
        const videos = data.data.data.map(response => response.items);
        allVideos.push(...videos);
        
        totalPages = data.data.totalPages;
        currentPage++;
        
        // Add a small delay to avoid overwhelming the API
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } while (currentPage <= totalPages);
      
      return allVideos;
    } catch (error) {
      console.error('Error fetching all videos:', error);
      throw error;
    }
  }
  
  static async getVideos(page = 1, limit = 10) {
    try {
      const url = `${API_ENDPOINT}?page=${page}&limit=${limit}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.message || 'Failed to fetch videos');
      }
      
      // Extract video items from the nested structure
      return data.data.data.map(response => response.items);
    } catch (error) {
      console.error('Error fetching videos:', error);
      throw error;
    }
  }

  static async getVideosByChannel(channelTitle) {
    try {
      const allVideos = await this.getAllVideos();
      return allVideos.filter(video => 
        video.snippet.channelTitle.toLowerCase() === channelTitle.toLowerCase()
      );
    } catch (error) {
      console.error('Error fetching videos by channel:', error);
      throw error;
    }
  }

  static async searchVideos(query) {
    try {
      const allVideos = await this.getAllVideos();
      const lowercaseQuery = query.toLowerCase();
      
      return allVideos.filter(video => 
        video.snippet.title.toLowerCase().includes(lowercaseQuery) ||
        video.snippet.description.toLowerCase().includes(lowercaseQuery) ||
        video.snippet.channelTitle.toLowerCase().includes(lowercaseQuery) ||
        video.snippet.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
      );
    } catch (error) {
      console.error('Error searching videos:', error);
      throw error;
    }
  }

  static formatDuration(duration) {
    // Convert ISO 8601 duration (PT19M35S) to readable format (19:35)
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!match) return duration;
    
    const hours = parseInt(match[1] || '0');
    const minutes = parseInt(match[2] || '0');
    const seconds = parseInt(match[3] || '0');
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  static formatViewCount(viewCount) {
    const count = parseInt(viewCount);
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M views`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K views`;
    }
    return `${count} views`;
  }

  static formatLikeCount(likeCount) {
    const count = parseInt(likeCount);
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  }

  static timeAgo(publishedAt) {
    const date = new Date(publishedAt);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    let interval = Math.floor(seconds / 31536000);
    if (interval >= 1) {
      return interval === 1 ? '1 year ago' : `${interval} years ago`;
    }
    
    interval = Math.floor(seconds / 2592000);
    if (interval >= 1) {
      return interval === 1 ? '1 month ago' : `${interval} months ago`;
    }
    
    interval = Math.floor(seconds / 86400);
    if (interval >= 1) {
      return interval === 1 ? '1 day ago' : `${interval} days ago`;
    }
    
    interval = Math.floor(seconds / 3600);
    if (interval >= 1) {
      return interval === 1 ? '1 hour ago' : `${interval} hours ago`;
    }
    
    interval = Math.floor(seconds / 60);
    if (interval >= 1) {
      return interval === 1 ? '1 minute ago' : `${interval} minutes ago`;
    }
    
    return 'Just now';
  }
}
