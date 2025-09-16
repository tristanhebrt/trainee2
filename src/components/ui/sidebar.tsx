import { useAuth } from "../../lib/hooks/use-auth";
import { FiHome, FiPackage, FiSettings } from "react-icons/fi";
import styled from "styled-components";

export function SidebarComponent() {
  const { role } = useAuth();
  const isAdmin = role === "admin";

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
            <a href="/packages-page">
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
  height: auto;
  min-width: 15rem;

  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  text-align: left;
  padding: 1rem;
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

    a {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: var(--text-color);
      font-size: 0.8rem;
      font-weight: 700;
      gap: 1rem;
      padding: 0.75rem;
      transition: color 0.2s;

      &:hover {
        color: var(--accent);
      }

      svg {
        font-size: 1rem;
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
