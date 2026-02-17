function AdminDashboard() {
  return (
    <div className="container mt-4">
      <h2>👨‍💼 Admin Dashboard</h2>
      <p>From here you can add/manage books and orders.</p>

      <div className="d-flex gap-2 mt-3">
        <a className="btn btn-primary" href="/admin/add-book">Add Book</a>
        <a className="btn btn-outline-dark" href="/">Go to Home</a>
      </div>
    </div>
  );
}

export default AdminDashboard;
