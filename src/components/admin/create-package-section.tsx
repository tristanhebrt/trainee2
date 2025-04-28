import { useState } from "react";
import styled from "styled-components";
import { ManualCreationSection } from "./manual-creation";
import { ImportFileComponent } from "./import-file";

export function CreatePackageSection() {
    const [activeTab, setActiveTab] = useState("manual-creation"); // ← state for active section

    return (
        <MainContent>
            <Head>
                <h1>Create New Package</h1>
                <p>Create a new package</p>                   
                <ButtonGroup>
                    <TabButton
                        className={activeTab === "manual-creation" ? "active" : ""}
                        onClick={() => setActiveTab("manual-creation")}
                    >
                        Manual Creation
                    </TabButton>
                    <TabButton
                        className={activeTab === "import-file" ? "active" : ""}
                        onClick={() => setActiveTab("import-file")}
                    >
                        Import File
                    </TabButton>
                </ButtonGroup>
            </Head>
            {activeTab === "manual-creation" && (
                <ManualCreationSection/>
            )}

            {activeTab === "import-file" && (
                <ImportFileComponent/>
            )}
        </MainContent>
    )
}

// Styled Components
const MainContent = styled.main`
    width: 100%;
    height: auto;
    
    display: flex;
    flex-direction: column;
    justify-content: top;
    align-items: center;
    text-align: center;
    margin: 0;
    padding: 0 1.5rem 0 1.5rem;
    border-radius: 10px;

    background-color: var(--background);
`

const Head = styled.header`
    width: 100%;
    height: auto;
    
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    text-align: center;
    padding: 1rem;

    h1 {
        font-size: 2rem;
        color: var(--primary-text);
    }

    p {
        font-size: 1rem;
        color: var(--secondary-text);
    }

`
const ButtonGroup = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
`;

const TabButton = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 3px;
  background-color: transparent;
  color: var(--secondary-text);
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 600;
  transition: background-color 0.3s;

  &:hover {
    background-color: var(--accent-hover);
  }

  &.active {
    background-color: var(--solid-background);
    color: var(--primary-text);
  }
`;
