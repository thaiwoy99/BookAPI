const Book = require("../models/book")

const getAllBooks = async()=>{
    try{
        const books = await Book.find()
       if(books.length>0){
        res.status(200).json({
            success: true,
            data:books,
            message: "Books retrieved successfully"
        })
       }
       else{
        res.status(404).json({
            success:false,
            message: "No books found"
        })
       }
    }
    catch(error){
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}

const getBookById = async(req,res)=>{
    try{
        const book  = await Book.findById(req.params.id)
        if (book){
            res.status(200).json({
                success: true,
                data:book,
                message: 'Book retrieved successfully'
            })
        }
        else{
            res.status(404).json({
                success: false,
                message: 'Book not found'
            })
        }
    }
    catch(error){
        res.status(500).json({
            success: false,
            error:error.message
        })
    }

}
const createBook = async(req,res)=>{
    try{
        const formData= req.body
        const newBook = await Book.create(formData)
        if(newBook){
            res.status(200).json({
                success: true,
                data: newBook,
                message: "Book created successfully"
            })
        }
    }
    catch(error){
        res.status(500).json({
            success: false,
            error:error.message
        })
    }

}
const updateBooks  = async(req,res)=>{
    try {

        const bookId = req.params.id
        const UpdatedData = req.body;
        const updatedBook = await Book.findByIdAndUpdate(bookId, UpdatedData, { new: true });
        if (updatedBook) {
            res.status(200).json({
                success: true,
                data: updatedBook,
                message: "Book updated successfully"
            })
        } else {
            res.status(404).json({
                success: false,
                message: "Book not found"
            })
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}
const deleteBook = async(req,res)=>{
    try{
        const bookId = req.params.id
        const deletedBook = await Book.findByIdAndDelete(bookId)
        if(deletedBook){
            res.status(200).json({
                success: true,
                message: "Book deleted successfully"
            })
        }
        else{
            res.status(404).json({
                success: false,
                message: "Book not found"
            })
        }
    }
    catch(error){
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}

module.exports  = {
    getAllBooks,
    getBookById,
    createBook,
    updateBooks,
    deleteBook
}