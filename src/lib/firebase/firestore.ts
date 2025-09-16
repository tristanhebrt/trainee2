import { db } from "./config";
import { v4 as uuidv4 } from 'uuid';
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
  Timestamp,
  arrayUnion,
  arrayRemove
} from "firebase/firestore";
import { Package, Item, List } from './types'; // Ensure you have the correct types for Package and ListItem
import type { User } from "firebase/auth";

// User Management
export const createUserIfNotExists = async (user: User) => {
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      role: "user", // Default role
      createdAt: serverTimestamp(), // This is valid and Firestore will handle it as a timestamp
      importedPackages: [],
    });
  }
};

export const getUserRole = async (userId: string) => {
  const userRef = doc(db, "users", userId);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    return userSnap.data().role || "user";
  }

  return "user"; // Default role
};

// Update user role
export async function updateUserRole(userId: string, role: string) {
  try {
    const userRef = doc(db, "users", userId);

    await updateDoc(userRef, {
      role,
    });

    return true;
  } catch (error) {
    console.error("Error updating user role:", error);
    throw error;
  }
}

export const getAllUsers = async () => {
  const usersRef = collection(db, "users");
  const usersSnap = await getDocs(usersRef);

  return usersSnap.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};


// Import Package
// Get an array of all existing packages
export const getAllPackages = async () => {
  const packagesRef = collection(db, "packages");
  const packagesSnap = await getDocs(packagesRef);

  return packagesSnap.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name,
      description: data.description,
      code: data.code,
    };
  });
};

// Get user's imported packages
export const getUserImportedPackages = async (userId: string) => {
  const userRef = doc(db, "users", userId);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    return userSnap.data().importedPackages || [];
  }

  return []; // Default to empty array
};

// Update user's imported packages (append a package)
export async function updateUserImportedPackages(userId: string, packageId: string) {
  try {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      console.warn("User document does not exist.");
      return false;
    }

    const data = userSnap.data();
    const currentPackages: string[] = data.importedPackages || [];

    if (!currentPackages.includes(packageId)) {
      const updatedPackages = [...currentPackages, packageId];

      await updateDoc(userRef, {
        importedPackages: updatedPackages,
      });
    }

    return true;
  } catch (error) {
    console.error("Error updating user imports:", error);
    throw error;
  }
}

// Function to add a new package to Firestore
export const createPackage = async (
  basicInfo: { name: string; description: string; code: string },
  items: { cocktails: Item[]; beers: Item[]; foods: Item[]; wines: Item[] },
  userId: string,
  isPublicBool: boolean
): Promise<string> => {
  try {
    // Generate a new ID using uuidv4
    const newId = uuidv4();

    // Prepare the package payload
    const payload: Package = {
      id: newId, // Set the ID to the generated UUID
      name: basicInfo.name,
      description: basicInfo.description,
      code: basicInfo.code,
      isPublic: isPublicBool, // Set based on your logic
      createdAt: serverTimestamp() as Timestamp, // Firestore will handle the timestamp
      createdBy: userId, // Using the actual user ID
      lists: {
        cocktails: items.cocktails,
        beers: items.beers,
        foods: items.foods,
        wines: items.wines,
      },
    };

    // Reference to Firestore "packages" collection
    const packagesRef = collection(db, "packages");
    // Create the new document with the generated ID
    const docRef = doc(packagesRef, newId);

    // Save the package to Firestore
    await setDoc(docRef, payload);

    console.log("Package created with ID:", newId);
    return newId; // Return the generated package ID
  } catch (error) {
    console.error("Error creating package:", error);
    throw error; // Handle errors if necessary
  }
};
