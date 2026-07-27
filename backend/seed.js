require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book.js');

const books = [
  {
    title: "Java Programming",
    author: "James Gosling",
    category: "Technology",
    price: 500,
    stock: 50,
    image: "https://covers.openlibrary.org/b/isbn/9780135166307-L.jpg"
  },
  {
    title: "Python Crash Course",
    author: "Eric Matthes",
    category: "Technology",
    price: 650,
    stock: 40,
    image: "https://covers.openlibrary.org/b/isbn/9781593279288-L.jpg"
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    price: 850,
    stock: 35,
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    category: "Education",
    price: 1200,
    stock: 20,
    image: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg"
  },
  {
    title: "Design Patterns",
    author: "Erich Gamma",
    category: "Technology",
    price: 950,
    stock: 25,
    image: "https://covers.openlibrary.org/b/isbn/9780201633610-L.jpg"
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    category: "Technology",
    price: 900,
    stock: 30,
    image: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg"
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Classic",
    price: 300,
    stock: 100,
    image: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
  },
  {
    title: "1984",
    author: "George Orwell",
    category: "Dystopian",
    price: 350,
    stock: 75,
    image: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
  },
  {
    title: "Animal Farm",
    author: "George Orwell",
    category: "Classic",
    price: 280,
    stock: 90,
    image: "https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg"
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "Fiction",
    price: 400,
    stock: 60,
    image: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg"
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Classic",
    price: 320,
    stock: 70,
    image: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg"
  },
  {
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    category: "Classic",
    price: 450,
    stock: 35,
    image: "https://covers.openlibrary.org/b/isbn/9780143058144-L.jpg"
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    category: "Classic",
    price: 360,
    stock: 40,
    image: "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg"
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    category: "Fantasy",
    price: 600,
    stock: 90,
    image: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg"
  },
  {
    title: "Harry Potter and the Chamber of Secrets",
    author: "J.K. Rowling",
    category: "Fantasy",
    price: 620,
    stock: 80,
    image: "https://covers.openlibrary.org/b/isbn/9780439064873-L.jpg"
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Fantasy",
    price: 850,
    stock: 40,
    image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg"
  },
  {
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    category: "Fantasy",
    price: 1450,
    stock: 20,
    image: "https://covers.openlibrary.org/b/isbn/9780618640157-L.jpg"
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    price: 250,
    stock: 150,
    image: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
  },
  {
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    category: "Self-help",
    price: 360,
    stock: 85,
    image: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"
  },
  {
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    category: "Fiction",
    price: 420,
    stock: 45,
    image: "https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg"
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "History",
    price: 550,
    stock: 80,
    image: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg"
  },
  {
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "Science",
    price: 550,
    stock: 30,
    image: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg"
  },
  {
    title: "Cosmos",
    author: "Carl Sagan",
    category: "Science",
    price: 700,
    stock: 25,
    image: "https://covers.openlibrary.org/b/isbn/9780345539434-L.jpg"
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-help",
    price: 380,
    stock: 120,
    image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    category: "Self-help",
    price: 430,
    stock: 60,
    image: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg"
  },
  {
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Self-help",
    price: 300,
    stock: 90,
    image: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg"
  },
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "Psychology",
    price: 480,
    stock: 65,
    image: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg"
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    category: "Finance",
    price: 320,
    stock: 110,
    image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
  },
  {
    title: "The Lean Startup",
    author: "Eric Ries",
    category: "Business",
    price: 520,
    stock: 40,
    image: "https://covers.openlibrary.org/b/isbn/9780307887894-L.jpg"
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    category: "Business",
    price: 490,
    stock: 45,
    image: "https://covers.openlibrary.org/b/isbn/9780804139298-L.jpg"
  },
  {
    title: "The Intelligent Investor",
    author: "Benjamin Graham",
    category: "Finance",
    price: 950,
    stock: 30,
    image: "https://covers.openlibrary.org/b/isbn/9780060555665-L.jpg"
  }
];


const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/online_book_store');
        console.log("MongoDB Connected");

        await Book.deleteMany({});
        await Book.insertMany(books);
        console.log("Database seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDB();
