const express = require("express");
const morgan = require("morgan");
require("dotenv").config()

const port = process.env.PORT
const app = express();
app.use(morgan("dev"));
app.use(express.json());

let books = [
	{
		id: 1,
		title: "To Kill a Mockingbird",
		author: "Harper Lee",
		year: 1960,
		genre: "Fiction",
		price: 14.99,
		instock: true,
	},
	{
		id: 2,
		title: "1984",
		author: "George Orwell",
		year: 1949,
		genre: "Dystopian",
		price: 12.99,
		instock: true,
	},
	{
		id: 3,
		title: "The Great Gatsby",
		author: "F. Scott Fitzgerald",
		year: 1925,
		genre: "Classic",
		price: 10.99,
		instock: true,
	},
	{
		id: 4,
		title: "The Hobbit",
		author: "J.R.R. Tolkien",
		year: 1937,
		genre: "Fantasy",
		price: 15.99,
		instock: true,
	},
	{
		id: 5,
		title: "Harry Potter and the Sorcerer's Stone",
		author: "J.K. Rowling",
		year: 1997,
		genre: "Fantasy",
		price: 24.99,
		instock: true,
	},
	{
		id: 6,
		title: "The Catcher in the Rye",
		author: "J.D. Salinger",
		year: 1951,
		genre: "Fiction",
		price: 9.99,
		instock: true,
	},
	{
		id: 7,
		title: "Pride and Prejudice",
		author: "Jane Austen",
		year: 1813,
		genre: "Romance",
		price: 8.99,
		instock: true,
	},
	{
		id: 8,
		title: "Sapiens: A Brief History of Humankind",
		author: "Yuval Noah Harari",
		year: 2011,
		genre: "History",
		price: 19.99,
		instock: true,
	},
	{
		id: 9,
		title: "The Alchemist",
		author: "Paulo Coelho",
		year: 1988,
		genre: "Adventure",
		price: 11.5,
		instock: true,
	},
	{
		id: 10,
		title: "Educated",
		author: "Tara Westover",
		year: 2018,
		genre: "Biography",
		price: 16.99,
		instock: true,
	},
];

app.get("/books", (req, res) => {
	res.status(200).json(books);
});

app.get("/books/:id", (req, res) => {
	const { id } = req.params;
	res.status(200).json(books.find((book) => book.id === Number(id)));
});

app.post("/books", (req, res) => {
	const { title, author, year, genre, price, instock } = req.body;

	if (!title || !author || !year || !genre || price === undefined || instock === undefined) {
		return res.status(400).json({ error: "All cells are required" });
	}

	const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;

	const newBook = {
		id: newId,
		title,
		author,
		year: Number(year),
		genre,
		price: Number(price),
		instock: Boolean(instock)
	}

	books.push(newBook);

	res.status(201).json({
		message: "Book is added successfully",
		book: newBook
	})
});

app.listen(port)