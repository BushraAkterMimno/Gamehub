import React, { createContext, useState, useEffect } from "react";
import { auth } from "../firebase/firebase.config";
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
  onAuthStateChanged,
  signOut
} from "firebase/auth";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const provider = new GoogleAuthProvider();

  // Firebase auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Register with email/password
  const registerWithEmailAndPasswordFunc = async (email, password, name) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update profile
    await updateProfile(result.user, { 
        displayName: name, 
        photoURL: "https://i.ibb.co/4pDNDk1/avatar.png"
    });
    
    // Refetch currentUser to get updated info
    const updatedUser = auth.currentUser;
    setUser({ ...updatedUser }); 

    return result;
  };

  // Login with email/password
  const loginWithEmailAndPasswordFunc = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Google sign in
  const googleSignIn = async () => {
    const result = await signInWithPopup(auth, provider);
    setUser(result.user); 
    return result;
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const authData = {
    user,
    loading,
    registerWithEmailAndPasswordFunc,
    loginWithEmailAndPasswordFunc,
    googleSignIn,
    logout,
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;