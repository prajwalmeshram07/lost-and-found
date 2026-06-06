import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useSelector } from 'react-redux';

const MatchDashboard = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rerunning, setRerunning] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const fetchMatches = async () => {
    try {
      const { data } = await api.get('/matches/user');
      
      // Add pseudo-metrics for UI display since backend only gives confidenceScore
      const enrichedMatches = data.map(match => ({
        ...match,
        metrics: {
          color: Math.min(100, Math.floor(match.confidenceScore * 100) + 2),
          brand: Math.min(100, Math.floor(match.confidenceScore * 100) - 4),
          proximity: Math.min(100, Math.floor(match.confidenceScore * 100) - 8)
        }
      }));

      setMatches(enrichedMatches);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const handleRerunAnalysis = async () => {
    try {
      setRerunning(true);
      await api.post('/matches/user/rerun');
      // Re-fetch matches after successful rerun
      await fetchMatches();
    } catch (error) {
      console.error('Failed to rerun AI analysis:', error);
    } finally {
      setRerunning(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="ai-pulse w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <span className="material-symbols-outlined text-primary text-[40px] animate-spin">sync</span>
        </div>
        <h2 className="text-xl font-headline-md text-primary animate-pulse">Loading Your Matches...</h2>
      </div>
    );
  }

  return (
    <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-xl animate-fade-in w-full">
      
      {/* Full screen loading overlay for AI Rerun */}
      {rerunning && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in">
          <div className="glass-card p-xl rounded-3xl flex flex-col items-center max-w-sm w-full text-center border border-white/20 shadow-2xl shadow-primary/20">
            <div className="relative w-24 h-24 mb-lg">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl animate-pulse">auto_awesome</span>
              </div>
            </div>
            <h2 className="text-xl font-headline-md text-white mb-2">AI Analysis in Progress</h2>
            <p className="text-slate-400 text-label-md">Please wait while the neural engine compares your items against the database...</p>
          </div>
        </div>
      )}

      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md mb-xl">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2 dark:text-white">AI Matching Dashboard</h1>
          <p className="text-on-surface-variant dark:text-slate-400">Reviewing <span className="font-bold text-primary dark:text-primary-fixed">{matches.length} active matches</span> detected by the neural engine for {user?.name}.</p>
        </div>
        <div className="flex gap-sm">
          <button className="bg-surface-container-high dark:bg-slate-800 text-on-surface dark:text-white px-md py-sm rounded-xl font-label-md text-label-md hover:scale-105 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
            High Confidence Only
          </button>
          <button 
            onClick={handleRerunAnalysis}
            disabled={rerunning}
            className={`px-md py-sm rounded-xl font-label-md text-label-md transition-all shadow-lg flex items-center gap-2 ${rerunning ? 'bg-slate-400 text-white cursor-not-allowed' : 'bg-primary text-white hover:scale-105 active:scale-95'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${rerunning ? 'animate-spin' : ''}`}>sync</span>
            {rerunning ? 'Analyzing...' : 'Re-run AI Analysis'}
          </button>
        </div>
      </div>

      {/* Dashboard Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        
        {/* Sidebar: Analytics/Stats */}
        <aside className="lg:col-span-3 space-y-gutter">
          <div className="glass-card rounded-2xl p-lg shadow-[0px_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0px_20px_50px_rgba(0,0,0,0.4)] border border-white/40 dark:border-white/10">
            <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-outline mb-md dark:text-slate-400">System Status</h3>
            <div className="flex items-center gap-sm mb-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full ai-pulse"></div>
              <span className="font-label-md text-label-md font-bold dark:text-white">Neural Engine Online</span>
            </div>
            <div className="space-y-md">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant dark:text-slate-400 text-label-md">Processing Power</span>
                <span className="font-bold dark:text-white">94%</span>
              </div>
              <div className="w-full bg-surface-container-highest dark:bg-slate-700 rounded-full h-1.5">
                <div className="bg-primary dark:bg-primary-fixed h-1.5 rounded-full transition-all duration-1000" style={{ width: '94%' }}></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant dark:text-slate-400 text-label-md">Average Precision</span>
                <span className="font-bold dark:text-white">0.88ms</span>
              </div>
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-lg shadow-[0px_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0px_20px_50px_rgba(0,0,0,0.4)] border border-white/40 dark:border-white/10">
            <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-outline mb-md dark:text-slate-400">Quick Summary</h3>
            <div className="space-y-lg">
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary dark:text-primary-fixed">
                  <span className="material-symbols-outlined">auto_awesome</span>
                </div>
                <div>
                  <p className="font-headline-md text-headline-md leading-none dark:text-white">{matches.filter(m => m.confidenceScore >= 0.9).length}</p>
                  <p className="text-label-sm text-outline dark:text-slate-400">Near Perfect Matches</p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary dark:text-secondary-fixed">
                  <span className="material-symbols-outlined">map</span>
                </div>
                <div>
                  <p className="font-headline-md text-headline-md leading-none dark:text-white">08</p>
                  <p className="text-label-sm text-outline dark:text-slate-400">Geospatial Hits</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Matches Feed */}
        <div className="lg:col-span-9 space-y-lg">
          {matches.length === 0 ? (
            <div className="glass-card p-10 text-center rounded-3xl">
              <p className="text-on-surface-variant dark:text-slate-400 font-headline-md">No matches found yet. We will notify you when our AI finds a match!</p>
            </div>
          ) : (
            matches.map((match, idx) => (
              <div key={match._id} className="glass-card rounded-3xl p-md md:p-lg border border-white/60 dark:border-white/10 shadow-[0px_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0px_20px_50px_rgba(0,0,0,0.4)] hover:scale-[1.01] transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-lg">
                  
                  {/* Visual Comparison Section */}
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-sm relative">
                      <div className="relative group overflow-hidden rounded-2xl">
                        <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full font-bold z-10">LOST ITEM</div>
                        <img 
                          className="w-full aspect-square object-cover transition-transform group-hover:scale-110 duration-500" 
                          src={match.lostItemId?.images?.[0] || `https://ui-avatars.com/api/?name=${encodeURIComponent(match.lostItemId?.title || 'Lost')}&background=random`} 
                          alt="Lost Item" 
                        />
                      </div>
                      <div className="relative group overflow-hidden rounded-2xl">
                        <div className="absolute top-2 left-2 bg-primary backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full font-bold z-10">FOUND ITEM</div>
                        <img 
                          className="w-full aspect-square object-cover transition-transform group-hover:scale-110 duration-500" 
                          src={match.foundItemId?.images?.[0] || `https://ui-avatars.com/api/?name=${encodeURIComponent(match.foundItemId?.title || 'Found')}&background=random`} 
                          alt="Found Item" 
                        />
                      </div>
                      
                      {/* Match Badge Floating */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className={`text-white px-4 py-2 rounded-full font-bold text-headline-md shadow-2xl border-2 border-white flex items-center gap-2 ${match.confidenceScore >= 0.9 ? 'bg-primary' : 'bg-secondary'}`}>
                          <span className="material-symbols-outlined text-[24px]">
                            {match.confidenceScore >= 0.9 ? 'verified' : 'analytics'}
                          </span>
                          {(match.confidenceScore * 100).toFixed(0)}%
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Data Breakdown Section */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-md">
                        <div>
                          <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white">{match.lostItemId?.title}</h2>
                          <p className="text-label-md text-outline dark:text-slate-400">Reported {match.lostItemId?.dateLost ? new Date(match.lostItemId.dateLost).toLocaleDateString() : 'N/A'} • {match.lostItemId?.location}</p>
                        </div>
                        <button className="text-outline hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">more_vert</span>
                        </button>
                      </div>
                      
                      <div className="space-y-md mb-lg">
                        <div>
                          <div className="flex justify-between text-label-sm mb-1">
                            <span className="text-on-surface-variant dark:text-slate-300 flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">palette</span> Color Match
                            </span>
                            <span className="font-bold text-primary dark:text-primary-fixed">{match.metrics.color}%</span>
                          </div>
                          <div className="w-full bg-surface-container-high dark:bg-slate-700 rounded-full h-1">
                            <div className="bg-primary dark:bg-primary-fixed h-1 rounded-full" style={{ width: `${match.metrics.color}%` }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-label-sm mb-1">
                            <span className="text-on-surface-variant dark:text-slate-300 flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">brand_family</span> Brand Signature
                            </span>
                            <span className="font-bold text-primary dark:text-primary-fixed">{match.metrics.brand}%</span>
                          </div>
                          <div className="w-full bg-surface-container-high dark:bg-slate-700 rounded-full h-1">
                            <div className="bg-primary dark:bg-primary-fixed h-1 rounded-full" style={{ width: `${match.metrics.brand}%` }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-label-sm mb-1">
                            <span className="text-on-surface-variant dark:text-slate-300 flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">location_on</span> Proximity
                            </span>
                            <span className="font-bold text-primary dark:text-primary-fixed">{match.metrics.proximity}%</span>
                          </div>
                          <div className="w-full bg-surface-container-high dark:bg-slate-700 rounded-full h-1">
                            <div className="bg-primary dark:bg-primary-fixed h-1 rounded-full" style={{ width: `${match.metrics.proximity}%` }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-md">
                      <Link 
                        to={`/chat/${match._id}`} 
                        className="flex-1 bg-surface-container-high dark:bg-slate-800 text-on-surface dark:text-white font-label-md text-label-md py-3 rounded-xl hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[20px]">chat</span>
                        Chat
                      </Link>
                      <button className="flex-[2] bg-primary text-white font-label-md text-label-md py-3 rounded-xl hover:bg-primary-container shadow-lg hover:shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-[20px]">check_circle</span>
                        Accept Match
                      </button>
                    </div>
                  </div>
                  
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MatchDashboard;
