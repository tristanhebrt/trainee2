import { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../lib/hooks/use-auth"; // Assuming this is your useAuth hook
import { FiChevronDown, FiHome, FiPackage, FiLogOut } from "react-icons/fi";
import { signOut } from "../lib/firebase"; // Your existing signOut function
import { useNavigate } from "react-router-dom";

export function AccountDropdownComponent() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <DropdownContainer>
      <AvatarButton onClick={() => setOpen(!open)}>
        {user?.photoURL ? <Avatar src={user.photoURL} /> : <DefaultAvatar />}
        <FiChevronDown />
      </AvatarButton>

      {open && (
        <DropdownMenu>
        <MenuItem href="/dashboard">
          <FiHome />
          <span>Dashboard</span>
        </MenuItem>
        <MenuItem href="/account">
          <FiPackage />
          <span>Packages</span>
        </MenuItem>
        <MenuItem as="button" onClick={handleLogout}>
  <FiLogOut />
  <span>Logout</span>
</MenuItem>
      </DropdownMenu>
      )}
    </DropdownContainer>
  );
}

// Styled Components
const DropdownContainer = styled.div`
  position: relative;
`;

const AvatarButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-color);
  font-size: 1rem;
`;

const Avatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
`;

const DefaultAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--accent);
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 40px;
  right: 0;
  width: auto;
  background: var(--solid-background);
  border: 1px solid var(--accent);
  border-radius: 8px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  z-index: 999;
`;

const MenuItem = styled.a`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 10px 15px;
  text-decoration: none;
  color: var(--text-color);
  font-weight: 500;
  font-family: inherit; /* <- ADD this */
  background: none;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;

  svg {
    font-size: 1.2rem;
  }

  span {
    flex: 1;
  }

  &:hover {
    background: var(--hover-background);
  }
`;