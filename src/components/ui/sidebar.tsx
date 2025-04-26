import styled from "styled-components";

export function SidebarComponent() {
    return (
        <Sidebar>
            <nav>
                <ul>
                    <li><a href="/account">My Packages</a></li>
                    <li><a href="/dashboard">Import Packages</a></li>
                </ul>
            </nav>
        </Sidebar>
    )
}

// Styled Components
const Sidebar = styled.aside`
    height: 100%;
    width: auto;

    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    padding: 1rem;
    border-right: 1px solid var(--accent);

    background-color: var(--solid-background);

    h1 {
        font-size: 1.25rem;
    }

    nav {
        width: 100%;
        text-align: left;
    }

    ul {
        list-style-type: none;
        padding: 0;
        margin: 0;
    }

    li {
        margin-bottom: 1rem;
    }
`