import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
  // Floating animation effect for decorative elements
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      document.querySelectorAll('.ai-glow').forEach(el => {
        const speed = 0.05;
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="animate-fade-in w-full">
      {/* Hero Section */}
      <main className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop pt-xl md:pt-24 pb-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-6 flex flex-col gap-md">
            <div className="inline-flex items-center gap-sm bg-primary-fixed/50 dark:bg-primary-fixed/20 w-fit px-md py-xs rounded-full border border-primary/20">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              <span className="font-label-sm text-label-sm text-primary dark:text-primary-fixed uppercase tracking-wider">AI-Powered Recovery</span>
            </div>
            <h1 className="font-display-lg text-display-lg md:text-[64px] leading-tight text-on-surface dark:text-white">
              Find Lost Items <br/><span className="text-primary dark:text-primary-fixed">Faster with AI</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-slate-300 max-w-lg">
              Reuniting belongings with their owners through advanced visual recognition and intelligent matching algorithms. Empathetic technology for human relief.
            </p>
            <div className="flex flex-wrap gap-md mt-sm">
              <Link to="/report/lost" className="bg-gradient-to-r from-primary to-secondary text-on-primary px-lg py-md rounded-xl font-label-md text-label-md flex items-center gap-sm hover:scale-105 transition-transform shadow-lg">
                <span className="material-symbols-outlined">search</span>
                Report Lost
              </Link>
              <Link to="/report/found" className="bg-white dark:bg-slate-800 border border-outline-variant/30 text-on-surface dark:text-white px-lg py-md rounded-xl font-label-md text-label-md flex items-center gap-sm hover:bg-surface-container-high dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined">add_circle</span>
                Report Found
              </Link>
            </div>
          </div>
          <div className="md:col-span-6 relative flex justify-center mt-xl md:mt-0">
            <div className="relative z-10 w-full aspect-square max-w-[500px] glass-card rounded-[40px] flex items-center justify-center overflow-hidden ai-glow">
              <img className="w-full h-full object-cover opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL5qEZORN-w_ww5hZx21QjamaBgUE8mh_66q1_0kdlmEflrsglKhdCWhybPoFgU7-g8hDzrugfFk4iHtjP59Sp-GWOPlY2F5bHcm_hV1vqSA-uhM2sthuFd0tUR4QcaZcGGRmx6DGDYdGMZSb8AzarRy_od8dCJkX5TKT2pERORI-g45Fl7EO8VgEz8zWKSj9P1OUj8CpriUXnKBYDUf3FICPnumNJgL-G2gc8x4lfv_3svTGHIWk_C7s3i3Ljix1U_VxYUE6xhEI" alt="AI Scan" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 mix-blend-overlay"></div>
              
              {/* AI Match Indicator Overlay */}
              <div className="absolute bottom-md right-md glass-card p-md rounded-2xl border border-white/20 flex items-center gap-md">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <div className="absolute inset-0 border-4 border-primary-fixed rounded-full opacity-30"></div>
                  <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-on-surface dark:text-white">98% Match Probability</p>
                  <p className="text-[10px] text-on-surface-variant dark:text-slate-300 font-label-sm uppercase">Calculating item identity...</p>
                </div>
              </div>
            </div>
            {/* Background decorative elements */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/20 dark:bg-primary/10 blur-3xl rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/20 dark:bg-secondary/10 blur-3xl rounded-full pointer-events-none"></div>
          </div>
        </div>
      </main>

      {/* Statistics Section */}
      <section className="bg-surface-container-low dark:bg-slate-800/50 py-xl border-y border-outline-variant/10">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
            <div className="flex flex-col gap-xs">
              <span className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed">850k+</span>
              <span className="font-label-md text-label-md text-on-surface-variant dark:text-slate-400">Items Reported</span>
            </div>
            <div className="flex flex-col gap-xs">
              <span className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed">92%</span>
              <span className="font-label-md text-label-md text-on-surface-variant dark:text-slate-400">Match Accuracy</span>
            </div>
            <div className="flex flex-col gap-xs">
              <span className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed">12.5k</span>
              <span className="font-label-md text-label-md text-on-surface-variant dark:text-slate-400">Weekly Recoveries</span>
            </div>
            <div className="flex flex-col gap-xs">
              <span className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed">4min</span>
              <span className="font-label-md text-label-md text-on-surface-variant dark:text-slate-400">Avg. Match Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col items-center text-center gap-md mb-xl">
          <h2 className="font-headline-lg text-headline-lg dark:text-white">Smart Features for Instant Recovery</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-slate-400 max-w-2xl">Leveraging state-of-the-art neural networks to bridge the gap between lost belongings and their owners.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 grid-rows-2 gap-lg h-auto md:h-[600px]">
          {/* Visual Recognition Card */}
          <div className="md:col-span-7 md:row-span-1 glass-card p-xl rounded-[32px] overflow-hidden relative group">
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-md">
                  <span className="material-symbols-outlined text-primary dark:text-primary-fixed">center_focus_weak</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm dark:text-white">Visual AI Recognition</h3>
                <p className="font-body-md text-on-surface-variant dark:text-slate-400 max-w-md">Upload a photo and our AI identifies brand, model, color, and unique features instantly with high precision.</p>
              </div>
            </div>
            <img className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-10 group-hover:opacity-20 transition-opacity dark:opacity-20 dark:group-hover:opacity-30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDESO_Z_dAMBHuUMwr25WUzInXVYc7EAs1h3OfdA0zNagoOS16BEzogz6hQ7HuixhRE8hlUcaokZTxSfhnUleIrtwt6D9m94Pm5TMonED-2sDt_FmSsnig6ku_-Yp2Ux-ZVTjgFTBo_1ec2bn1NQawDsW4LCUGBpU7kyn67-peS0ayoMGHfZupXm2kWO1YFSbyB3gBwCJ0ecPEPYT-fEroRzDp1oL4BlxH5807Srq3VjZhvjnKb826uABCrCY0CBqVyOl0jexY61dA" alt="Gadgets" />
          </div>
          {/* Global Network Card */}
          <div className="md:col-span-5 md:row-span-2 bg-gradient-to-br from-primary to-secondary dark:from-primary/80 dark:to-secondary/80 p-xl rounded-[32px] text-on-primary relative overflow-hidden shadow-xl">
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-md">
                <span className="material-symbols-outlined text-white">language</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md mb-sm text-white">Global Search Ecosystem</h3>
                <p className="font-body-md text-white/80">Connected to airports, transit systems, and public venues worldwide, creating a unified recovery network.</p>
              </div>
              <div className="mt-xl flex flex-col gap-sm">
                <div className="flex items-center gap-md bg-white/10 p-md rounded-xl">
                  <span className="material-symbols-outlined text-white">flight_takeoff</span>
                  <span className="font-label-md text-white">Airport Integration</span>
                </div>
                <div className="flex items-center gap-md bg-white/10 p-md rounded-xl">
                  <span className="material-symbols-outlined text-white">train</span>
                  <span className="font-label-md text-white">Public Transit Hubs</span>
                </div>
              </div>
            </div>
          </div>
          {/* Intelligent Matching Card */}
          <div className="md:col-span-7 md:row-span-1 glass-card p-xl rounded-[32px] flex items-center gap-lg">
            <div className="flex-1">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-md">
                <span className="material-symbols-outlined text-primary dark:text-primary-fixed">psychology</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-sm dark:text-white">Intelligent Matching</h3>
              <p className="font-body-md text-on-surface-variant dark:text-slate-400">Cross-references descriptions, metadata, and locations to provide high-probability matches within seconds.</p>
            </div>
            <div className="hidden sm:flex items-center justify-center w-32 h-32 bg-primary-fixed/30 dark:bg-primary-fixed/10 rounded-full">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-[48px] animate-pulse">join_inner</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-surface-container-lowest dark:bg-slate-900 border-y border-outline-variant/10">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <h2 className="font-headline-lg text-headline-lg text-center mb-16 dark:text-white">The Path to Recovery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
            {[
              { num: '01', title: 'Describe & Upload', text: 'Snap a photo or describe the item. Our AI analyzes 50+ visual data points instantly.' },
              { num: '02', title: 'AI Scan & Match', text: 'Our engine searches millions of global reports to find the perfect match in real-time.' },
              { num: '03', title: 'Direct Recovery', text: 'Coordinate a secure pickup or tracked shipment once identity is verified.' }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center mb-md border-2 border-primary/20 group-hover:bg-primary/10 transition-colors">
                  <span className="text-headline-md font-bold text-primary dark:text-primary-fixed">{step.num}</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm dark:text-white">{step.title}</h3>
                <p className="font-body-md text-on-surface-variant dark:text-slate-400">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex flex-col items-center text-center gap-md mb-16">
            <span className="font-label-md text-label-md text-secondary dark:text-secondary-fixed-dim uppercase tracking-wider font-bold">Community Success</span>
            <h2 className="font-headline-lg text-headline-lg dark:text-white">Loved by People, Built for Peace of Mind</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {[
              {
                text: "I lost my camera at JFK. I reported it on FoundAI and within 2 hours I got a match notification. The verification process was so secure and easy!",
                name: "Sarah Jenkins", role: "Freelance Photographer",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnur-2ZgvPjsEZltTuZ3P_cY8oeUxbEkuWkEBNJi_dNsbmhGW3KdLOEzREGiYFUVmqnRQ66sb2vnST3vQFvKk9xRzHqTPcZjuSdlAlS1eLNNGrCV6s5n8Pw-bqhkMpoSIiKxCT8-WyQgpQagtATIplcfP6UJzQ-rTCv6YWq7agoJsAR5pCKeYVnuCZ81xs2JRbEn5TaQKn5kBdSuNoEczdN5CPTSX92S10ZzxgSE6fwdiFADHKxNOymrbkHsohAI9WlGq9oS-XnXA"
              },
              {
                text: "As a venue manager, this tool has saved us hundreds of hours of manual logging. The AI matching is terrifyingly accurate and our guests are thrilled.",
                name: "Marcus Thorne", role: "Opera House Ops Director",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFLCEaDS599VpIqiYR5QfcVsSPBbtqwr_Ojf29Xx9_yFTZFRDMc4EEbgwLOAMaLyb2jHbaeIggtsP2A_RWg_BGSD316OEjKji84ggioDW4dFG1d0VOgFrRvTo3ErP6kQAJqpkv3Vqj59VQTjXBRfBbm72-x2hV9G4dcfr40hg1XfdIXTKkVkaXcNpwcUI18TTZSXolbKiFBL7626lyNVEUEl2oI7m-5a4QwEpj9AmFHdc5I5RV3eaOMiZjaDNxtKogZFGL3hu3pJY",
                extraClass: "scale-105 bg-white/60 dark:bg-slate-800/80"
              },
              {
                text: "Recovered my wedding ring which I thought was gone forever. FoundAI's image recognition found it in a different city's local police depot!",
                name: "Elena Rodriguez", role: "Graduate Student",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZDnu6r8f9llF4GqZY9epNII87AWm3ao0593pLuIUEjl04p7XXFpSoZz2E8iv_m8scJWicWm4-7-j2Nt70S9UgnkGSQ2pzreZxWgv78-nKlwOxYlIrUkIfhSZjEm0dr7qtYVzE9C3rkos_2_9a6fOaC3ytl_kJ5fzN1svk72pumN13uaOn8GS5Es8fuUxxV_qCtoMnyZH9D77neF2Uhryo7NRS5-QORVpsSsjymetif0AeaqZ90Nj-Hfw7Sts3NR1YNZsyvx9fSl0"
              }
            ].map((test, i) => (
              <div key={i} className={`glass-card p-xl rounded-3xl border border-white/40 dark:border-white/10 shadow-xl ${test.extraClass || ''}`}>
                <div className="flex gap-xs mb-md">
                  {[...Array(5)].map((_, idx) => (
                    <span key={idx} className="material-symbols-outlined text-secondary dark:text-secondary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="font-body-md italic text-on-surface dark:text-slate-300 mb-lg">"{test.text}"</p>
                <div className="flex items-center gap-md">
                  <img src={test.img} alt="User Profile" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-label-md font-bold dark:text-white">{test.name}</p>
                    <p className="text-[12px] text-on-surface-variant dark:text-slate-400">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
