import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getAuth } from "firebase/auth";
import { 
  getAllPackages, 
  getUserImportedPackages, 
  updateUserImportedPackages 
} from '../../lib/firebase';

// Package interface for TypeScript
interface Package {
  id: string;
  name: string;
  description: string;
}

export function PackagesSection() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [importedPackages, setImportedPackages] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // fetch all packages
        const allPackages = await getAllPackages();
        setPackages(allPackages);

        // fetch user imports
        const auth = getAuth();
        const user = auth.currentUser;
        if (user) {
          const userImports = await getUserImportedPackages(user.uid);
          setImportedPackages(userImports);
        }
      } catch (error) {
        console.error("Error fetching packages:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading packages...</p>;

  // function to update state when a package is imported
  const handlePackageImported = (pkgId: string) => {
    setImportedPackages((prev) => [...prev, pkgId]);
  };

  return (
    <AllPackages>
      {packages.map(pkg => (
        <ImportPackageCard
          key={pkg.id}
          id={pkg.id}
          name={pkg.name}
          description={pkg.description}
          alreadyImported={importedPackages.includes(pkg.id)}
          onImport={handlePackageImported} // pass callback
        />
      ))}
    </AllPackages>
  );
}

function ImportPackageCard({
  id,
  name = "Unknown Package",
  description = "No Description",
  alreadyImported,
  onImport,
}: {
  id: string;
  name?: string;
  description?: string;
  alreadyImported: boolean;
  onImport: (pkgId: string) => void;
}) {
  const handleImport = async () => {
    try {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        alert("You must be logged in to import packages.");
        return;
      }

      await updateUserImportedPackages(user.uid, id);

      // update UI
      onImport(id);

      alert(`Package "${name}" imported successfully!`);
    } catch (error) {
      console.error("Error importing package:", error);
      alert("Failed to import package.");
    }
  };

  return (
    <CardContainer>
      <h2>{name}</h2>
      <p>{description}</p>
      <button onClick={handleImport} disabled={alreadyImported}>
        {alreadyImported ? "Already Imported" : "Import Package"}
      </button>
    </CardContainer>
  );
}

// Styled Components
const AllPackages = styled.section`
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

const CardContainer = styled.div`
  width: auto;
  height: auto;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  text-align: left;

  margin: 1rem;
  border-radius: 10px;
  border: 1px solid var(--accent);

  background-color: var(--solid-background);
  padding: 1rem 2rem;
  color: var(--primary-text);

  h2 {
    font-size: 1.5rem;
    color: var(--primary-text);
  }

  p {
    font-size: 1rem;
    color: var(--secondary-text);
  }

  button {
    width: auto;
    padding: 0.5rem 1rem;
    margin-top: 1rem;
    border: none;
    border-radius: 3px;
    background-color: var(--accent);
    color: var(--solid-background);
    font-size: 0.75rem;
    font-weight: 300;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
      background-color: var(--accent-hover);
    }

    &:disabled {
      background-color: gray;
      cursor: not-allowed;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;
