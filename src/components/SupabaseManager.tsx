import React, { useState, useEffect } from 'react';
import { supabase, handleSupabaseError } from '../lib/supabase';
import { Video } from '../types/database';
import { Loader2, Plus, Trash2, ExternalLink, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SupabaseManager: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  // Form state
  const [newVideo, setNewVideo] = useState({
    title: '',
    url: '',
    description: ''
  });

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await handleSupabaseError<Video[]>(
        supabase.from('videos').select('*').order('created_at', { ascending: false })
      );
      setVideos(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsAdding(true);
      setError(null);
      
      // Using public client for demo, but normally would use auth user id
      const dummyUserId = '00000000-0000-0000-0000-000000000000'; 
      
      await handleSupabaseError(
        supabase.from('videos').insert([{
          ...newVideo,
          user_id: dummyUserId
        }])
      );

      setNewVideo({ title: '', url: '', description: '' });
      await fetchVideos();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    try {
      setError(null);
      await handleSupabaseError(
        supabase.from('videos').delete().eq('id', id)
      );
      setVideos(videos.filter(v => v.id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Cloud Data Management</h2>
          <p className="text-gray-400 text-sm">Powered by Supabase Realtime Database</p>
        </div>
        <button 
          onClick={fetchVideos}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          title="Refresh Data"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5 rotate-45" />}
        </button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Add Form */}
      <form onSubmit={handleAddVideo} className="glass-panel p-6 rounded-2xl border-white/10 space-y-4">
        <h3 className="text-lg font-semibold text-white mb-2">Register New Video Content</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Video Title"
            value={newVideo.title}
            onChange={e => setNewVideo({...newVideo, title: e.target.value})}
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary/50 outline-none"
            required
          />
          <input
            type="url"
            placeholder="Video URL (e.g. https://...)"
            value={newVideo.url}
            onChange={e => setNewVideo({...newVideo, url: e.target.value})}
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary/50 outline-none"
            required
          />
        </div>
        <textarea
          placeholder="Description (Optional)"
          value={newVideo.description}
          onChange={e => setNewVideo({...newVideo, description: e.target.value})}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary/50 outline-none h-24 resize-none"
        />
        <button
          type="submit"
          disabled={isAdding}
          className="w-full bg-primary text-black font-bold py-3 rounded-xl hover:shadow-[0_0_20px_rgba(64,233,101,0.3)] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isAdding ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
          Add Content to Cloud
        </button>
      </form>

      {/* Data List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Live Cloud Repository</h3>
        {loading && videos.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-500">
            <Loader2 className="w-10 h-10 animate-spin mb-4" />
            <p>Fetching from Supabase...</p>
          </div>
        ) : videos.length === 0 ? (
          <div className="text-center py-12 glass-panel rounded-2xl border-dashed border-white/10">
            <p className="text-gray-500">No videos found in cloud storage.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            <AnimatePresence>
              {videos.map((video) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-panel p-4 rounded-xl border-white/10 flex justify-between items-center group"
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <h4 className="text-white font-medium truncate">{video.title}</h4>
                    <p className="text-gray-400 text-xs truncate mt-1">{video.description || 'No description provided'}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] bg-white/5 text-gray-500 px-2 py-0.5 rounded border border-white/5">
                        {new Date(video.created_at).toLocaleDateString()}
                      </span>
                      <a 
                        href={video.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] text-primary hover:underline flex items-center gap-1"
                      >
                        Source <ExternalLink className="w-2 h-2" />
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteVideo(video.id)}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};
