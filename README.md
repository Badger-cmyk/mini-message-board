# **Mini Message Board**

## **Description**

A simple message board application where users can view messages, submit new messages and open individual messages on separate pages.

Built using Node.js and Express.js, with EJS for server-side rendering. The application handles message submissions through HTML forms, processes requests using Express middleware, and dynamically renders messages from an in-memory array. It also features a custom corkboard-inspired design, with messages displayed as pinned notes.

Built as part of [The Odin Project's NodeJS curriculum](https://www.theodinproject.com/lessons/node-path-nodejs-mini-message-board).

## Live Demo
[Post a message](https://mini-message-board-gu1c.onrender.com/)

## Built With

- Node.js
- Express.js
- JavaScript (ES Modules)
- EJS
- HTML
- CSS

## Features

- View all messages on the homepage
- Submit new messages through a form
- View individual messages on separate pages
- Navigate between the homepage and individual messages
- Handle invalid message URLs with a 404 response
- Display message authors, content and timestamps
- Responsive corkboard-inspired user interface

## Run Locally

1. Clone the repository:

```bash
git clone <repository-url>
cd mini-message-board
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:8000` in your browser.

## What I Learned

- How to set up an Express application and create a server using `express()`
- How to define routes using different HTTP methods, including GET and POST
- How to use Express Router to organise application routes
- How to access route parameters through `req.params` and retrieve specific messages using array indexes
- How to use middleware, including `express.urlencoded()`, to parse incoming form data
- How to handle HTML form submissions and access submitted values through `req.body`
- How to use `res.redirect()` to redirect users after submitting a form
- How to use EJS as a template engine to dynamically generate HTML
- How to pass data from Express routes to EJS templates using `res.render()`
- How to use EJS syntax, including loops and output tags, to display dynamic content
- How to serve static assets such as CSS files using `express.static()`
- How to handle requests for resources that do not exist using HTTP 404 responses
- How to organise an Express project using separate route, view and public directories
- How to style a dynamic application using CSS, including layouts, hover effects and responsive design

**Note:** Messages are currently stored in an in-memory JavaScript array and are not persisted between server restarts.