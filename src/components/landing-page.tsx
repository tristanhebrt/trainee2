import styled from "styled-components";
import { HeaderComponent } from "./ui/header";
import { SignInButton } from "./ui/sign-in-button";

export const LandingPageComponent = () => {
    return (
        <>
            <PageContainer>
                <HeaderComponent/>
                <LandingPage>
                    <h1>Trainee</h1>
                    <p>The restaurant staff training app.</p>
                    <SignInButton/>
                </LandingPage>
            </PageContainer>
        </>
    )
}

// Styled Components
const LandingPage = styled.div`
    height: 90vh;
    width: 100%;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    margin: 0;
    padding: 0;

    background-color: var(--background);

    h1 {
        font-size: 3rem;
    }
`

const PageContainer = styled.header`
  width: 100%;
  height: 100%;
  
  background-color: var(--foreground);
  background-image: url('/assets/cocktail-bar-bg.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
`