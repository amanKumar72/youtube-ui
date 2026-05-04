import { useState, useEffect } from 'react';
import { VideoList } from './components/VideoList';
import { VideoService } from './services/videoService';

function App() {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAllVideos = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const allVideos = await VideoService.getAllVideos();
      setVideos(allVideos);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch videos');
      console.error('Error fetching all videos:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    
    const loadAllVideos = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const allVideos = await VideoService.getAllVideos();
        if (!controller.signal.aborted) {
          setVideos(allVideos);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Failed to fetch videos');
          console.error('Error fetching all videos:', err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    
    loadAllVideos();
    
    return () => {
      controller.abort();
    };
  }, []);

  const handleRefresh = () => {
    fetchAllVideos();
  };


  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">YouTube Videos</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">{videos.length}</span> videos
              </div>
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span className="flex items-center space-x-2">
                  <span>🔄</span>
                  <span>{isLoading ? 'Loading...' : 'Refresh'}</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm mb-2">{error}</p>
              <button 
                onClick={handleRefresh} 
                className="px-4 py-2 border border-red-300 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}


        <VideoList
          videos={videos}
          isLoading={isLoading}
        />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500">
            <p>YouTube Videos Listing Interface</p>
            <p className="mt-1">Built with React and Tailwind CSS</p>
            <p className="mt-1">Data from FreeAPI YouTube Videos API</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App
