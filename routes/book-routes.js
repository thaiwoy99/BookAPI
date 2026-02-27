 const {
    getAllBooks,
    getBookById,
    createBook,
    updateBooks,
    deleteBook
} = require('../controllers/book-controller')
const express = require('express')
const router = express.Router()
router.get('/books', getAllBooks)
router.get('/books/:id', getBookById)
router.post('/books', createBook)
router.put('/books/:id', updateBooks)
router.delete('/books/:id', deleteBook)
module.exports= router
