import styled from 'styled-components';

export function FooterComponent() {
    return (
        <Footer>
            <p>
                © {new Date().getFullYear()} Trainee. All rights reserved.
            </p>
        </Footer>
    )
}

// Styled Components
const Footer = styled.footer`
    height: 7vh;
    width: 100%;

    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid var(--accent);

    background-color: var(--solid-background);

    p {
        font-size: 0.75rem;
    }
`

