const siteNameInput = document.getElementById("siteName");
const siteURLInput = document.getElementById("siteURL");
const bookmarkList = document.getElementById("bookmarkList");
const submitBtn = document.querySelector("button");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

displayBookmarks();

submitBtn.addEventListener("click", function () {
  const name = siteNameInput.value.trim();
  const url = siteURLInput.value.trim();

  if (name === "" || url === "") {
    alert("Please fill in both fields.");
    return;
  }

  const urlRegex = /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\S*)?$/i;
  if (!urlRegex.test(url)) {
    alert("Please enter a valid URL.");
    return;
  }

  const newBookmark = {
    name: name,
    url: url.startsWith("http") ? url : `https://${url}`,
  };

  bookmarks.push(newBookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  siteNameInput.value = "";
  siteURLInput.value = "";

  displayBookmarks();
});

function displayBookmarks() {
  bookmarkList.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    bookmarkList.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td>
          <a href="${bookmark.url}" target="_blank" class="btn btn-success btn-sm">
            Visit
          </a>
        </td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteBookmark(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}
