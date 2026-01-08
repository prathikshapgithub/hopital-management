import LibraryBook from "../../models/collegeManagement/LibraryBook.js";

// Add a new book
export async function addLibraryBook(req, res) {
  try {
    const book = new LibraryBook(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all books
export async function getAllLibraryBooks(req, res) {
  try {
    const books = await LibraryBook.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a book
export async function deleteLibraryBook(req, res) {
  try {
    const { id } = req.params;
    await LibraryBook.findByIdAndDelete(id);
    res.json({ message: "Book deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}