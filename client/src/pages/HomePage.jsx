export default function HomePage() {
  return (
    <>
      <h1 className="section-title text-2xl mb-2">Welcome</h1>
      <p className="section-subtitle mb-8">Your app is ready. Start building.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <h3 className="text-sm font-medium text-earth-700 mb-1">Frontend</h3>
          <p className="text-xs text-earth-400">React + Vite + TailwindCSS</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-earth-700 mb-1">Backend</h3>
          <p className="text-xs text-earth-400">Node.js + Express</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-earth-700 mb-1">Database</h3>
          <p className="text-xs text-earth-400">Supabase (Postgres)</p>
        </div>
      </div>
    </>
  )
}
