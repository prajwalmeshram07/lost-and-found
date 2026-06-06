import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest dark:bg-slate-900 border-t border-outline-variant/30 mt-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-margin-mobile md:px-margin-desktop py-xl max-w-max-width mx-auto w-full gap-xl md:gap-0">
        <div className="flex flex-col gap-sm">
          <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">FoundAI</span>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-400 max-w-xs">Smart recovery for the things that matter most. Powered by next-gen AI.</p>
          <p className="font-label-sm text-label-sm text-on-surface-variant dark:text-slate-500 mt-md">© 2024 FoundAI. Powered by AI.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-xl">
          <div className="flex flex-col gap-sm">
            <span className="font-label-md text-primary dark:text-primary-fixed font-bold">Company</span>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">About</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Careers</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Press</Link>
          </div>
          <div className="flex flex-col gap-sm">
            <span className="font-label-md text-primary dark:text-primary-fixed font-bold">Product</span>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Features</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Enterprise</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Privacy</Link>
          </div>
          <div className="flex flex-col gap-sm">
            <span className="font-label-md text-primary dark:text-primary-fixed font-bold">Support</span>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Help Center</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Contact</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Status</Link>
          </div>
          <div className="flex flex-col gap-sm">
            <span className="font-label-md text-primary dark:text-primary-fixed font-bold">Legal</span>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Terms</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">Cookie Policy</Link>
            <Link to="#" className="font-label-md text-on-surface-variant dark:text-slate-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors">GDPR</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
