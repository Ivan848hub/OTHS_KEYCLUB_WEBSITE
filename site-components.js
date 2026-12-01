const sitePages = [
  ["Home", "index.html"],
  ["Events", "events.html"],
  ["Recognition", "recognition.html"],
  ["Elections", "elections.html"],
  ["Resources", "resources.html"],
  ["Officer Board", "officer-board.html"]
];

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelector("[data-site-nav]").innerHTML = `
  <nav class="navbar navbar-expand-lg bg-light">
    <div class="container-fluid">
      <a class="navbar-brand" href="index.html">Oakland Tech Key Club</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          ${sitePages.map(([label, file]) => `
            <li class="nav-item">
              <a class="nav-link${currentPage === file ? " active" : ""}"${currentPage === file ? ' aria-current="page"' : ""} href="${file}">${label}</a>
            </li>
          `).join("")}
        </ul>
        <form class="d-flex" role="search">
          <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
          <button class="btn btn-outline-success" type="submit">Search</button>
        </form>
      </div>
    </div>
  </nav>
`;

document.querySelector("[data-site-footer]").innerHTML = `
  <footer class="black-section mt-auto p-4">
    <h2 class="text-white">Contact Us</h2>
    <p class="text-white">Oakland Tech Key Club</p>
    <a class="text-white" href="mailto:your-email@example.com">Email us</a>
  </footer>
`;
