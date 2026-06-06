import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState({
    totalUsers: 0,
    lostReports: 0,
    foundReports: 0,
    successfulRecoveries: 0,
    matchAccuracy: 0
  });

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const { data } = await api.get('/admin/metrics').catch(() => ({
          data: {
            totalUsers: 154,
            lostReports: 42,
            foundReports: 38,
            successfulRecoveries: 12,
            matchAccuracy: 85.5
          }
        }));
        setMetrics(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchMetrics();
  }, []);

  return (
    <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-xl flex gap-gutter animate-fade-in w-full">
      {/* Sidebar (Admin Nav) */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 gap-md">
        <div className="glass-card rounded-xl p-md flex flex-col gap-sm">
          <div className="flex items-center gap-md p-sm rounded-lg bg-primary text-on-primary shadow-lg cursor-pointer">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md">Overview</span>
          </div>
          <div className="flex items-center gap-md p-sm rounded-lg text-on-surface-variant dark:text-slate-400 hover:bg-surface-container-high/50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-label-md text-label-md">Detailed Analytics</span>
          </div>
          <div className="flex items-center gap-md p-sm rounded-lg text-on-surface-variant dark:text-slate-400 hover:bg-surface-container-high/50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
            <span className="material-symbols-outlined">verified_user</span>
            <span className="font-label-md text-label-md">Moderation Queue</span>
          </div>
          <div className="flex items-center gap-md p-sm rounded-lg text-on-surface-variant dark:text-slate-400 hover:bg-surface-container-high/50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
            <span className="material-symbols-outlined">security</span>
            <span className="font-label-md text-label-md">Fraud Detection</span>
          </div>
          <div className="flex items-center gap-md p-sm rounded-lg text-on-surface-variant dark:text-slate-400 hover:bg-surface-container-high/50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
            <span className="material-symbols-outlined">group</span>
            <span className="font-label-md text-label-md">User Management</span>
          </div>
          <div className="mt-xl border-t border-outline-variant/20 dark:border-white/10 pt-md">
            <div className="flex items-center gap-md p-sm rounded-lg text-on-surface-variant dark:text-slate-400 hover:bg-surface-container-high/50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
              <span className="material-symbols-outlined">settings</span>
              <span className="font-label-md text-label-md">Settings</span>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-md mt-auto">
          <div className="flex items-center gap-sm mb-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-label-sm font-label-sm text-on-surface-variant dark:text-slate-400">System Status: Optimal</span>
          </div>
          <p className="text-[10px] text-on-surface-variant/60 dark:text-slate-500 leading-relaxed uppercase tracking-widest font-bold">AI Core v4.2.1-stable</p>
        </div>
      </aside>

      {/* Main Content */}
      <section className="flex-1 flex flex-col gap-xl">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface dark:text-white">Platform Health</h1>
            <p className="text-on-surface-variant dark:text-slate-400 font-body-md text-body-md">Real-time moderator overview and recovery metrics.</p>
          </div>
          <div className="flex gap-sm">
            <button className="bg-surface-container-high dark:bg-slate-800 hover:bg-surface-variant dark:hover:bg-slate-700 transition-colors px-md py-sm rounded-lg flex items-center gap-sm font-label-md text-label-md text-on-surface dark:text-white">
              <span className="material-symbols-outlined text-[18px]">download</span> Export Report
            </button>
            <button className="bg-primary hover:scale-105 active:opacity-80 transition-all px-md py-sm rounded-lg text-white flex items-center gap-sm font-label-md text-label-md shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[18px]">add</span> New Broadcast
            </button>
          </div>
        </header>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="glass-card rounded-xl p-lg flex flex-col gap-sm shadow-[0px_20px_50px_rgba(0,0,0,0.05)] border-t-4 border-blue-500">
            <div className="flex justify-between items-start">
              <span className="text-on-surface-variant dark:text-slate-300 font-label-md text-label-md">Total Active Users</span>
              <span className="material-symbols-outlined text-blue-500 text-xl">person</span>
            </div>
            <div className="flex items-baseline gap-sm">
              <span className="font-headline-lg text-headline-lg dark:text-white">{metrics.totalUsers}</span>
              <span className="text-green-500 font-label-sm text-label-sm flex items-center"><span className="material-symbols-outlined text-sm">arrow_upward</span> 12%</span>
            </div>
            <div className="w-full bg-surface-container-highest dark:bg-slate-700 h-1 rounded-full overflow-hidden mt-sm">
              <div className="bg-blue-500 h-full w-[78%]"></div>
            </div>
          </div>
          
          <div className="glass-card rounded-xl p-lg flex flex-col gap-sm shadow-[0px_20px_50px_rgba(0,0,0,0.05)] border-t-4 border-yellow-500">
            <div className="flex justify-between items-start">
              <span className="text-on-surface-variant dark:text-slate-300 font-label-md text-label-md">Active Reports</span>
              <span className="material-symbols-outlined text-yellow-500 text-xl">inventory_2</span>
            </div>
            <div className="flex items-baseline gap-sm">
              <span className="font-headline-lg text-headline-lg dark:text-white">{metrics.lostReports + metrics.foundReports}</span>
              <span className="text-on-surface-variant dark:text-slate-400 font-label-sm text-label-sm">Lost/Found ratio: {(metrics.lostReports / (metrics.foundReports || 1)).toFixed(1)}</span>
            </div>
            <div className="flex gap-1 h-1 mt-sm">
              <div className="bg-red-500 w-[55%] rounded-l-full"></div>
              <div className="bg-yellow-500 w-[45%] rounded-r-full"></div>
            </div>
          </div>
          
          <div className="glass-card rounded-xl p-lg flex flex-col gap-sm shadow-[0px_20px_50px_rgba(0,0,0,0.05)] border-t-4 border-primary">
            <div className="flex justify-between items-start">
              <span className="text-on-surface-variant dark:text-slate-300 font-label-md text-label-md">AI Matching Accuracy</span>
              <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
            </div>
            <div className="flex items-baseline gap-sm">
              <span className="font-headline-lg text-headline-lg dark:text-white">{metrics.matchAccuracy}%</span>
              <span className="text-green-500 font-label-sm text-label-sm flex items-center"><span className="material-symbols-outlined text-sm">arrow_upward</span> 3.1%</span>
            </div>
            <div className="ai-pulse w-full bg-primary/10 h-1 rounded-full overflow-hidden mt-sm">
              <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${metrics.matchAccuracy}%` }}></div>
            </div>
          </div>
        </div>

        {/* Main Panels */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg">
          <div className="xl:col-span-8 flex flex-col gap-lg">
            {/* Moderation Queue */}
            <div className="glass-card rounded-xl overflow-hidden shadow-[0px_20px_50px_rgba(0,0,0,0.05)]">
              <div className="px-lg py-md border-b border-outline-variant/20 dark:border-white/10 flex justify-between items-center bg-white/40 dark:bg-slate-900/40">
                <h2 className="font-headline-md text-headline-md dark:text-white">Moderation Queue</h2>
                <div className="flex gap-sm">
                  <span className="bg-error/10 text-error px-sm py-1 rounded text-label-sm font-bold">12 URGENT</span>
                  <span className="bg-surface-container-high dark:bg-slate-800 text-on-surface-variant dark:text-slate-300 px-sm py-1 rounded text-label-sm">84 Total Pending</span>
                </div>
              </div>
              <div className="divide-y divide-outline-variant/20 dark:divide-white/10">
                <div className="px-lg py-md hover:bg-surface-container-high/30 dark:hover:bg-slate-800/30 transition-all flex items-center gap-lg">
                  <img className="w-16 h-16 rounded-lg object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwfKcCONTXH6n_HJcmuU7XAWnUV7-eYM6K5w-52I6R0TPFQNdtBUmRw4njn6xOcg7KEUN5OQaQTn2VwNbaY2hNFAjGCOpSnEV9bVX_54L2cmENAVbGICfN5UEAlqhZlKBkL4qJx9Do7V26N8XMgUo2v1bVTuj9u2idYN8eFyQXGY7j2c-mXOwoLAyukwo33_GYPLWuERMD3ulw-QmaGJEhDY9apP5SdBmIDsEtlY5YO18AQuW9Xg9E0kC6SRt411OUx0diZDNEMiM" alt="Designer Bag" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-sm mb-xs">
                      <h3 className="font-bold text-on-surface dark:text-white truncate">Designer Leather Bag</h3>
                      <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">98% MATCH</span>
                    </div>
                    <p className="text-on-surface-variant dark:text-slate-400 text-label-md truncate">Reported found at Heathrow Terminal 5</p>
                    <p className="text-on-surface-variant/60 dark:text-slate-500 text-label-sm mt-1">Found by: @john_walker • 14 mins ago</p>
                  </div>
                  <div className="flex gap-sm">
                    <button className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"><span className="material-symbols-outlined">close</span></button>
                    <button className="px-md py-sm bg-primary text-white rounded-lg font-label-md text-label-md shadow-md shadow-primary/20 hover:scale-105 transition-all">Verify Match</button>
                  </div>
                </div>
              </div>
              <button className="w-full py-md text-primary font-bold hover:bg-primary/5 transition-colors text-label-md border-t border-outline-variant/20 dark:border-white/10">View Full Queue (84)</button>
            </div>

            {/* Recent Users */}
            <div className="glass-card rounded-xl overflow-hidden shadow-[0px_20px_50px_rgba(0,0,0,0.05)]">
              <div className="px-lg py-md border-b border-outline-variant/20 dark:border-white/10 flex justify-between items-center bg-white/40 dark:bg-slate-900/40">
                <h2 className="font-headline-md text-headline-md dark:text-white">Recent Users</h2>
                <button className="text-primary font-bold text-label-md">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-surface-container-low dark:bg-slate-800 text-on-surface-variant dark:text-slate-400 text-[11px] uppercase tracking-wider font-bold">
                    <tr>
                      <th className="px-lg py-sm">User</th>
                      <th className="px-lg py-sm">Joined</th>
                      <th className="px-lg py-sm">Reports</th>
                      <th className="px-lg py-sm">Trust Score</th>
                      <th className="px-lg py-sm text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10 dark:divide-white/5">
                    <tr className="hover:bg-surface-container-high/20 transition-colors">
                      <td className="px-lg py-md flex items-center gap-md">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">MA</div>
                        <div>
                          <div className="font-bold text-on-surface dark:text-white">Mark Andersson</div>
                          <div className="text-label-sm text-on-surface-variant/60 dark:text-slate-500">mark@example.com</div>
                        </div>
                      </td>
                      <td className="px-lg py-md text-on-surface-variant dark:text-slate-400 text-label-md">Oct 12, 2024</td>
                      <td className="px-lg py-md text-on-surface-variant dark:text-slate-400 text-label-md">12</td>
                      <td className="px-lg py-md">
                        <span className="bg-green-100 text-green-700 px-sm py-0.5 rounded-full text-[10px] font-bold">HIGH (98)</span>
                      </td>
                      <td className="px-lg py-md text-right">
                        <button className="material-symbols-outlined text-on-surface-variant/60 hover:text-primary transition-colors">more_vert</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 flex flex-col gap-lg">
            {/* AI Fraud Detection */}
            <div className="glass-card rounded-xl p-lg shadow-[0px_20px_50px_rgba(0,0,0,0.05)] border-l-4 border-error">
              <div className="flex items-center gap-sm mb-md">
                <span className="material-symbols-outlined text-error">gpp_maybe</span>
                <h2 className="font-headline-md text-headline-md text-error">AI Fraud Detection</h2>
              </div>
              <div className="flex flex-col gap-md">
                <div className="p-md rounded-xl bg-error/5 border border-error/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-error/10 rounded-bl-full flex items-center justify-center translate-x-4 -translate-y-4">
                    <span className="material-symbols-outlined text-error" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
                  </div>
                  <div className="flex justify-between items-start mb-sm">
                    <span className="text-label-sm font-bold text-error uppercase tracking-widest">Risk Score: 94</span>
                  </div>
                  <h3 className="font-bold text-on-surface dark:text-white text-label-md">Suspicious Velocity</h3>
                  <p className="text-on-surface-variant dark:text-slate-400 text-label-sm mt-1">User @anon_92 reported 5 high-value electronics in 2 hours across multiple cities.</p>
                  <div className="flex gap-sm mt-md">
                    <button className="flex-1 py-2 bg-error text-white rounded-lg text-label-sm font-bold shadow-lg shadow-error/20">Freeze Account</button>
                    <button className="px-md py-2 border border-outline-variant/30 dark:border-slate-600 dark:text-slate-300 rounded-lg text-label-sm font-bold">Dismiss</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Summary */}
            <div className="glass-card rounded-xl p-lg shadow-[0px_20px_50px_rgba(0,0,0,0.05)] relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
              <h2 className="font-headline-md text-headline-md mb-md dark:text-white">Quick Summary</h2>
              <ul className="flex flex-col gap-md">
                <li className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high dark:bg-slate-800 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">done_all</span>
                  </div>
                  <div>
                    <div className="text-on-surface dark:text-white font-bold text-label-md">{metrics.successfulRecoveries} Recoveries</div>
                    <div className="text-on-surface-variant dark:text-slate-400 text-label-sm">Total items safely returned</div>
                  </div>
                </li>
                <li className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high dark:bg-slate-800 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary">forum</span>
                  </div>
                  <div>
                    <div className="text-on-surface dark:text-white font-bold text-label-md">Active Negotiations</div>
                    <div className="text-on-surface-variant dark:text-slate-400 text-label-sm">Users chatting currently</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
