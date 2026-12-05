import { Link } from "react-router-dom";

export default function NotFound({ message = "That page does not exist." }) {
  return (
    <div className="container-page py-16">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-600">{message}</p>
      <Link to="/" className="btn-primary mt-6">Back to course</Link>
    </div>
  );
}
