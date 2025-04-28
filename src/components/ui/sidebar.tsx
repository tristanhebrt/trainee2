import { useAuth } from "../../lib/hooks/use-auth";
import { FiHome, FiPackage, FiSettings } from "react-icons/fi";
import styled from "styled-components";

export function SidebarComponent() {
  const { role } = useAuth();
  const isAdmin = role === "admin"; // Check if user is admin based on the stored role

  return (
    <Sidebar>
      <nav>
        <ul>
          <li>
            <a href="/dashboard-page">
              <FiHome />
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="/dashboard-page">
              <FiPackage />
              <span>Packages</span>
            </a>
          </li>
          {isAdmin && (
            <li>
              <a href="/admin-page">
                <FiSettings />
                <span>Admin</span>
              </a>
            </li>
          )}
        </ul>
      </nav>
    </Sidebar>
  );
}

// Styled Components (unchanged)
const Sidebar = styled.aside`
  height: 100%;
  width: 220px;

  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  padding: 2rem 1rem;
  border-right: 1px solid var(--accent);

  background-color: var(--solid-background);

  nav {
    width: 100%;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    margin-bottom: 1.5rem;

    a {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: var(--text-color);
      font-size: 1.1rem;
      font-weight: 500;
      gap: 0.75rem;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      transition: background-color 0.2s, color 0.2s;

      &:hover {
        background-color: var(--hover-background);
        color: var(--accent);
      }

      svg {
        font-size: 1.25rem;
      }

      span {
        flex: 1;
      }
    }
  }

  /* HIDE SIDEBAR ON SMALL SCREENS */
  @media (max-width: 768px) {
    display: none;
  }
`;
