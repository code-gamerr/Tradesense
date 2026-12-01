import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, db } from "../services/firebase";
import { createUser, getUser } from "../services/userService";
import { AuthContext } from "./authContextObject";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // If Firebase auth is not configured, set demo user
    if (!auth) {
      console.warn("⚠️ Running in demo mode without Firebase");
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log("Auth state changed:", firebaseUser ? "User logged in" : "No user");
      
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        let userData = null;
        
        // Only try to get user data if Firestore is configured
        if (db) {
          try {
            userData = await getUser(firebaseUser.uid);
          } catch (err) {
            console.warn("Could not fetch user data from Firestore:", err);
          }
        }
        
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: userData?.name || firebaseUser.email.split("@")[0],
        });
        setError("");
        console.log("User set successfully:", firebaseUser.email);
      } catch (err) {
        console.error("Error in auth state change:", err);
        setError("Failed to load user data");
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const login = useCallback(async (email, password) => {
    if (!auth) {
      setError("Firebase not configured. Please add your Firebase credentials to .env file.");
      throw new Error("Firebase not configured");
    }
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const signup = useCallback(async (email, password, name) => {
    if (!auth) {
      setError("Firebase not configured. Please add your Firebase credentials to .env file.");
      throw new Error("Firebase not configured");
    }
    setError("");
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await createUser(result.user.uid, {
        name,
        email,
      });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    if (!auth) return;
    await signOut(auth);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, error, login, signup, logout }),
    [user, loading, error, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
