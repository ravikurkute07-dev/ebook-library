import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    pdfUrl: "",
    coverUrl: "",
  });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const payload = { ...form, price: Number(form.price) };
      await api.post("/books", payload);
      setMsg("Book added ✅");
      setTimeout(() => navigate("/"), 800);
    } catch (err) {
      setMsg(err?.response?.data?.message || "Add book failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add Book (Admin)</h2>
      {msg && <div className="alert alert-info">{msg}</div>}

      <form onSubmit={onSubmit} className="mt-3">
        <input className="form-control mb-2" name="title" placeholder="Title" value={form.title} onChange={onChange} />
        <input className="form-control mb-2" name="author" placeholder="Author" value={form.author} onChange={onChange} />
        <input className="form-control mb-2" name="category" placeholder="Category" value={form.category} onChange={onChange} />
        <input className="form-control mb-2" name="price" placeholder="Price" value={form.price} onChange={onChange} />
        <input className="form-control mb-2" name="pdfUrl" placeholder="PDF URL (example: /books/react.pdf)" value={form.pdfUrl} onChange={onChange} />
        <input className="form-control mb-2" name="coverUrl" placeholder="Cover URL (optional)" value={form.coverUrl} onChange={onChange} />

        <button className="btn btn-primary">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;
