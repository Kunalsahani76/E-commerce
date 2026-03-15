import { createContext, type ReactNode, useContext, useMemo, useState } from 'react';
import { AppUser } from '../types/commerce';
import {
  getStoredUser,
  requestPhoneOtp as apiRequestPhoneOtp,
  signInWithGmail as apiSignInWithGmail,
  storeUser,
  verifyPhoneOtp as apiVerifyPhoneOtp,
} from '../services/commerceApi';

type AuthContextValue = {
  user: AppUser | null;
  isAuthDialogOpen: boolean;
  setIsAuthDialogOpen: (open: boolean) => void;
  signInWithGmail: (name: string, email: string) => Promise<void>;
  requestPhoneOtp: (phone: string) => Promise<string>;
  verifyPhoneOtp: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(() => getStoredUser());
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);

  const signInWithGmail = async (name: string, email: string) => {
    const signedInUser = await apiSignInWithGmail(name, email);
    setUser(signedInUser);
    storeUser(signedInUser);
    setIsAuthDialogOpen(false);
  };

  const requestPhoneOtp = async (phone: string) => {
    const response = await apiRequestPhoneOtp(phone);
    return response.message;
  };

  const verifyPhoneOtp = async (phone: string, otp: string) => {
    const signedInUser = await apiVerifyPhoneOtp(phone, otp);
    setUser(signedInUser);
    storeUser(signedInUser);
    setIsAuthDialogOpen(false);
  };

  const logout = () => {
    setUser(null);
    storeUser(null);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthDialogOpen,
      setIsAuthDialogOpen,
      signInWithGmail,
      requestPhoneOtp,
      verifyPhoneOtp,
      logout,
    }),
    [user, isAuthDialogOpen],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
