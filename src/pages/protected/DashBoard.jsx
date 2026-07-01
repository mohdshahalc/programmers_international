import { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const menuItems = [
  { icon: 'dashboard', label: 'My Home' },
  { icon: 'account_circle', label: 'My Profile' },
  { icon: 'diversity_1', label: 'Partner Preferences' },
  { icon: 'photo_library', label: 'Manage Photos' },
  { icon: 'chat', label: 'Inbox Messages' },
  { icon: 'stars', label: 'Favourite' },
  { icon: 'card_membership', label: 'My Plan' },
  { icon: 'settings', label: 'Account Settings' },
];

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const tabParam = searchParams.get('tab');
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imagePreview, setImagePreview] = useState('');

  const getTabFromParam = (param) => {
    switch (param) {
      case 'profile':
        return 'My Profile';
      case 'preferences':
        return 'Partner Preferences';
      case 'photos':
        return 'Manage Photos';
      case 'inbox':
        return 'Inbox Messages';
      case 'shortlists':
      case 'favourite':
        return 'Favourite';
      case 'plan':
        return 'My Plan';
      case 'settings':
        return 'Account Settings';
      default:
        return 'My Home';
    }
  };

  const [activeItem, setActiveItem] = useState(() => getTabFromParam(tabParam));

  useEffect(() => {
    if (tabParam) {
      setActiveItem(getTabFromParam(tabParam));
    }
  }, [tabParam]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        const response = await fetch('/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          throw new Error('Not authorized');
        }
        const data = await response.json();
        setUser(data);
        setProfile(data.profile);
        setImagePreview(data.profile?.image || '');
      } catch (err) {
        console.error(err);
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('token');
        localStorage.removeItem('userProfile');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [navigate]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const formData = new FormData(e.target);
    const updatedData = Object.fromEntries(formData.entries());

    if (imagePreview) {
      updatedData.image = imagePreview;
    }

    try {
      const response = await fetch('/api/profiles/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const data = await response.json();
      setProfile(data);
      localStorage.setItem('userProfile', JSON.stringify(data));
      alert('Profile updated successfully!');
      setActiveItem('My Home');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderActiveContent = () => {
    if (activeItem === 'My Profile') {
      return (
        <div className="p-6 bg-white rounded-xl border border-slate-200/60 shadow-sm">
          <h3 className="font-bold text-lg text-deep-maroon mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <span className="material-symbols-outlined text-heritage-gold">account_circle</span>
            Edit Profile Details
          </h3>
          <form onSubmit={handleUpdateProfile} className="space-y-4 text-left">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/50 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow bg-slate-200 shrink-0">
                <img
                  src={imagePreview || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120"}
                  alt="Profile Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-charcoal-text uppercase mb-1">Profile Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="text-xs text-slate-500 file:mr-3 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[11px] file:font-semibold file:bg-deep-maroon/10 file:text-deep-maroon hover:file:bg-deep-maroon/20 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Full Name</label>
                <input
                  name="name"
                  type="text"
                  defaultValue={profile?.name || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Profession</label>
                <input
                  name="profession"
                  type="text"
                  defaultValue={profile?.profession || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Education</label>
                <input
                  name="education"
                  type="text"
                  defaultValue={profile?.education || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Income</label>
                <input
                  name="income"
                  type="text"
                  defaultValue={profile?.income || ''}
                  placeholder="e.g. Rs. 12 - 15 LPA"
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Religion</label>
                <input
                  name="religion"
                  type="text"
                  defaultValue={profile?.religion || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Caste</label>
                <input
                  name="caste"
                  type="text"
                  defaultValue={profile?.caste || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Marital Status</label>
                <select
                  name="maritalStatus"
                  defaultValue={profile?.maritalStatus || 'Never Married'}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon bg-white"
                >
                  <option value="Never Married">Never Married</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                  <option value="Awaiting Divorced">Awaiting Divorced</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">City / Location</label>
                <input
                  name="location"
                  type="text"
                  defaultValue={profile?.location || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">State</label>
                <input
                  name="state"
                  type="text"
                  defaultValue={profile?.state || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-charcoal-text uppercase mb-1">Height (e.g., 5'11")</label>
                <input
                  name="height"
                  type="text"
                  defaultValue={profile?.height || ''}
                  className="w-full border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveItem('My Home')}
                className="py-2 px-5 rounded-lg border border-slate-200 text-slate-500 text-xs font-semibold hover:bg-slate-50 transition active:scale-95"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="py-2 px-6 rounded-lg bg-deep-maroon hover:bg-primary text-white text-xs font-semibold shadow transition active:scale-95"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      );
    }

    if (activeItem === 'My Home') {
      return (
        <div className="p-6 bg-white rounded-xl border border-slate-200/60 shadow-sm space-y-6">
          <div className="pb-4 border-b border-slate-100 text-left">
            <h3 className="font-bold text-lg text-charcoal-text">Welcome back, {profile?.name}!</h3>
            <p className="text-xs text-soft-gray mt-1">Here is a quick overview of your profile activities.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="material-symbols-outlined text-[32px] text-deep-maroon mb-1">visibility</span>
              <h4 className="font-bold text-sm text-charcoal-text">148</h4>
              <p className="text-[10px] text-soft-gray font-medium uppercase tracking-wider">Profile Views</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="material-symbols-outlined text-[32px] text-heritage-gold mb-1">favorite</span>
              <h4 className="font-bold text-sm text-charcoal-text">32</h4>
              <p className="text-[10px] text-soft-gray font-medium uppercase tracking-wider">Interested Members</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="material-symbols-outlined text-[32px] text-emerald-600 mb-1">mark_email_unread</span>
              <h4 className="font-bold text-sm text-charcoal-text">5</h4>
              <p className="text-[10px] text-soft-gray font-medium uppercase tracking-wider">New Messages</p>
            </div>
          </div>

          <div className="bg-[#fcfbf9] rounded-xl p-4 border border-heritage-gold/10 text-left flex items-start gap-3">
            <span className="material-symbols-outlined text-heritage-gold text-[20px] mt-0.5">info</span>
            <div>
              <h4 className="font-bold text-xs text-charcoal-text">Complete Your Profile preferences</h4>
              <p className="text-[11px] text-soft-gray mt-0.5 leading-normal">
                Adding detailed partner preferences helps our automated algorithm show you highly compatible matches. Get up to 3x more views!
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 bg-white rounded-xl border border-slate-200/60 shadow-sm min-h-[300px] flex flex-col justify-center items-center text-center">
        <span className="material-symbols-outlined text-[48px] text-slate-300 mb-3">
          {menuItems.find(item => item.label === activeItem)?.icon || 'dashboard'}
        </span>
        <h3 className="font-bold text-base text-charcoal-text mb-1">{activeItem}</h3>
        <p className="text-slate-400 text-xs max-w-xs">
          Content for {activeItem} is temporarily unavailable.
        </p>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <span className="animate-spin h-10 w-10 border-4 border-deep-maroon border-t-transparent rounded-full"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fbfaf9] via-rose-50/20 to-amber-50/10 text-charcoal-text pt-24 md:pt-28 pb-16">
      <Helmet>
                    <title>Verified Bride & Groom Matches in Kerala | Bharath Marriage</title>
                    <meta
                      name="description"
                      content="Browse verified bride and groom profiles and discover compatible matrimonial matches across Kerala."
                    />
                  </Helmet>
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop w-full">
        
        {/* Mobile Horizontal Tabs Selector */}
        <div className="md:hidden flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hidden border-b border-slate-100 shrink-0">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer ${
                activeItem === item.label
                  ? 'bg-deep-maroon text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-charcoal-text/85'
              }`}
            >
              <span className="material-symbols-outlined text-[14px] leading-none">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Dashboard Grid */}
        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          
          {/* LEFT COLUMN: Sidebar (Desktop only) */}
          <aside className="hidden md:flex flex-col gap-6 sticky top-24 self-start">
            
            {/* User Profile Mini-Details Card */}
            <div className="rounded-xl border border-slate-200/60 bg-white p-5 shadow-sm text-center">
              <div className="flex flex-col items-center">
                
                {/* Visual Profile Circular Ring */}
                <div className="relative mb-3 flex items-center justify-center">
                  <svg className="w-24 h-24 transform -rotate-90">
                    <circle 
                      cx="48" 
                      cy="48" 
                      r="42" 
                      className="text-slate-100" 
                      strokeWidth="6" 
                      fill="transparent" 
                      stroke="currentColor"
                    />
                    <circle 
                      cx="48" 
                      cy="48" 
                      r="42" 
                      className="text-deep-maroon" 
                      strokeWidth="6" 
                      fill="transparent" 
                      strokeDasharray="264" 
                      strokeDashoffset="39" // representing 85%
                      strokeLinecap="round"
                      stroke="currentColor"
                    />
                  </svg>
                  
                  {/* User Avatar Image inside the Ring */}
                  <div className="absolute w-[76px] h-[76px] rounded-full overflow-hidden border-2 border-white shadow-inner bg-slate-50">
                    <img
                      src={profile?.image || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120"}
                      alt="Logged in user"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Percentage Badge */}
                  <span className="absolute -bottom-1 bg-heritage-gold text-white text-[9px] font-bold py-0.5 px-2.5 rounded-full shadow border border-white">
                    85%
                  </span>
                </div>

                <h2 className="text-base font-bold text-charcoal-text mt-2">{profile?.name || 'Loading...'}</h2>
                <p className="text-[10px] font-semibold text-soft-gray uppercase tracking-wider">ID: {profile?.id || '...'}</p>
                
                <div className="mt-2 text-[10px] text-slate-500 space-y-0.5">
                  <p><span className="font-semibold text-slate-400">Profession:</span> {profile?.profession || 'N/A'}</p>
                  <p><span className="font-semibold text-slate-400">Member Since:</span> {profile?.memberSince || 'N/A'}</p>
                </div>
                
                <div className="mt-4 w-full border-t border-slate-100 pt-3 flex justify-between items-center text-xs">
                  <span className="text-soft-gray font-medium">Profile Strength</span>
                  <button 
                    onClick={() => setActiveItem('My Profile')} 
                    className="font-bold text-deep-maroon hover:text-primary transition-colors flex items-center gap-0.5 cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  >
                    Edit Profile
                    <span className="material-symbols-outlined text-[14px]">edit</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar Navigation Options */}
            <div className="rounded-xl border border-slate-200/60 bg-white p-3 shadow-sm">
              <nav className="space-y-1 text-left">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setActiveItem(item.label)}
                    className={`w-full flex items-center gap-3.5 px-4 py-2.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      activeItem === item.label
                        ? 'bg-deep-maroon/5 text-deep-maroon border-l-4 border-deep-maroon rounded-l-none'
                        : 'text-charcoal-text/80 hover:bg-slate-50 hover:text-deep-maroon'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px] leading-none">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Membership/Upgrade Box */}
            <div className="rounded-xl border border-slate-200/60 bg-gradient-to-br from-amber-50/50 to-orange-50/50 p-5 shadow-sm text-left relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-4 translate-y-4">
                <span className="material-symbols-outlined text-[120px] text-heritage-gold">stars</span>
              </div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="material-symbols-outlined text-[24px] text-heritage-gold">workspace_premium</span>
                <span className="text-xs font-bold text-heritage-gold uppercase tracking-wider">Premium Access</span>
              </div>
              <h4 className="text-sm font-bold text-charcoal-text">Upgrade Membership</h4>
              <p className="text-[10px] text-soft-gray leading-normal mt-1 mb-4">
                Unlock matching profiles, view direct phone numbers, initiate direct chat, and highlight your profile.
              </p>
              <button className="w-full bg-gradient-to-r from-deep-maroon to-primary hover:from-primary hover:to-deep-maroon text-white text-[10px] font-bold py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 uppercase tracking-wider text-center cursor-pointer">
                Upgrade Now
              </button>
            </div>

          </aside>

          {/* RIGHT COLUMN: Main Dashboard Content */}
          <main className="min-w-0 flex flex-col text-left">
            {renderActiveContent()}
          </main>
          
        </div>

      </div>

    </div>
  );
}
