import styled from "styled-components";
import { HeaderComponent } from "./ui/header";
import { SidebarComponent } from "./ui/sidebar";
import { PackageCard } from "./ui/package-card";

export const DashboardComponent = () => {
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
                        </Head>
                        <Packages>
                            <PackageCard/>
                            <PackageCard/>
                        </Packages>
                    </MainContent>
                </Dashboard>
            </PageContainer>
        </>
    )
}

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
    width: 80vw;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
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

const Packages = styled.div`
    width: 100%;
    height: 80vh;
    
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-start;
    text-align: left;
    margin: 0;
    padding: 0;
`
