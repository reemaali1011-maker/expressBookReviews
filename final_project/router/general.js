const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
const public_users = express.Router();

const BASE_URL = "http://localhost:5000";

// Get all books using Promise callbacks
public_users.get('/', function (req, res) {
  axios.get(`${BASE_URL}/`)
    .then((response) => {
      return res.status(200).json(response.data);
    })
    .catch((err) => {
      return res.status(500).json({ message: "Error retrieving books", error: err.message });
    });
});

// Get book details based on ISBN using async/await with Axios
public_users.get('/isbn/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get(`${BASE_URL}/isbn/${isbn}`);
    return res.status(200).json(response.data);
  } catch (err) {
    return res.status(404).json({ message: "Book not found", error: err.message });
  }
});

// Get book details based on author using async/await with Axios
public_users.get('/author/:author', async function (req, res) {
  const author = encodeURIComponent(req.params.author);
  try {
    const response = await axios.get(`${BASE_URL}/author/${author}`);
    return res.status(200).json(response.data);
  } catch (err) {
    return res.status(404).json({ message: "No books found for this author", error: err.message });
  }
});

// Get all books based on title using Promise callbacks with Axios
public_users.get('/title/:title', function (req, res) {
  const title = encodeURIComponent(req.params.title);
  axios.get(`${BASE_URL}/title/${title}`)
    .then((response) => {
      return res.status(200).json(response.data);
    })
    .catch((err) => {
      return res.status(404).json({ message: "No books found with this title", error: err.message });
    });
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).json(books[isbn].reviews);
  }
  return res.status(404).json({ message: "Book not found" });
});

module.exports.general = public_users;
