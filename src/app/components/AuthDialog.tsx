import { useState } from 'react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';

export function AuthDialog() {
  const { isAuthDialogOpen, setIsAuthDialogOpen, signInWithGmail, requestPhoneOtp, verifyPhoneOtp } = useAuth();
  const [view, setView] = useState<'login' | 'signup'>('login');
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthDialogOpen) {
    return null;
  }

  const resetState = () => {
    setError('');
    setStatus('');
    setLoading(false);
    setOtpRequested(false);
    setOtp('');
    setIdentifier('');
    setView('login');
  };

  const handleClose = () => {
    setIsAuthDialogOpen(false);
    resetState();
  };

  const normalizedIdentifier = identifier.trim();
  const isEmail = normalizedIdentifier.includes('@');

  const normalizePhoneNumber = (value: string) => {
    const cleaned = value.replace(/[^\d+]/g, '');
    if (!cleaned) {
      return '';
    }
    if (cleaned.startsWith('+')) {
      return cleaned;
    }
    return `+${cleaned}`;
  };

  const isValidE164 = (value: string) => /^\+[1-9]\d{7,14}$/.test(value);

  const handleRequestOtp = async () => {
    setError('');
    setStatus('');
    setLoading(true);
    try {
      if (!normalizedIdentifier) {
        throw new Error('Please enter email or mobile number');
      }
      if (isEmail) {
        if (!normalizedIdentifier.includes('@gmail.com')) {
          throw new Error('Please enter a valid Gmail address');
        }
        const nameFromEmail = normalizedIdentifier.split('@')[0].replace(/[._-]/g, ' ');
        const displayName = nameFromEmail
          .split(' ')
          .filter(Boolean)
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(' ');
        await signInWithGmail(displayName || 'Customer', normalizedIdentifier);
        setStatus('Logged in with Gmail');
      } else {
        const phone = normalizePhoneNumber(normalizedIdentifier);
        if (!isValidE164(phone)) {
          throw new Error('Enter a valid mobile number with country code, e.g. +916386051996');
        }
        const response = await requestPhoneOtp(phone);
        setOtpRequested(true);
        setStatus(response.message || 'OTP sent successfully');
        setIdentifier(phone);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError('');
    setStatus('');
    setLoading(true);
    try {
      const phone = normalizePhoneNumber(normalizedIdentifier);
      if (!isValidE164(phone)) {
        throw new Error('Enter a valid mobile number with country code');
      }
      await verifyPhoneOtp(phone, otp.trim());
      setStatus('Logged in successfully');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupContinue = async () => {
    setError('');
    setStatus('');
    setLoading(true);
    try {
      if (!normalizedIdentifier || isEmail) {
        throw new Error('Please enter a valid mobile number');
      }
      const phone = normalizePhoneNumber(normalizedIdentifier);
      if (!isValidE164(phone)) {
        throw new Error('Enter a valid mobile number with country code, e.g. +916386051996');
      }
      const response = await requestPhoneOtp(phone);
      setStatus(response.message || 'OTP sent successfully');
      setOtpRequested(true);
      setIdentifier(phone);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4">
      <div className="relative grid w-full max-w-4xl overflow-hidden rounded-lg bg-white shadow-2xl md:grid-cols-[320px_1fr]">
        <button
          type="button"
          className="absolute right-3 top-3 z-10 rounded-md px-2 py-1 text-xs font-semibold text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          onClick={handleClose}
        >
          Close
        </button>

        <div className="flex min-h-[420px] flex-col justify-between bg-gradient-to-b from-blue-600 to-blue-700 p-8 text-white">
          <div>
            {view === 'login' ? (
              <>
                <p className="text-4xl font-bold">Login</p>
                <p className="mt-4 text-xl leading-8 text-blue-100">
                  Get access to your Orders, Wishlist and Recommendations
                </p>
              </>
            ) : (
              <>
                <p className="text-4xl font-bold leading-tight">Looks like you&apos;re new here!</p>
                <p className="mt-4 text-xl leading-8 text-blue-100">Sign up with your mobile number to get started</p>
              </>
            )}
          </div>
          <div className="rounded-xl bg-white/10 p-4 text-sm">
            <p className="font-semibold">JK DIGITAL HUB</p>
            <p className="mt-1 text-blue-100">Your trusted appliance and electronics partner.</p>
          </div>
        </div>

        <div className="flex min-h-[420px] flex-col p-8">
          {view === 'login' ? (
            <>
              <form
                className="space-y-5"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (otpRequested && !isEmail) {
                    await handleVerifyOtp();
                    return;
                  }
                  await handleRequestOtp();
                }}
              >
                <input
                  type="text"
                  value={identifier}
                  onChange={(event) => setIdentifier(event.target.value)}
                  placeholder="Enter Email/Mobile number"
                  className="w-full border-0 border-b-2 border-gray-300 px-0 pb-3 pt-2 text-base focus:border-primary focus:outline-none focus:ring-0"
                />

                {otpRequested && !isEmail && (
                  <input
                    type="text"
                    value={otp}
                    onChange={(event) => setOtp(event.target.value)}
                    placeholder="Enter OTP"
                    className="w-full border-0 border-b-2 border-gray-300 px-0 pb-3 pt-2 text-base focus:border-primary focus:outline-none focus:ring-0"
                  />
                )}

                <p className="text-sm leading-6 text-gray-500">
                  By continuing, you agree to JK DIGITAL HUB&apos;s{' '}
                  <span className="font-semibold text-blue-600">Terms of Use</span> and{' '}
                  <span className="font-semibold text-blue-600">Privacy Policy</span>.
                </p>

                <Button
                  type="submit"
                  className="h-12 w-full rounded-sm bg-orange-500 text-base font-semibold hover:bg-orange-600"
                  disabled={loading}
                >
                  {loading ? 'Please wait...' : otpRequested && !isEmail ? 'Verify OTP' : 'Request OTP'}
                </Button>

              </form>

              <button
                type="button"
                className="mt-auto pt-10 text-center text-lg font-semibold text-blue-600"
                onClick={() => {
                  setView('signup');
                  setOtpRequested(false);
                  setOtp('');
                  setError('');
                  setStatus('');
                }}
              >
                New to JK DIGITAL HUB? Create an account
              </button>
            </>
          ) : (
            <form
              className="space-y-5"
              onSubmit={async (event) => {
                event.preventDefault();
                if (otpRequested) {
                  await handleVerifyOtp();
                  return;
                }
                await handleSignupContinue();
              }}
            >
              <input
                type="text"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                placeholder="Enter Mobile number"
                className="w-full border-0 border-b-2 border-gray-300 px-0 pb-3 pt-2 text-base focus:border-primary focus:outline-none focus:ring-0"
              />

              {otpRequested && (
                <input
                  type="text"
                  value={otp}
                  onChange={(event) => setOtp(event.target.value)}
                  placeholder="Enter OTP"
                  className="w-full border-0 border-b-2 border-gray-300 px-0 pb-3 pt-2 text-base focus:border-primary focus:outline-none focus:ring-0"
                />
              )}

              <p className="text-sm leading-6 text-gray-500">
                By continuing, you agree to JK DIGITAL HUB&apos;s{' '}
                <span className="font-semibold text-blue-600">Terms of Use</span> and{' '}
                <span className="font-semibold text-blue-600">Privacy Policy</span>.
              </p>

              <Button
                type="submit"
                className="h-12 w-full rounded-sm bg-orange-500 text-base font-semibold hover:bg-orange-600"
                disabled={loading}
              >
                {loading ? 'Please wait...' : otpRequested ? 'Verify OTP' : 'CONTINUE'}
              </Button>

              <button
                type="button"
                className="h-12 w-full rounded-sm border bg-white text-lg font-semibold text-blue-600 shadow-sm"
                onClick={() => {
                  setView('login');
                  setOtpRequested(false);
                  setOtp('');
                  setError('');
                  setStatus('');
                }}
              >
                Existing User? Log in
              </button>

            </form>
          )}

          {status && <p className="mt-3 text-sm text-green-700">{status}</p>}
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
