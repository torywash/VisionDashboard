/** This Month and Review stay disabled until their screens are built. */
export function NavItems() {
  return (
    <>
      <button type="button" className="nav-item" aria-current="page">
        Board
      </button>
      <button type="button" className="nav-item" disabled title="Coming soon">
        This Month
      </button>
      <button type="button" className="nav-item" disabled title="Coming soon">
        Review
      </button>
    </>
  )
}
