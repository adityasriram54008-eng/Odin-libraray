const myLibrary = [];

const dialog = document.querySelector("#book-dialog");
const newBookBtn = document.querySelector("#new_book");
const submitBtn = document.querySelector("#submit");
const form = document.querySelector("#form");
const display = document.querySelector("#display");

newBookBtn.addEventListener("click", function () {
    dialog.showModal()
});

submitBtn.addEventListener("click", function () {
    const title = document.querySelector("#tit").value;
    const author = document.querySelector("#auth").value;
    const pages = document.querySelector("#page").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);
    form.reset();
})

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    displayBooks();
    console.log(myLibrary);
}

function displayBooks()
{
    display.textContent="";
    myLibrary.forEach(function (book) {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.id = book.id;
        const t= document.createElement("p");
        const a= document.createElement("p");
        const p= document.createElement("p");
        const r= document.createElement("p");
        const clear = document.createElement("button");

        t.textContent = `Title: ${book.title}`;
        a.textContent = `Author: ${book.author}`;
        p.textContent = `Pages: ${book.pages}`;
        clear.textContent = "Complete";

        if(book.read === true)
        {
            r.textContent = "Status: Read";
        }
        else
        {
            r.textContent = "Status: Not read";
        }
        card.append(t,a,p,r,clear);
        display.appendChild(card);

        clear.addEventListener("click", function () {
            display.removeChild(card);
        })
    })
}