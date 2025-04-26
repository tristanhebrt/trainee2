import styled from "styled-components";

export function ImportPackagesSection() {
    return (
        <ImportPackages>
            <ImportCard>
                <h1>Import Package</h1>
                <h2>Enter a package code to import a new package</h2>
                <h3>Package Code</h3>
                <input type="text" placeholder="Enter package code" />
                <button>Import</button>
            </ImportCard>
        </ImportPackages>
    )
}

// Styled Components
const ImportPackages = styled.section`
    width: 100%;
    height: auto;
    
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-start;
    text-align: left;
    margin: 0;
    padding: 0;
`

const ImportCard = styled.div`
    width: 100%;
    height: auto;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: left;
    text-align: left;
    padding: 1rem 2rem 1rem 2rem;
    margin: 1rem;
    border: 1px solid var(--accent);
    border-radius: 10px;
    
    background-color: var(--solid-background);
    color: var(--primary-text);

    h1 {
        font-size: 1.5rem;
        color: var(--primary-text);
    }

    h2 {
        font-size: 1rem;
        font-weight: normal;
        color: var(--secondary-text);

        margin-bottom: 1rem;
    }

    h3 {
        font-size: 1rem;
        font-weight: 400;
        color: var(--primary-text);

        margin-bottom: 0.5rem;
    }

    input {
        width: 100%;
        padding: 0.5rem;
        border: 1px solid var(--accent);
        border-radius: 3px;
        
        margin-bottom: 1rem;
    }

    button {
        width: auto;
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 3px;
        background-color: var(--accent);
        color: var(--solid-background);
        font-size: 0.75rem;
        font-weight: 300;
        cursor: pointer;
    }

`;