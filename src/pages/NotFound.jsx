import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-3 text-sm text-slate-600">
          The page you are looking for does not exist. Let’s get you back to care.
        </p>
        <div className="mt-6 flex justify-center">
          <Link to="/" className="btn-primary">
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
