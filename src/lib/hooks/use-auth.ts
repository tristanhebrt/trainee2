import { useState, useEffect } from "react";
import { auth } from "../firebase"; // Import your Firebase config
import { onAuthStateChanged, User } from "firebase/auth";
import { getUserRole } from "../firebase"; // Function to get role from Firestore
import { useNavigate } from "react-router-dom";

interface UseAuthResult {
  user: User | null;
  role: string; // Role should be part of the returned data
  loading: boolean;
}

export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string>("user"); // Default to 'user'
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);

        // Check if the role is already in localStorage
        const storedRole = localStorage.getItem("role");

        if (storedRole) {
          setRole(storedRole); // Use the stored role
        } else {
          // If role is not in localStorage, fetch it from Firestore
          try {
            const userRole = await getUserRole(currentUser.uid);
            setRole(userRole);
            localStorage.setItem("role", userRole); // Store role in localStorage
          } catch (error) {
            console.error("Error fetching user role:", error);
          }
        }
      } else {
        setUser(null);
        setRole("user"); // Default role if no user is signed in
        localStorage.removeItem("role"); // Clear role from localStorage on logout
      }
      setLoading(false);
    });

    // Cleanup subscription on component unmount
    return () => unsubscribe();
  }, []);

  return { user, role, loading };
}
