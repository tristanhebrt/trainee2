import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getAllPackages } from '../../lib/firebase'; // adjust the path as needed

interface Package {
  id: string;
  name: string;
  description: string;
}

export function PackagesSection() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const allPackages = await getAllPackages();
        setPackages(allPackages);
      } catch (error) {
        console.error("Error fetching packages:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  if (loading) return <p>Loading packages...</p>;

  return (
    <AllPackages>
      {packages.map(pkg => (
        <ImportPackageCard
          key={pkg.id}
          name={pkg.name}
          description={pkg.description}
        />
      ))}
    </AllPackages>
  );
}

function ImportPackageCard({
  name = "Unknown Package",
  description = "No Description",
}: {
  name?: string;
  description?: string;
}) {
  return (
    <CardContainer>
      <h2>{name}</h2>
      <p>{description}</p>
      <button>Import Package</button>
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
`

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
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;
