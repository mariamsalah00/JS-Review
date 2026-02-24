const data = [
    {
        id: 1,
        title: "The Lord of the Rings",
        publicationDate: "1954-07-29",
        author: "J. R. R. Tolkien",
        genres: ["fantasy", "high-fantasy", "adventure", "fiction", "novels", "literature"],
        hasMovieAdaptation: true,
        pages: 1216,
        translations: {
            spanish: "El señor de los anillos",
            chinese: "魔戒",
            french: "Le Seigneur des anneaux",
        },
        reviews: {
            goodreads: {
                rating: 4.52,
                ratingsCount: 630994,
                reviewsCount: 13417,
            },
            librarything: {
                rating: 4.53,
                ratingsCount: 47166,
                reviewsCount: 452,
            },
        },
    },
    {
        id: 2,
        title: "The Cyberiad",
        publicationDate: "1965-01-01",
        author: "Stanislaw Lem",
        genres: ["science fiction", "humor", "speculative fiction", "short stories", "fantasy"],
        hasMovieAdaptation: false,
        pages: 295,
        translations: {},
        reviews: {
            goodreads: {
                rating: 4.16,
                ratingsCount: 11663,
                reviewsCount: 812,
            },
            librarything: {
                rating: 4.13,
                ratingsCount: 2434,
                reviewsCount: 0,
            },
        },
    },
    {
        id: 3,
        title: "Dune",
        publicationDate: "1965-01-01",
        author: "Frank Herbert",
        genres: ["science fiction", "novel", "adventure"],
        hasMovieAdaptation: false,
        pages: 658,
        translations: {
            spanish: "",
        },
        reviews: {
            goodreads: {
                rating: 4.25,
                ratingsCount: 1142893,
                reviewsCount: 49701,
            },
        },
    },
    {
        id: 4,
        title: "Harry Potter and the Philosopher's Stone",
        publicationDate: "1997-06-26",
        author: "J. K. Rowling",
        genres: ["fantasy", "adventure"],
        hasMovieAdaptation: true,
        pages: 223,
        translations: {
            spanish: "Harry Potter y la piedra filosofal",
            korean: "해리 포터와 마법사의 돌",
            bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
            portuguese: "Harry Potter e a Pedra Filosofal",
        },
        reviews: {
            goodreads: {
                rating: 4.47,
                ratingsCount: 8910059,
                reviewsCount: 140625,
            },
            librarything: {
                rating: 4.29,
                ratingsCount: 120941,
                reviewsCount: 1960,
            },
        },
    },
    {
        id: 5,
        title: "A Game of Thrones",
        publicationDate: "1996-08-01",
        author: "George R. R. Martin",
        genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
        hasMovieAdaptation: true,
        pages: 835,
        translations: {
            korean: "왕좌의 게임",
            polish: "Gra o tron",
            portuguese: "A Guerra dos Tronos",
            spanish: "Juego de tronos",
        },
        reviews: {
            goodreads: {
                rating: 4.44,
                ratingsCount: 2295233,
                reviewsCount: 59058,
            },
            librarything: {
                rating: 4.36,
                ratingsCount: 38358,
                reviewsCount: 1095,
            },
        },
    },
];

function getBooks() {
    return data;
}

function getBook(id) {
    return data.find((d) => d.id === id);
}
// const book = getBook(3);
// // destructing in objects
// // const title = book.title; //not ideal solution
// // console.log(title);
// const { publicationDate, author, genres, title, pages, hasMovieAdaptation } = book; //destructing solution
// console.log(publicationDate);
// console.log(author);
// //destructing in arrays - rest operator -spread operator (relies on the position of the elements)
// console.log(genres);
// const [primaryGenre, secondaryGenre, ...rest] = genres;
// console.log(primaryGenre);
// console.log(secondaryGenre);
// console.log(rest) //using ... rest operator
// //spread operator
// const newArray= [...genres, "new genre"] //using ... spread operator
// console.log(newArray);
// const newObject = {
//     ...book,
//     //Adding a new property to the new object
//     rating: 4.5,
//     pages: 300//overriding the pages property of the book object

// } //using ... spread operator to create a new object with an additional property
// console.log(newObject);
// //TEMPLATE LITERALS (js + string)
// const summary = `a book named ${title} `;
// console.log(summary);
// //ternary operator
// const isLongBook =pages >1000 ? "over 1000 pages" : "less than 1000 pages";
// console.log(isLongBook);
// //arrow functions
// // function getYear(str) {
// //     return str.split("-")[0];
// // }
// // console.log(getYear(publicationDate));

// const getYear = (str) => str.split("-")[0];
// console.log(getYear(publicationDate));
// //short circuiting
// console.log(hasMovieAdaptation && " has Movie Adaptation");
// console.log(!hasMovieAdaptation && "No Movie Adaptation");
// // || Logical OR (||) | Returns the first truthy value or the last value if all are falsy.
// console.log(genres[0] || "No genre"); //returns the first genre if it exists, otherwise returns "No genre"
// console.log(book.translations.spanish || "No Spanish translation");
// console.log(book.translations.french ?? "No French translation"); //= ||
// //chaining optional
// function getTotalReviews(book) {
//     const goodreads= book.reviews.goodreads?.reviewsCount ;
//     const librarything = book.reviews.librarything?.reviewsCount ?? 0;
//     return goodreads + librarything;
// }
// console.log(getTotalReviews(book));
//MAP, FILTER, REDUCE
// console.log([1, 2, 3, 4].map((el) => el * 2));
// const books = getBooks();
// const titles=books.map((book)=> book.title)
// console.log(titles)
// const longBooks = books
//      .filter((book) => book.pages > 500)
//     .filter((book) => book.hasMovieAdaptation);
// console.log(longBooks);
// const totalPages =books.reduce(((acc, book) => acc + book.pages), 0);
// console.log(totalPages);
// const x = [3, 7, 18, 6, 5, 2];
// const sorted=x.slice().sort((a , b)=>  b -a);
// console.log(sorted);
// const sortedBooks = books.slice().sort((a, b) => a.title.localeCompare(b.title));
// console.log(sortedBooks);
// console.log(x)
// const dummyData = fetch("https://jsonplaceholder.typicode.com/todos/1")
//     .then((res) => res.json())
//     .then((data) => {
//         console.log(data);
//         return data;
//     }). catch((error) => {
//         console.error("Error fetching data:", error);
//     });
// console.log(dummyData);
async function getTodos() {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await res.json();
    console.log(data);
    return data;
}
getTodos();