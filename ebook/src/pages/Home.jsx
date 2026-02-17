import { useEffect, useMemo, useState } from "react";
import libraryImg from "../assets/library.jpg";
import BookCard from "../components/Bookcard";
import SearchBar from "../components/SearchBar";
import api from "../services/api";

function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(books.map((b) => b.category)));
    return ["All", ...cats];
  }, [books]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search.trim()) params.q = search.trim();
      if (activeCategory !== "All") params.category = activeCategory;

      const { data } = await api.get("/books", { params });
      setBooks(data);
    } catch (e) {
      console.log("Fetch books error:", e?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, activeCategory]);

  return (
    <>
      {/* HERO */}
      <div
        style={{
          minHeight: "55vh",
          width: "100%",
          backgroundImage: `url(${libraryImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <div
            style={{
              background: "rgba(0,0,0,0.65)",
              borderRadius: 14,
              padding: "30px",
              maxWidth: 700,
              color: "white",
            }}
          >
            <h1 className="fw-bold mb-2">📚 EBook Library Dashboard</h1>
            <p className="mb-4">Search, Filter by Category, Add to Cart & Download after Payment</p>

            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by title, author, category..."
            />
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="container mt-4">
        <h3 className="mb-3">Categories</h3>
        <div className="d-flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn ${activeCategory === cat ? "btn-dark" : "btn-outline-dark"}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* BOOKS GRID */}
      <div className="container mt-4 mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="m-0">Books</h3>
          <span className="text-muted">Showing: {books.length}</span>
        </div>

        {loading ? (
          <div className="alert alert-info">Loading books...</div>
        ) : books.length === 0 ? (
          <div className="alert alert-warning">No books found.</div>
        ) : (
          <div className="row">
            {books.map((book) => (
              <div key={book._id} className="col-12 col-sm-6 col-lg-4 mb-4">
                <BookCard
                  book={{
                    id: book._id, // cart मध्ये id म्हणून
                    title: book.title,
                    author: book.author,
                    category: book.category,
                    price: book.price,
                    pdf: book.pdfUrl,
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
