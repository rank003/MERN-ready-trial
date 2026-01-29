export default function Home() {
  return (
    <div className="card">
      <h1>Home</h1>
      <p className="small">
        This is a simple React SPA with 5 pages. The backend is Express running on Vercel Serverless Functions,
        and the form page sends data to MongoDB.
      </p>
      <hr />
      <div className="grid">
        <div className="card">
          <h3>API Health</h3>
          <p className="small">Try: <code>/api/health</code></p>
        </div>
        <div className="card">
          <h3>Lead Form</h3>
          <p className="small">Go to the last page and submit a US phone number.</p>
        </div>
      </div>
    </div>
  );
}
