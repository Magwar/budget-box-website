export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: 'var(--green)' }}>
          <span className="text-white font-bold text-sm">B</span>
        </div>
        <span className="font-bold text-lg" style={{ color: 'var(--dark)' }}>
          BudgetBox
        </span>
      </div>

      {/* CTA */}
      <button
        className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
        style={{ backgroundColor: 'var(--orange)' }}
      >
        Join Waitlist
      </button>

    </nav>
  )
}