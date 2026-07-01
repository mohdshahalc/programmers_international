import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const loginId = event.target.loginId.value;
    const password = event.target.password.value;

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ loginId, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('token', data.token);
      localStorage.setItem('userProfile', JSON.stringify(data.profile));
      navigate('/dashboard');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfaf9] px-4 pt-24 pb-8 sm:pt-28 md:px-margin-desktop flex items-center justify-center fade-in">
      <section className="mx-auto flex w-full max-w-[340px] flex-col sm:max-w-[380px]">
        <Link to="/" className="mb-6 flex justify-center">
          <img src="/logo.png" alt="Bharath Marriage" className="h-12 w-auto object-contain" />
        </Link>

        <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm sm:p-5">
          <div className="mb-4 text-center sm:mb-5">
            <h1 className="font-display-lg text-xl text-charcoal-text sm:text-2xl">Login</h1>
            <p className="mt-0.5 text-[10px] text-soft-gray sm:mt-1 sm:text-[11px]">Welcome back</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3">
            <div>
              <label htmlFor="loginId" className="mb-1 block text-[9px] font-semibold text-charcoal-text sm:text-[10px]">
                Email or mobile number
              </label>
              <input
                id="loginId"
                name="loginId"
                type="text"
                required
                placeholder="Enter email or mobile"
                className="h-8 w-full rounded-md border border-slate-200 bg-white px-2.5 text-[11px] text-charcoal-text outline-none transition placeholder:text-soft-gray/55 focus:border-deep-maroon focus:ring-1 focus:ring-deep-maroon sm:h-9 sm:text-xs"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-[9px] font-semibold text-charcoal-text sm:text-[10px]">
                Password
              </label>
              <div className="flex h-8 items-center rounded-md border border-slate-200 bg-white px-2.5 transition focus-within:border-deep-maroon focus-within:ring-1 focus-within:ring-deep-maroon sm:h-9">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter password"
                  className="min-w-0 flex-1 border-none bg-transparent text-[11px] text-charcoal-text outline-none placeholder:text-soft-gray/55 sm:text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-soft-gray transition hover:bg-slate-50 hover:text-charcoal-text sm:h-7 sm:w-7"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <span className="material-symbols-outlined text-[15px] sm:text-[16px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <a href="#forgot-password" className="text-[10px] font-semibold text-deep-maroon hover:text-primary sm:text-[11px]">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="h-8 w-full rounded-md bg-deep-maroon text-[11px] font-semibold text-white shadow-sm transition hover:bg-primary active:scale-[0.99] sm:h-9 sm:text-xs"
            >
              Login
            </button>
          </form>

          <p className="mt-4 text-center text-[10px] text-soft-gray sm:mt-5 sm:text-[11px]">
            New here?{' '}
            <Link to="/" className="font-semibold text-deep-maroon hover:text-primary">
              Create account
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
