const Book = require("../models/Book");

exports.getBooks = async (req, res) => {
  const { q, category } = req.query;

  const filter = {};
  if (category && category !== "All") filter.category = category;

  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { author: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } },
    ];
  }

  const books = await Book.find(filter).sort({ createdAt: -1 });
  res.json(books);
};

exports.addBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
};
