const bookmarkLink = document.querySelector(".bookmark");
const bookmarkStorageKey = "movieTimeBookmarked";

if (bookmarkLink) {
	let isBookmarked = false;

	try {
		isBookmarked = localStorage.getItem(bookmarkStorageKey) === "true";
	} catch {
		// Storage may be unavailable when opening the page locally.
	}

	const updateBookmark = (saved) => {
		bookmarkLink.setAttribute("aria-pressed", String(saved));
		bookmarkLink.textContent = saved ? "Bookmarked" : "Bookmark";
	};

	updateBookmark(isBookmarked);

	bookmarkLink.addEventListener("click", (event) => {
		event.preventDefault();
		isBookmarked = !isBookmarked;
		updateBookmark(isBookmarked);

		try {
			localStorage.setItem(bookmarkStorageKey, String(isBookmarked));
		} catch {
			// The current-page toggle still works without persistent storage.
		}
	});
}
