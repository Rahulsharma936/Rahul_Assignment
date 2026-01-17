import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Layout.module.css';

export const Layout = () => {
    const { user, logout } = useAuth();

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.brand}>SalesDash</div>
                <div className={styles.userInfo}>
                    <p><strong>{user?.name}</strong></p>
                    <p className={styles.tenantBadge}>{user?.tenantId === 'org_a' ? 'Organization A' : 'Organization B'}</p>
                    <p className={styles.roleBadge}>{user?.role}</p>
                </div>
                <nav className={styles.nav}>
                    <NavLink to="/" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Dashboard</NavLink>
                    <NavLink to="/leads" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Leads</NavLink>
                    <NavLink to="/call-logs" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Call Logs</NavLink>
                    {user?.role === 'admin' && (
                        <NavLink to="/settings" className={({ isActive }) => isActive ? styles.activeLink : styles.link}>Settings</NavLink>
                    )}
                </nav>
                <button onClick={logout} className={styles.logoutBtn} style={{ display: 'none' }}>Logout</button>
            </aside>
            <main className={styles.main}>
                <header className={styles.topHeader}>
                    <h2 className={styles.pageTitle}>SalesDash</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => alert('No new notifications')}>
                            <span style={{ fontSize: '1.2rem' }}>🔔</span>
                            <span style={{ position: 'absolute', top: '-5px', right: '-5px', backgroundColor: 'red', color: 'white', borderRadius: '50%', padding: '2px 5px', fontSize: '0.6rem' }}>2</span>
                        </div>
                        <button onClick={logout} className={styles.topLogoutBtn}>Logout</button>
                    </div>
                </header>
                <div className={styles.content}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
