const bookList = document.querySelector("#book-list");

function addText(parent, tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function renderBook(book, index) {
  const article = document.createElement("article");
  article.className = "book";
  article.id = book.slug;

  const heading = document.createElement("div");
  heading.className = "book-heading";
  const titleGroup = document.createElement("div");
  addText(titleGroup, "p", `Livret 0${index + 1}`, "book-kicker");
  addText(titleGroup, "h3", book.title);
  addText(titleGroup, "p", book.author, "book-byline");
  addText(heading, "span", `${book.pages.length} pages présentées`, "book-count");
  heading.prepend(titleGroup);
  article.append(heading);

  const pageGrid = document.createElement("div");
  pageGrid.className = "page-grid";
  for (const page of book.pages) {
    const card = document.createElement("section");
    card.className = `page-card${page.images.length ? " has-image" : ""}`;
    addText(card, "h4", `Page ${page.number}`);

    for (const imageName of page.images) {
      const image = document.createElement("img");
      image.className = "page-image";
      image.src = `assets/${book.slug}/${encodeURIComponent(imageName)}`;
      image.alt = `Illustration du livret « ${book.title} », page ${page.number}`;
      image.loading = "lazy";
      image.decoding = "async";
      card.append(image);
    }

    const copy = document.createElement("div");
    copy.className = "page-copy";
    for (const paragraph of page.text) addText(copy, "p", paragraph);
    card.append(copy);
    pageGrid.append(card);
  }

  article.append(pageGrid);
  return article;
}

fetch("content.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Impossible de charger les livrets (${response.status}).`);
    return response.json();
  })
  .then((books) => {
    bookList.replaceChildren(...books.map(renderBook));
  })
  .catch((error) => {
    bookList.replaceChildren();
    addText(bookList, "p", `Le contenu n’a pas pu être chargé. ${error.message}`, "error");
  });
