const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory database
let books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "1984", author: "George Orwell" },
    { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee" }
];

// Generate new ID
function generateId() {
    return books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
}

// ============================================
// ROUTES
// ============================================

// GET /books - Get all books
app.get('/books', (req, res) => {
    res.json({
        success: true,
        count: books.length,
        data: books
    });
});

// GET /books/:id - Get single book
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) {
        return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.json({ success: true, data: book });
});

// POST /books - Add new book
app.post('/books', (req, res) => {
    const { title, author } = req.body;
    
    if (!title || !author) {
        return res.status(400).json({ success: false, message: "Please provide title and author" });
    }
    
    const newBook = {
        id: generateId(),
        title: title,
        author: author
    };
    
    books.push(newBook);
    
    res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: newBook
    });
});

// PUT /books/:id - Update book
app.put('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
    
    if (bookIndex === -1) {
        return res.status(404).json({ success: false, message: "Book not found" });
    }
    
    const { title, author } = req.body;
    
    books[bookIndex] = {
        id: parseInt(req.params.id),
        title: title || books[bookIndex].title,
        author: author || books[bookIndex].author
    };
    
    res.json({
        success: true,
        message: "Book updated successfully",
        data: books[bookIndex]
    });
});

// DELETE /books/:id - Delete book
app.delete('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
    
    if (bookIndex === -1) {
        return res.status(404).json({ success: false, message: "Book not found" });
    }
    
    books.splice(bookIndex, 1);
    
    res.json({
        success: true,
        message: "Book deleted successfully"
    });
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});