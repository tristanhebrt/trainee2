import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getAllPackages, getUserImportedPackages } from "../../lib/firebase"; 
import { PackageCard } from "./package-card";

interface Package {
  id: string;
  name: string;
  description?: string;
  code?: string;
}

export function MyPackagesSection() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();

    // Wait for Firebase to resolve current user
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        console.warn("No user logged in.");
        setPackages([]);
        setLoading(false);
        return;
      }

      try {
        // get imported package IDs for this user
        const importedIds = await getUserImportedPackages(user.uid);

        // get all packages
        const allPackages = await getAllPackages();

        // filter only the imported ones
        const importedPackages = allPackages.filter(pkg =>
          importedIds.includes(pkg.id)
        );

        setPackages(importedPackages);
      } catch (error) {
        console.error("Error loading imported packages:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <p>Loading your packages...</p>;

  if (packages.length === 0) {
    return <p>You haven’t imported any packages yet.</p>;
  }

  return (
    <MyPackages>
      {packages.map(pkg => (
        <PackageCard
          key={pkg.id}
          name={pkg.name}
          description={pkg.description}
        />
      ))}
    </MyPackages>
  );
}

// Styled Components
const MyPackages = styled.section`
  max-width: 100%;
  height: auto;

  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  margin: 0;
  padding: 0;
`;
