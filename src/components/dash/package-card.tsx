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
    width: auto;
    height: auto;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    text-align: left;
    
    margin: 1rem;
    border-radius: 10px;
    border: 1px solid var(--accent);
    
    background-color: var(--solid-background);
    padding: 1rem 2rem 1rem 2rem;color: var(--primary-text);

    h2 {
        font-size: 1.5rem;
        color: var(--primary-text);
    }

    p {
        font-size: 1rem;
        color: var(--secondary-text);
    }

    button {
        width: auto;
        padding: 0.5rem 1rem;
        margin-top: 1rem;
        border: none;
        border-radius: 3px;
        background-color: var(--accent);
        color: var(--solid-background);
        font-size: 0.75rem;
        font-weight: 300;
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
