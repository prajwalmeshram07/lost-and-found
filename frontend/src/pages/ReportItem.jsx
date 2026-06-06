import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useSelector } from 'react-redux';

const ReportItem = ({ type }) => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  
  const isLost = type === 'lost';
  const totalSteps = 3;

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Electronics',
    brand: '',
    description: '',
    primaryColor: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    time: ''
  });
  
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const colors = [
    'bg-black', 'bg-white', 'bg-blue-500', 'bg-red-500', 
    'bg-yellow-500', 'bg-green-500', 'bg-gradient-to-tr from-purple-500 to-pink-500'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      setError('You must be logged in to report an item.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      data.append('title', formData.title || `${formData.brand} ${formData.category}`);
      data.append('category', formData.category);
      data.append('location', formData.location || 'Unknown Location');
      data.append(isLost ? 'dateLost' : 'dateFound', formData.date);
      data.append('description', formData.description + (formData.primaryColor ? ` (Color: ${formData.primaryColor})` : ''));
      if (image) {
        data.append('images', image);
      }

      const endpoint = isLost ? '/items/lost' : '/items/found';
      await api.post(endpoint, data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <main className="pt-32 pb-xl px-margin-mobile md:px-margin-desktop max-w-[900px] mx-auto animate-fade-in w-full">
      {/* Progress Stepper */}
      <div className="mb-xl">
        <div className="flex justify-between items-center relative mb-4">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-container-high -z-10 -translate-y-1/2 rounded-full"></div>
          <div 
            className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-500" 
            style={{ width: `${percentage}%` }}
          ></div>
          
          {/* Step 1: Photos */}
          <div className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${currentStep >= 1 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant'}`}>
              {currentStep > 1 ? <span className="material-symbols-outlined">check</span> : '1'}
            </div>
            <span className={`font-label-md text-label-md ${currentStep >= 1 ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>Photos</span>
          </div>

          {/* Step 2: Details */}
          <div className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${currentStep >= 2 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant'}`}>
              {currentStep > 2 ? <span className="material-symbols-outlined">check</span> : '2'}
            </div>
            <span className={`font-label-md text-label-md ${currentStep >= 2 ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>Details</span>
          </div>

          {/* Step 3: Location */}
          <div className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${currentStep >= 3 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant'}`}>
              3
            </div>
            <span className={`font-label-md text-label-md ${currentStep >= 3 ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>Location</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg">
          <p className="text-red-700 dark:text-red-400 font-label-md">{error}</p>
        </div>
      )}

      {/* Form Canvas */}
      <div className="glass-card rounded-xl p-lg md:p-xl min-h-[500px] flex flex-col">
        <div className="flex-grow">
          {/* Step 1: Photos */}
          {currentStep === 1 && (
            <div className="space-y-lg animate-fade-in">
              <div className="text-center mb-md">
                <h1 className="font-headline-lg text-headline-lg text-on-surface dark:text-white">Upload Item Images</h1>
                <p className="font-body-md text-on-surface-variant dark:text-slate-400">AI will use these photos to cross-reference {isLost ? 'found' : 'lost'} items automatically.</p>
              </div>
              
              <label className="border-2 border-dashed border-outline-variant/50 rounded-xl p-xl flex flex-col items-center justify-center bg-surface-container-lowest/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer group h-64">
                <div className="ai-pulse bg-primary-container/10 p-md rounded-full mb-md group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-[48px]">add_a_photo</span>
                </div>
                <p className="font-headline-md text-headline-md text-primary mb-2">Drag & drop files here</p>
                <p className="font-body-md text-on-surface-variant dark:text-slate-400">or click to browse from your device</p>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
              
              {imagePreview && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-md mt-4">
                  <div className="relative group aspect-square rounded-lg overflow-hidden border border-outline-variant/30">
                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                    <button type="button" onClick={() => { setImage(null); setImagePreview(null); }} className="absolute top-1 right-1 bg-white/80 dark:bg-slate-800/80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-error" style={{ fontSize: '18px' }}>close</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Item Details */}
          {currentStep === 2 && (
            <div className="space-y-lg animate-fade-in">
              <div className="text-center mb-md">
                <h1 className="font-headline-lg text-headline-lg text-on-surface dark:text-white">Item Specifics</h1>
                <p className="font-body-md text-on-surface-variant dark:text-slate-400">Provide details to narrow down the search results.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div className="col-span-full space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300">Item Title</label>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full bg-surface-container-low dark:bg-slate-800 border border-outline-variant/30 rounded-lg p-md font-body-md input-glow focus:ring-primary focus:border-primary outline-none text-on-surface dark:text-white" placeholder="e.g. Apple Charger" />
                </div>
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300">Category</label>
                  <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-surface-container-low dark:bg-slate-800 border border-outline-variant/30 rounded-lg p-md font-body-md input-glow focus:ring-primary focus:border-primary outline-none text-on-surface dark:text-white">
                    <option>Electronics</option>
                    <option>Keys & Wallets</option>
                    <option>Pets</option>
                    <option>Documents</option>
                    <option>Bags & Luggage</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300">Brand (if any)</label>
                  <input type="text" name="brand" value={formData.brand} onChange={handleChange} className="w-full bg-surface-container-low dark:bg-slate-800 border border-outline-variant/30 rounded-lg p-md font-body-md input-glow focus:ring-primary focus:border-primary outline-none text-on-surface dark:text-white" placeholder="e.g. Apple, Nike, Sony" />
                </div>
                <div className="col-span-full space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300">Description</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} className="w-full bg-surface-container-low dark:bg-slate-800 border border-outline-variant/30 rounded-lg p-md font-body-md input-glow focus:ring-primary focus:border-primary outline-none text-on-surface dark:text-white resize-none" placeholder="Mention any distinguishing marks, scratches, or unique features..." rows="4"></textarea>
                </div>
                <div className="col-span-full space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300">Primary Color</label>
                  <div className="flex gap-md flex-wrap">
                    {colors.map((colorClass, idx) => (
                      <button 
                        key={idx} 
                        type="button" 
                        onClick={() => setFormData({ ...formData, primaryColor: colorClass })}
                        className={`w-10 h-10 rounded-full ${colorClass} border-2 ${colorClass === 'bg-white' ? 'border-outline-variant/30' : 'border-white dark:border-slate-800'} shadow-sm ring-2 ${formData.primaryColor === colorClass ? 'ring-primary' : 'ring-transparent'} transition-all`}
                      ></button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Location & Time */}
          {currentStep === 3 && (
            <div className="space-y-lg animate-fade-in">
              <div className="text-center mb-md">
                <h1 className="font-headline-lg text-headline-lg text-on-surface dark:text-white">Where & When?</h1>
                <p className="font-body-md text-on-surface-variant dark:text-slate-400">The AI uses proximity data to match your report with local logs.</p>
              </div>
              
              <div className="space-y-lg">
                <div className="w-full h-[300px] rounded-xl overflow-hidden relative border border-outline-variant/30 group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp-P-wQ96yiKFAFup38FXdCToOE79X0Qz1fhiNUWnkgODxrdmDyQ8OxfPfCzYSClUy8UntMpYFQTINefoMvi9SwRE0k81RUSihFuaFI0D-Jrc0eruSZ3SdNIP-4dJb6OLvrdcW-SI_ok86XwtHVyoOSLMo1P2xgzKI9bpEIZ2yD3BK2zmaOIENnh4c2FqvLXyC-kNW3r3JHhyzIvRbPicsbX71l4-H0R6eyhN49FyH7PCMt3gNBnTokpc8_3E5gqwyRQX_XBbt7oU" alt="Map View" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary/10 pointer-events-none transition-opacity group-hover:opacity-0"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-xl shadow-primary/40 animate-bounce">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                  </div>
                  <div className="absolute bottom-md left-md right-md glass-card p-sm rounded-lg flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary">search</span>
                    <input type="text" name="location" value={formData.location} onChange={handleChange} className="bg-transparent border-none focus:ring-0 w-full font-label-md text-label-md outline-none text-on-surface dark:text-white" placeholder="Search for street name or landmark..." />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="space-y-2">
                    <label className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300">Date {isLost ? 'Lost' : 'Found'}</label>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-surface-container-low dark:bg-slate-800 border border-outline-variant/30 rounded-lg p-md font-body-md input-glow focus:ring-primary focus:border-primary outline-none text-on-surface dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300">Approximate Time</label>
                    <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full bg-surface-container-low dark:bg-slate-800 border border-outline-variant/30 rounded-lg p-md font-body-md input-glow focus:ring-primary focus:border-primary outline-none text-on-surface dark:text-white" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-xl pt-lg border-t border-outline-variant/20">
          <button 
            type="button" 
            onClick={prevStep}
            className={`px-lg py-md font-label-md text-label-md text-on-surface-variant dark:text-slate-300 hover:text-primary transition-all flex items-center gap-sm ${currentStep === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Back
          </button>
          
          <button 
            type="button" 
            onClick={nextStep}
            disabled={loading}
            className="bg-gradient-to-r from-primary to-secondary text-white px-xl py-md rounded-full font-headline-md text-headline-md shadow-lg shadow-primary/20 hover:scale-105 transition-all flex items-center gap-sm disabled:opacity-50"
          >
            {loading ? 'Processing...' : (currentStep === totalSteps ? 'Submit Report' : 'Next')}
            {!loading && <span className="material-symbols-outlined">{currentStep === totalSteps ? 'send' : 'arrow_forward'}</span>}
          </button>
        </div>
      </div>

      {/* Success/Confirmation Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-surface/90 dark:bg-slate-900/90 backdrop-blur-xl z-[100] flex items-center justify-center p-md animate-fade-in">
          <div className="glass-card max-w-md w-full p-xl rounded-xl text-center space-y-md border border-white/20">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-lg">
              <span className="material-symbols-outlined text-[48px] text-primary">check_circle</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white">Report Submitted!</h2>
            <p className="font-body-md text-on-surface-variant dark:text-slate-400">Our AI is now scanning local databases and {isLost ? 'found' : 'lost'} item reports. We'll notify you as soon as a match is detected.</p>
            <div className="pt-md">
              <button onClick={() => navigate('/dashboard')} className="w-full bg-primary text-white py-md rounded-full font-headline-md text-headline-md shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default ReportItem;
