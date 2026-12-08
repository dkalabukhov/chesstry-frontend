import { Outlet } from 'react-router';

import { Sidebar } from '../../components/Sidebar/Sidebar';

import styles from './MainLayout.module.scss';

export function MainLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
