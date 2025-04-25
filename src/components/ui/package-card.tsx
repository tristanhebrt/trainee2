import styled from 'styled-components';

export function PackageCard({
    name = "Unknown Package",
    description = "No description provided.",
    updated = "0.0.1",
    author = "Anonymous",
    owner = "MIT"
}) {
    return (
        <CardContainer>
            <h2>{name}</h2>
            <p>{description}</p>
            <p>Last Updated: {updated}</p>
            <p>Author: {author}</p>
            <p>Owner: {owner}</p>
            <button>View Package</button>
        </CardContainer>
    );
}

// Styled Components
const CardContainer = styled.div`
    width: auto;
    height: auto;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    text-align: left;
    margin: 1rem;
    padding: 1rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    
    background-color: var(--solid-background);
    color: var(--primary-text);

    h2 {
        font-size: 1.5rem;
        color: var(--primary-text);
    }

    p {
        font-size: 1rem;
        color: var(--secondary-text);
    }

    button {
        margin-top: 1rem;
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        font-size: 0.75rem;
        font-weight: bold;
        cursor: pointer;
        background-color: var(--accent);
        color: var(--foreground);
    }
`;
