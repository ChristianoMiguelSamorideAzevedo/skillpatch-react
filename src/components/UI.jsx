export function PageHeader({ title, subtitle, action }) {
    return (
        <div className="page-header">
            <div>
                <p className="eyebrow">SKILLPATCH ACADEMY</p>
                <h1>{title}</h1>
                <p className="muted">{subtitle}</p>
            </div>
            {action}
        </div>
    )
}

export function StatCard({ icon, label, value, detail }) {
    return (
        <article className="stat-card">
            <div className="stat-icon">{icon}</div>
            <p className="muted">{label}</p>
            <strong className="stat-value">{value}</strong>
            <small>{detail}</small>
        </article>
    )
}

export function StatusBadge({ status }) {
    const positive = ['Active', 'Valid'].includes(status)
    const warning = ['In Training', 'Planned'].includes(status)

    return (
        <span className={`badge ${positive ? 'positive' : warning ? 'warning' : 'negative'}`}>
            <span className="badge-dot" />
            {status}
        </span>
    )
}

export function SearchInput({ value, onChange, placeholder }) {
    return (
        <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
            />
        </label>
    )
}

export function EmptyState({ message }) {
    return (
        <div className="empty-state">
            <span>⌕</span>
            <h3>No results found</h3>
            <p>{message}</p>
        </div>
    )
}

export function ProgressBar({ value }) {
    return (
        <div className="progress-track" aria-label={`${value}% completed`}>
            <div className="progress-fill" style={{ width: `${value}%` }} />
        </div>
    )
}

