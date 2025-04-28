import { useState } from "react";
import styled from "styled-components";

export function ManageUsersSection() {
    return (
        <SectionContainer>
            <h2>Create Package</h2>
            <p>Fill in the details to create a new package.</p>
            <FormContainer>
                <FormField>
                    <label htmlFor="package-name">Package Name:</label>
                    <input type="text" id="package-name" placeholder="Enter package name" />
                </FormField>
                <FormField>
                    <label htmlFor="package-description">Description:</label>
                    <textarea id="package-description" placeholder="Enter package description"></textarea>
                </FormField>
                <FormField>
                    <label htmlFor="package-version">Version:</label>
                    <input type="text" id="package-version" placeholder="Enter package version" />
                </FormField>
                <SubmitButton type="submit">Create Package</SubmitButton>
            </FormContainer>
        </SectionContainer>
    )
}

// Styled Components
const SectionContainer = styled.section`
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
`
const FormContainer = styled.form`
    width: 100%;
    height: auto;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: left;
    text-align: left;
    padding: 1rem 2rem 1rem 2rem;
    margin: 1rem;
    border-radius: 10px;
    
    background-color: var(--solid-background);
`
const FormField = styled.div`
    width: 100%;
    height: auto;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: left;
    text-align: left;
    margin-bottom: 1rem;

    label {
        font-size: 1rem;
        color: var(--primary-text);
        margin-bottom: 0.5rem;
    }

    input, textarea {
        width: 100%;
        padding: 0.5rem;
        border-radius: 5px;
        border: 1px solid var(--accent);
        background-color: var(--background);
        color: var(--primary-text);
    }
`
const SubmitButton = styled.button`
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 5px;
    background-color: var(--accent);
    color: var(--solid-background);
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: var(--accent-hover);
    }
`;