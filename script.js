const blogs = [
  {
    title: "Learn HTML in 1 Hour",
    snippet: "Step-by-step HTML guide for beginners to start building websites quickly...",
    image: "images/blog1.jpg",
    link: "post.html"
  },
  {
    title: "JavaScript Basics for Beginners",
    snippet: "Understanding JS fundamentals: variables, functions, and events explained...",
    image: "images/blog2.jpg",
    link: "post.html"
  },
  {
    title: "Top 10 VS Code Extensions",
    snippet: "Boost your coding productivity with these essential VS Code extensions...",
    image: "images/blog3.jpg",
    link: "post.html"
  },
  {
    title: "CSS Flexbox Crash Course",
    snippet: "Learn how to use CSS Flexbox to create responsive layouts easily...",
    image: "images/blog4.jpg",
    link: "post.html"
  },
  {
    title: "ReactJS Basics",
    snippet: "A beginner-friendly guide to understanding ReactJS components, state, and props...",
    image: "images/blog5.jpg",
    link: "post.html"
  }
];

// Select the container
const blogContainer = document.querySelector(".blog-container");

// Function to create blog cards
function displayBlogs() {
  blogContainer.innerHTML = ""; // clear container first
  blogs.forEach(blog => {
    const card = document.createElement("div");
    card.classList.add("blog-card");

    card.innerHTML = `
      <img src="${blog.image}" alt="${blog.title}">
      <h3>${blog.title}</h3>
      <p>${blog.snippet}</p>
      <a href="${blog.link}" class="read-more">Read More</a>
    `;
    blogContainer.appendChild(card);
  });
}

// Call the function
displayBlogs();
// js/script.js
const mobileMenu = document.getElementById("mobile-menu");
const navUl = document.querySelector("header nav ul");

mobileMenu.addEventListener("click", () => {
  navUl.classList.toggle("active");
});
constblogs = [
  {
    title: "Learn HTML in 1 Hour",
    snippet: "Step-by-step HTML guide for beginners...",
    image: "images/blog1.jpg",
    link: "post.html",
    category: "HTML"
  },
  {
    title: "JavaScript Basics for Beginners",
    snippet: "Understanding JS fundamentals...",
    image: "images/blog2.jpg",
    link: "post.html",
    category: "JavaScript"
  },
  {
    title: "Top 10 VS Code Extensions",
    snippet: "Boost your coding productivity...",
    image: "images/blog3.jpg",
    link: "post.html",
    category: "Tools"
  },
  {
    title: "CSS Flexbox Crash Course",
    snippet: "Learn how to use CSS Flexbox...",
    image: "images/blog4.jpg",
    link: "post.html",
    category: "CSS"
  },
  {
    title: "ReactJS Basics",
    snippet: "A beginner-friendly guide to ReactJS...",
    image: "images/blog5.jpg",
    link: "post.html",
    category: "ReactJS"
  }
];

// Function to display blogs with optional category filter
function displayBlogs(category = "All") {
  blogContainer.innerHTML = "";
  const filteredBlogs = category === "All" ? blogs : blogs.filter(blog => blog.category === category);

  filteredBlogs.forEach(blog => {
    const card = document.createElement("div");
    card.classList.add("blog-card");

    card.innerHTML = `
      <img src="${blog.image}" alt="${blog.title}">
      <h3>${blog.title}</h3>
      <p>${blog.snippet}</p>
      <a href="${blog.link}" class="read-more">Read More</a>
    `;
    blogContainer.appendChild(card);
  });
}

// Initial display
displayBlogs();

// Category filter click events
const categoryList = document.querySelectorAll("#category-list li");
categoryList.forEach(item => {
  item.addEventListener("click", () => {
    // Remove active class from all
    categoryList.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    const category = item.getAttribute("data-category");
    displayBlogs(category);
  });
});
// ----- COMMENT SECTION -----
const commentForm = document.getElementById("comment-form");
const commentsList = document.getElementById("comments-list");

commentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const comment = document.getElementById("comment").value;

  // Create comment element
  const div = document.createElement("div");
  div.classList.add("comment-item");
  div.innerHTML = `<strong>${name}</strong><p>${comment}</p>`;

  commentsList.appendChild(div);

  // Clear form
  commentForm.reset();
});

// ----- NEWSLETTER SIGNUP -----
const newsletterForm = document.getElementById("newsletter-form");
const newsletterMsg = document.getElementById("newsletter-msg");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;

  // Simple frontend confirmation
  newsletterMsg.textContent = `Thanks for subscribing, ${email}!`;

  // Clear form
  newsletterForm.reset();
});

