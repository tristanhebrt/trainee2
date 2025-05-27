import styled from "styled-components";
import { HeaderComponent } from "../ui/header";
import { SidebarComponent } from "../ui/sidebar";
import { SearchBarComponent } from "../ui/search-bar";
import { RefreshButtonComponent } from "../ui/refresh-button";
import { PackagesSection } from "./all-packages-section";

export const PackagesPageComponent = () => {    
    return (
        <>
            <PageContainer>
                <HeaderComponent/>
                <Dashboard>
                    <SidebarComponent/>
                    <MainContent>
                        <Head>
                            <h1>Packages</h1>
                            <p>Browse all available packages</p>
                            <SearchBarComponent/>
                            <RefreshButtonComponent/>
                        </Head>
                        <PackagesSection/>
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
  background-attachment: fixed;
`

const Dashboard = styled.section`
    height: auto;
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
    min-height: 93vh;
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