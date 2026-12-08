import { NavLink } from 'react-router';

import styles from './Sidebar.module.scss';

const links = [
  { path: '/', label: 'Dashboard', end: true },
  { path: '/repertoire', label: 'Repertoire' },
  { path: '/trainer', label: 'Opening Trainer' },
  { path: '/tactics', label: 'Tactics' },
  { path: '/analysis', label: 'Game Analysis' },
];

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>Chesstry</div>

      <nav className={styles.nav}>
        {links.map(({ path, label, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
