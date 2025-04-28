import { useState } from "react";
import styled from "styled-components";
import { HeaderComponent } from "../ui/header";
import { SidebarComponent } from "../ui/sidebar";
import { RefreshButtonComponent } from "../ui/refresh-button";
import { CreatePackageSection } from "./create-package-section";
import { ManageUsersSection } from "./manage-users-section";

export const AdminPageComponent = () => {
    const [activeTab, setActiveTab] = useState("create-package"); // ← state for active section
    
    return (
        <>
            <PageContainer>
                <HeaderComponent/>
                <Dashboard>
                    <SidebarComponent/>
                    <MainContent>
                        <Head>
                            <h1>Admin Panel</h1>
                            <p>Manage packages and users</p>                   
                            <ButtonGroup>
                                <TabButton
                                    className={activeTab === "create-package" ? "active" : ""}
                                    onClick={() => setActiveTab("create-package")}
                                >
                                    Create Package
                                </TabButton>
                                <TabButton
                                    className={activeTab === "manage-users" ? "active" : ""}
                                    onClick={() => setActiveTab("manage-users")}
                                >
                                    User Permissions
                                </TabButton>
                                <RefreshButtonComponent/>
                            </ButtonGroup>
                        </Head>
                        {activeTab === "create-package" && (
                            <CreatePackageSection/>
                        )}

                        {activeTab === "manage-users" && (
                            <ManageUsersSection/>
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
  height: auto;
  
  background-color: var(--solid-background);
  background-image: url('/assets/cocktail-bar-bg.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  background-attachment: fixed;
`

const Dashboard = styled.section`
    min-height: 93vh;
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
    height: auto;
    width: 100%;
    
    display: flex;
    flex-direction: column;
    justify-content: top;
    align-items: center;
    text-align: center;
    margin: 0;
    padding: 0 1.5rem 0 1.5rem;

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