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

export const getAllUsers = async () => {
  const usersRef = collection(db, "users");
  const usersSnap = await getDocs(usersRef);

  return usersSnap.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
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

// Function to add a new package to Firestore
export const createPackage = async (
  basicInfo: { name: string; description: string; code: string },
  items: { cocktails: Item[]; beers: Item[]; foods: Item[]; wines: Item[] },
  userId: string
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
      isPublic: true, // Set based on your logic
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

export const createPackageFromFile = async (
  file: File,
  userId: string
): Promise<string> => {
  try {
    const reader = new FileReader();

    // Use a Promise to handle asynchronous file reading
    const fileData = await new Promise<any>((resolve, reject) => {
      reader.onload = () => {
        try {
          const scriptContent = reader.result as string;

          // Create an empty object to hold the exports
          const exports = {};

          // Use Function to safely evaluate the content and return the exports
          const func = new Function("exports", scriptContent + "; return exports;");
          const parsedData = func(exports);

          resolve(parsedData); // Return the parsed data
        } catch (error) {
          reject("Error executing the JavaScript file");
        }
      };

      reader.onerror = () => {
        reject("Error reading the file");
      };

      reader.readAsText(file); // Read the file as text (JavaScript)
    });

    // Debugging: Log the entire fileData structure
    console.log("File Data:", fileData);

    if (!fileData || typeof fileData !== "object") {
      throw new Error("Invalid file structure.");
    }

    // Initialize empty arrays for each category
    const items = {
      beers: [] as Item[],
      wines: [] as Item[],
      cocktails: [] as Item[],
      foods: [] as Item[],
    };

    // Loop over each exported list and categorize it
    for (const key in fileData) {
      const list = fileData[key];
      console.log(`Processing list: ${key}`, list); // Log each list being processed

      // Ensure the list has the expected properties
      if (list && list.listType && Array.isArray(list.items)) {
        switch (list.listType) {
          case 'beer':
            items.beers.push(...list.items); // Push beers into beers array
            break;
          case 'wine':
            items.wines.push(...list.items); // Push wines into wines array
            break;
          case 'cocktail':
            items.cocktails.push(...list.items); // Push cocktails into cocktails array
            break;
          case 'food':
            items.foods.push(...list.items); // Push foods into foods array
            break;
          default:
            console.warn(`Unknown list type: ${list.listType}`);
            break;
        }
      }
    }

    // Debugging: Log the categorized items
    console.log("Categorized Items:", items);

    // Basic info (since it's not in the file, you can hardcode it)
    const basicInfo = {
      name: "Imported Package",
      description: "Package imported from file",
      code: "importedPackage",
    };

    // Now, create the package in the database
    const packageId = await createPackage(basicInfo, items, userId);

    return packageId; // Return the created package ID
  } catch (error) {
    console.error("Error creating package from file:", error);
    throw error; // Rethrow the error for further handling
  }
};
