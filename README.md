## ⚙️ Features

- **Book Class (`bookc.js`)**
  - Stores `author`, `title`, and `read` status.
  - Methods:
    - `markAsRead()` → Marks the book as read.
    - `isRead()` → Checks if the book is read.

- **Library Class (`library.js`)**
  - Maintains a collection of books.
  - Methods:
    - `addBook(book)` → Adds a new book.
    - `getBooks()` → Returns all books.
    - `removeBook(index)` → Removes a book by index.

- **Main Script (`main.js`)**
  - Handles form submission to add books.
  - Updates the book count dynamically.
  - Renders the library list with options to:
    - **Mark as read** (strikes through the book title).
    - **Remove** a book.

- **UI (`index.html`)**
  - Form to input author and book name.
  - Dynamic list of added books.
  - Styled with **TailwindCSS**.

---

## 🚀 Getting Started

1. Clone or download the project.
2. Open `index.html` in a browser.
3. Add books using the form:
   - Enter **Author Name** and **Book Title**.
   - Click **Add**.
4. Manage your library:
   - Click **Mark as read** to strike through a book.
   - Click **Remove** to delete a book.

---

## 📸 Example Workflow

1. Add a book:  
   - Author: *George Orwell*  
   - Title: *1984*  
   → Appears in the list.

2. Mark it as read:  
   - The book title is displayed with a line-through.

3. Remove it:  
   - The book disappears from the list.

---

## 🛠️ Technologies Used

- **HTML5**
- **JavaScript (ES6 Classes)**
- **TailwindCSS** (for styling)

---

## 📌 Future Improvements

- Add local storage support to persist books.
- Allow editing book details.
- Add categories or genres.
- Implement search/filter functionality.

---
## 🔗link:https://dhinaseelan.github.io/library-book-management/
