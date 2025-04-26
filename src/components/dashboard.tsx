import { useState } from "react"; // ← Add this at the top
import styled from "styled-components";
import { HeaderComponent } from "./ui/header";
import { SidebarComponent } from "./ui/sidebar";
import { ImportPackagesSection } from "./ui/import-packages-section";
import { MyPackagesSection } from "./ui/my-packages-section";

export const DashboardComponent = () => {
    const [activeTab, setActiveTab] = useState("my-packages"); // ← state for active section

    return (
        <>
            <PageContainer>
                <HeaderComponent/>
                <Dashboard>
                    <SidebarComponent/>
                    <MainContent>
                        <Head>
                            <h1>Dashboard</h1>
                            <p>View and manage your imported packages</p>
                            <ButtonGroup>
                                <button
                                    className={activeTab === "my-packages" ? "active" : ""}
                                    onClick={() => setActiveTab("my-packages")}
                                >
                                    My Packages
                                </button>
                                <button
                                    className={activeTab === "import-packages" ? "active" : ""}
                                    onClick={() => setActiveTab("import-packages")}
                                >
                                    Import Packages
                                </button>
                            </ButtonGroup>
                        </Head>

                        {activeTab === "my-packages" && (
                            <MyPackagesSection/>
                        )}

                        {activeTab === "import-packages" && (
                            <ImportPackagesSection/>
                        )}
                    </MainContent>
                </Dashboard>
            </PageContainer>
        </>
    );
};


// Styled Components
const PageContainer = styled.header`
  width: 100%;
  height: 100%;
  
  background-color: var(--solid-background);
  background-image: url('/assets/cocktail-bar-bg.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
`

const Dashboard = styled.section`
    height: 93vh;
    width: 100%;
    
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: stretch;
    text-align: center;
    margin: 0;
    padding: 0;

`
const MainContent = styled.main`
    height: 100%;
    width: 100%;
    
    display: flex;
    flex-direction: column;
    justify-content: top;
    align-items: center;
    text-align: center;
    margin: 0;
    padding: 0 1.5rem 0 1.5rem;

    background-color: var(--background);

    h1 {
        font-size: 3rem;
    }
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
    margin-top: 1rem;
    display: flex;
    gap: 1rem;

    button {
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
    }

    button.active {
        background-color: var(--solid-background);
        color: var(--primary-text);
    }
`;