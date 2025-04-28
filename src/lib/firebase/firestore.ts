import { db } from "./config"
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  arrayUnion,
  arrayRemove,
  type Timestamp,
} from "firebase/firestore"
import type { User } from "firebase/auth"

// User Management
export const createUserIfNotExists = async (user: User) => {
  const userRef = doc(db, "users", user.uid)
  const userSnap = await getDoc(userRef)

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      role: "user", // Default role
      createdAt: serverTimestamp(),
      importedPackages: [],
    })
  }
}

export const getUserRole = async (userId: string) => {
  const userRef = doc(db, "users", userId)
  const userSnap = await getDoc(userRef)

  if (userSnap.exists()) {
    return userSnap.data().role || "user"
  }

  return "user" // Default role
}

export const getAllUsers = async () => {
  const usersRef = collection(db, "users")
  const usersSnap = await getDocs(usersRef)

  return usersSnap.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }))
}

// Update user role
export async function updateUserRole(userId: string, role: string) {
  try {
    const userRef = doc(db, "users", userId)

    await updateDoc(userRef, {
      role,
    })

    return true
  } catch (error) {
    console.error("Error updating user role:", error)
    throw error
  }
}

