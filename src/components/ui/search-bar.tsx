import styled from "styled-components";
import { FiSearch } from "react-icons/fi";

export function SearchBarComponent() {
    return (
        <SearchBar>
            <FiSearch />
            <input 
                type="text" 
                placeholder="Search packages and their content..." 
            />
        </SearchBar> 
    )
}

// Styled Components

const SearchBar = styled.div`
  width: 100%;
  max-width: 400px;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background-color: var(--solid-background);
  border-radius: 10px;
  border: 1px solid var(--accent);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  svg {
    font-size: 1rem;
    color: var(--secondary-text);
  }

  input {
    width: 100%;
    border: none;
    background: transparent;
    color: var(--primary-text);
    font-size: 0.75rem;
    outline: none;
    padding: 0.25rem;
    transition: border-color 0.3s ease;

    &::placeholder {
      color: var(--secondary-text);
    }

    &:focus {
      border-color: var(--accent);
    }
  }

  &:focus-within {
    box-shadow: 0 0 0 2px var(--primary-text);
  }

  &:hover {
    border-color: var(--primary-text);
  }
`;