import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { FiRefreshCw } from "react-icons/fi";

interface RefreshButtonProps {
  onClick?: () => void; // Add the onClick handler
}

export function RefreshButtonComponent({ onClick }: RefreshButtonProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  return (
    <ButtonWrapper
      onClick={() => {
        setIsRefreshing(true);
        setTimeout(() => {
          setIsRefreshing(false);
          if (onClick) onClick();
        }, 2000);
      }}
    >
      {isRefreshing ? <SpinningIcon /> : <FiRefreshCw />}
    </ButtonWrapper>
  );
}

// Styled Components

const ButtonWrapper = styled.button`
  margin-left: auto;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s, color 0.2s;

  color: var(--primary-text);

  svg {
    font-size: 1.5rem;
  }

  &:hover {
    color: var(--accent);
  }
`;

const spin = keyframes`
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
`;

const SpinningIcon = styled(FiRefreshCw)`
  animation: ${spin} 1s linear infinite;
`;
