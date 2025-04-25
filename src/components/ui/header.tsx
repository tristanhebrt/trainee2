import styled from 'styled-components';

export function HeaderComponent() {
    return (
        <Header>
            <h1>Trainee</h1>
            <nav>
                <ul>
                    <li><a href="/account">Account</a></li>
                </ul>
            </nav>
        </Header>
    )
}

// Styled Components
const Header = styled.header`
    height: 7vh;
    width: 100%;

    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 1.5rem 0 1.5rem;
    border-bottom: 1px solid var(--accent);

    background-color: var(--solid-background);

    h1 {
        font-size: 1.25rem;
    }
`