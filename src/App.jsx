import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useLocation
} from 'react-router'

import Sidebar from './components/Sidebar'
import {
  PageHeader,
  StatCard,
  StatusBadge,
  SearchInput,
  EmptyState,
  ProgressBar
} from './components/UI'

import academy from './data/academy.json'
import './App.css'

function Dashboard() {
  const navigate = useNavigate()

  const activeTrainings = academy.trainings.filter(
    (training) => training.status === 'Active'
  ).length

  const validCertificates = academy.certifications.filter(
    (certificate) => certificate.status === 'Valid'
  ).length

  return (
    <>
      <PageHeader
        title="Academy Overview"
        subtitle="Monitor people, learning programs, and certification progress."
        action={
          <button className="primary-button" onClick={() => navigate('/trainings')}>
            Explore Trainings →
          </button>
        }
      />

      <section className="stats-grid">
        <StatCard icon="♙" label="Total Employees" value={academy.employees.length} detail="Registered team members" />
        <StatCard icon="▤" label="Active Trainings" value={activeTrainings} detail="Learning programs available" />
        <StatCard icon="✧" label="Valid Certifications" value={validCertificates} detail="Verified achievements" />
        <StatCard icon="◉" label="Average Progress" value={`${Math.round(academy.employees.reduce((sum, employee) => sum + employee.progress, 0) / academy.employees.length)}%`} detail="Employee learning completion" />
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Learning Progress</h2>
            <Link to="/employees">View all →</Link>
          </div>

          {academy.employees.slice(0, 4).map((employee) => (
            <div className="progress-item" key={employee.id}>
              <div className="progress-info">
                <span>{employee.name}</span>
                <strong>{employee.progress}%</strong>
              </div>
              <ProgressBar value={employee.progress} />
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h2>Training Programs</h2>
            <Link to="/trainings">View all →</Link>
          </div>

          {academy.trainings.slice(0, 3).map((training) => (
            <div className="activity-item" key={training.id}>
              <div className="activity-icon">▤</div>
              <div>
                <strong>{training.title}</strong>
                <p className="muted">{training.category} · {training.duration}</p>
              </div>
              <StatusBadge status={training.status} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function Employees() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = academy.employees.filter((employee) => {
    const matchesSearch = `${employee.name} ${employee.role} ${employee.team}`
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesSearch && (filter === 'All' || employee.status === filter)
  })

  return (
    <>
      <PageHeader
        title="Employees"
        subtitle="Manage your team and monitor individual learning progress."
      />

      <section className="panel">
        <div className="toolbar">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search employees..."
          />

          <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter employees">
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="In Training">In Training</option>
          </select>
        </div>

        <p className="results-count">{filtered.length} employees found</p>

        {filtered.length === 0 ? (
          <EmptyState message="Try a different name, team, or status." />
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>TEAM</th>
                  <th>STATUS</th>
                  <th>PROGRESS</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <strong>{employee.name}</strong>
                      <small>{employee.role}</small>
                    </td>
                    <td>{employee.team}</td>
                    <td><StatusBadge status={employee.status} /></td>
                    <td>
                      <div className="table-progress">
                        <ProgressBar value={employee.progress} />
                        <span>{employee.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}

function Trainings() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  const filtered = academy.trainings.filter((training) => {
    const matchesSearch = `${training.title} ${training.category}`
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesSearch && (filter === 'All' || training.status === filter)
  })

  return (
    <>
      <PageHeader
        title="Training Programs"
        subtitle="Explore and manage Academy learning opportunities."
      />

      <div className="toolbar standalone-toolbar">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search trainings..."
        />

        <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter trainings">
          <option value="All">All statuses</option>
          <option value="Active">Active</option>
          <option value="Planned">Planned</option>
        </select>
      </div>

      <p className="results-count">{filtered.length} programs found</p>

      {filtered.length === 0 ? (
        <EmptyState message="Try another search or filter." />
      ) : (
        <section className="training-grid">
          {filtered.map((training) => (
            <article className="training-card" key={training.id}>
              <div className="training-top">
                <span className="training-icon">▤</span>
                <StatusBadge status={training.status} />
              </div>

              <p className="eyebrow">{training.category}</p>
              <h2>{training.title}</h2>
              <p className="muted">{training.description}</p>

              <div className="training-meta">
                <span>◷ {training.duration}</span>
                <span>♙ {training.enrolled} enrolled</span>
              </div>

              <button
                className="outline-button"
                onClick={() => navigate(`/trainings/${training.id}`)}
              >
                View Details →
              </button>
            </article>
          ))}
        </section>
      )}
    </>
  )
}

function TrainingDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  const training = academy.trainings.find(
    (item) => item.id === Number(id)
  )

  if (!training) {
    return (
      <div className="panel">
        <h1>Training not found</h1>
        <p className="muted">The requested training does not exist.</p>
        <button className="primary-button" onClick={() => navigate('/trainings')}>
          Back to Trainings
        </button>
      </div>
    )
  }

  function handleInterest() {
    setMessage('Your interest has been registered for this demo session.')
  }

  return (
    <>
      <button className="back-button" onClick={() => navigate('/trainings')}>
        ← Back to Trainings
      </button>

      <PageHeader
        title={training.title}
        subtitle={`${training.category} · ${training.duration}`}
      />

      <section className="panel detail-panel">
        <div className="detail-icon">▤</div>
        <StatusBadge status={training.status} />

        <h2>About this program</h2>
        <p className="muted">{training.description}</p>

        <div className="detail-facts">
          <div><strong>{training.enrolled}</strong><span>Enrolled learners</span></div>
          <div><strong>{training.duration}</strong><span>Estimated duration</span></div>
          <div><strong>{training.category}</strong><span>Learning category</span></div>
        </div>

        <button className="primary-button" onClick={handleInterest}>
          Register Interest
        </button>

        {message && <div className="feedback success" role="status">{message}</div>}
      </section>
    </>
  )
}

function Certifications() {
  const [search, setSearch] = useState('')

  const filtered = academy.certifications.filter((certificate) =>
    `${certificate.employee} ${certificate.title}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <>
      <PageHeader
        title="Certifications"
        subtitle="Track learning achievements and certification records."
      />

      <section className="panel">
        <div className="toolbar">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search certifications..."
          />
        </div>

        <p className="results-count">{filtered.length} certifications found</p>

        {filtered.length === 0 ? (
          <EmptyState message="No certification matches your search." />
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>CERTIFICATION</th>
                  <th>ISSUED</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((certificate) => (
                  <tr key={certificate.id}>
                    <td><strong>{certificate.employee}</strong></td>
                    <td>{certificate.title}</td>
                    <td>{certificate.issued}</td>
                    <td><StatusBadge status={certificate.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="not-found">
      <span>404</span>
      <h1>Page not found</h1>
      <p className="muted">The page you are looking for does not exist.</p>
      <button className="primary-button" onClick={() => navigate('/')}>
        Return to Dashboard
      </button>
    </div>
  )
}

function AppLayout() {
  const location = useLocation()
  const [notification, setNotification] = useState('')

  useEffect(() => {
    document.title = 'SkillPatch | Academy Management'
    setNotification('')
  }, [location.pathname])

  function showNotification() {
    setNotification('You are all caught up! No new notifications.')
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{location.pathname === '/' ? 'Dashboard' : location.pathname.split('/')[1]}</strong>
          </div>

          <div className="topbar-actions">
            <span className="system-status">● System Online</span>
            <button
              className="notification-button"
              onClick={showNotification}
              aria-label="Check notifications"
              title="Check notifications"
            >
              ♧
            </button>
            <div className="avatar small-avatar">SP</div>
          </div>
        </header>

        {notification && (
          <div className="feedback info" role="status">{notification}</div>
        )}

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/trainings" element={<Trainings />} />
            <Route path="/trainings/:id" element={<TrainingDetails />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="footer">
          © 2026 SkillPatch Academy · Learning Operations Platform
        </footer>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
