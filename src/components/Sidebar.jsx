import { NavLink } from 'react-router'

const links = [
    { path: '/', icon: '◈', label: 'Dashboard' },
    { path: '/employees', icon: '♙', label: 'Employees' },
    { path: '/trainings', icon: '▤', label: 'Trainings' },
    { path: '/certifications', icon: '✧', label: 'Certifications' }
]

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">S</div>
                <div>
                    <strong>Skill<span>Patch</span></strong>
                    <small>ACADEMY PLATFORM</small>
                </div>
            </div>

            <p className="sidebar-label">WORKSPACE</p>

            <nav className="navigation" aria-label="Main navigation">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === '/'}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        <span>{link.icon}</span>
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="avatar">SP</div>
                <div>
                    <strong>Academy Admin</strong>
                    <small>Workspace Manager</small>
                </div>
            </div>
        </aside>
    )
}
