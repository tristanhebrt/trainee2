import styled from 'styled-components';

export function PackageCard({
    name = "Unknown Package",
    description = "Unknown Description",
}) {
    return (
        <CardContainer>
            <h2>{name}</h2>
            <p>{description}</p>
            <button>View Package</button>
        </CardContainer>
    );
}

// Styled Components
const CardContainer = styled.div`
    width: 15rem;
    height: 12rem;
    
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: flex-start;
    text-align: left;
    
    margin: 1rem;
    border-radius: 5px;
    border: 1px solid var(--accent);
    
    background-color: var(--solid-background);
    padding: 1rem; 
    color: var(--primary-text);

    h2 {
        font-size: 1.5rem;
        color: var(--primary-text);
    }

    p {
        font-size: 0.8rem;
        color: var(--secondary-text);
    }

    button {
        width: 100%;
        padding: 0.5rem;
        border: none;
        border-radius: 5px;
        background-color: var(--accent-highlight);
        color: var(--solid-background);
        font-size: 0.75rem;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.3s;

        &:hover {
            background-color: var(--accent-hover);
        }
    }

    /* WIDE CARD ON SMALL SCREENS */
    @media (max-width: 768px) {
        width: 100%;
    }
`;
