import { NavItems } from './NavItems'

export function AppHeader({ title }: { title: string }) {
  return (
    <header className="app-header">
      <span className="app-name">Vision Dashboard</span>
      <nav className="header-nav" aria-label="Main">
        <NavItems />
      </nav>
      <h1>{title}</h1>
      <button type="button" className="button add-card" disabled title="Coming soon">
        <span aria-hidden="true">+</span> Add card
      </button>
    </header>
  )
}
