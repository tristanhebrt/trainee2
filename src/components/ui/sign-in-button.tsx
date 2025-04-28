import styled from 'styled-components';

type SignInButtonProps = {
  onClick?: () => void;
};

export function SignInButton({ onClick }: SignInButtonProps) {
  return (
    <ButtonContainer onClick={onClick}>
      <button>Sign in with Google</button>
    </ButtonContainer>
  );
}

// Styled Components
const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  margin-top: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  font-weight: bold;
  cursor: pointer;

  background-color: var(--accent);
  color: var(--foreground);

  button {
    background-color: transparent;
    border: none;
    color: inherit;
    font-size: inherit;
    font-weight: inherit;
    cursor: pointer;
  }
`;
