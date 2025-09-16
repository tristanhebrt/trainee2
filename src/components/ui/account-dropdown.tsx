import { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../../lib/hooks/use-auth";
import { FiChevronDown, FiHome, FiPackage, FiLogOut } from "react-icons/fi";
import { signOut } from "../../lib/firebase";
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
          <NameContainer>{user?.displayName}</NameContainer>
          <EmailContainer>{user?.email}</EmailContainer>
          <Divider/>
          <MenuItem href="/dashboard-page">
            <FiHome />
            <span>Dashboard</span>
          </MenuItem>
          <MenuItem href="/packages-page">
            <FiPackage />
            <span>Packages</span>
          </MenuItem>
          <Divider/>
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
  border-radius: 5px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  z-index: 999;
`;

const NameContainer = styled.h2`
  font-size: 0.8rem;
  color: var(--primary-text);
  padding: 0.5rem 0.5rem 0 0.5rem;
`

const EmailContainer = styled.h3`
  font-size: 0.7rem;
  font-weight: 400;
  color: var(--secondary-text);
  padding: 0 0.5rem 0.5rem 0.5rem;
`

const MenuItem = styled.a`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  text-decoration: none;
  color: var(--text-color);
  font-size: 0.8rem;
  font-weight: 500;
  font-family: inherit; /* <- ADD this */
  background: none;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;

  svg {
    font-size: 0.8rem;
  }

  span {
    flex: 1;
  }

  &:hover {
    background: var(--hover-background);
  }
`;

const Divider = styled.hr`
    border: 0;
    border-top: 1px solid var(--accent);
`;