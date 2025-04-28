import { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import styled from "styled-components";
import { HeaderComponent } from "../ui/header";
import { FooterComponent } from "../ui/footer";
import { SignInButton } from "./sign-in-button";
import { signInWithGoogle } from "../../lib/firebase/auth";
import { useAuth } from "../../lib/hooks/use-auth"; 
import { useToast } from "../../lib/hooks/use-toast"; 

export function LandingPageComponent() {
    const { user, loading } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        if (user) {
            navigate("/dashboard");
        }
    }, [user, navigate]);

    const handleSignIn = async () => {
        try {
            await signInWithGoogle();
        } catch (error) {
            console.error("Error signing in:", error);

            if ((error as { code?: string }).code === "auth/unauthorized-domain") {
                toast({
                    title: "Authentication Error",
                    description:
                        "This domain is not authorized in your Firebase project. Please add it to your Firebase console under Authentication > Settings > Authorized domains.",
                    variant: "destructive",
                });
            } else {
                toast({
                    title: "Authentication Error",
                    description: "Failed to sign in. Please try again later.",
                    variant: "destructive",
                });
            }
        }
    };

    if (loading) return null;

    return (
        <PageContainer>
            <HeaderComponent />
            <LandingPage>
                <h1>Trainee</h1>
                <p>The restaurant staff training app.</p>
                <SignInButton onClick={handleSignIn} /> {/* Added onClick */}
            </LandingPage>
            <FooterComponent />
        </PageContainer>
    );
}

// Styled Components
const LandingPage = styled.div`
    height: 86vh;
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
`;

const PageContainer = styled.header`
    width: 100%;
    height: 100%;
    background-color: var(--foreground);
    background-image: url('/assets/cocktail-bar-bg.jpg');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
`;
