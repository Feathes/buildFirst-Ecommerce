import { useEffect, useState } from "react";
import { getAllUsers } from "../services/authadmin.api.js";
import "../styles/admin.css";
import { Link } from "react-router-dom";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

 if (loading) return <p className="admin__status">Loading...</p>;

if (error)
  return (
    <div className="admin__status admin__status--error">
      <p>{error}</p>
      <Link to="/" className="admin__back">Back to Home</Link>
    </div>
  );

  return (
    <section className="admin">
     <div className="admin__header">
  <div className="admin__title">
    <Link to="/" className="admin__back">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      Home
    </Link>
    <h1>Users</h1>
  </div>
  <span className="admin__count">{users.length} total</span>
</div>

      <div className="admin__table-wrap">
        <table className="admin__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Verified</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td data-label="Name">{u.name}</td>
                <td data-label="Email">{u.email}</td>
                <td data-label="Role">
                  <span className={`badge badge--${u.role === "admin" ? "admin" : "user"}`}>
                    {u.role}
                  </span>
                </td>
                <td data-label="Verified">
                  <span className={`badge badge--${u.verified ? "yes" : "no"}`}>
                    {u.verified ? "Verified" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && <p className="admin__status">No users found.</p>}
    </section>
  );
}