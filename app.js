// ===== 1. Mảng dữ liệu phim mẫu =====
const moviesData = [
  {
    id: 1,
    title: "The Dark Knight",
    year: 2008,
    genres: ["Hành động", "Tội phạm", "Kịch tính"],
    rating: 9.0,
    duration: "152 phút",
    director: "Christopher Nolan",
    actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
    poster: "images/poster-1.png",
    fallbackPoster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=600&q=80",
    description:
      "Batman phối hợp cùng Trung úy Jim Gordon và Công tố viên Harvey Dent để triệt phá các tổ chức tội phạm tại Gotham, trước khi đối mặt với kẻ chủ mưu hỗn loạn mang tên Joker."
  },
  {
    id: 2,
    title: "Terminator 2: Judgment Day",
    year: 1991,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    rating: 8.6,
    duration: "137 phút",
    director: "James Cameron",
    actors: "Arnold Schwarzenegger, Linda Hamilton, Edward Furlong",
    poster: "images/poster-2.png",
    fallbackPoster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    description:
      "Một người máy T-800 được lập trình lại để quay về quá khứ bảo vệ cậu bé John Connor khỏi sát thủ kim loại lỏng T-1000 tối tân hơn."
  },
  {
    id: 3,
    title: "Inception",
    year: 2010,
    genres: ["Hành động", "Khoa học viễn tưởng", "Phiêu lưu"],
    rating: 8.8,
    duration: "148 phút",
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    poster: "images/poster-3.png",
    fallbackPoster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
    description:
      "Dom Cobb là bậc thầy đánh cắp bí mật từ tiềm thức trong lúc con người đang mơ. Anh nhận nhiệm vụ cuối cùng: cấy một ý tưởng mới vào tâm trí mục tiêu."
  },
  {
    id: 4,
    title: "Interstellar",
    year: 2014,
    genres: ["Khoa học viễn tưởng", "Phiêu lưu", "Kịch tính"],
    rating: 8.7,
    duration: "169 phút",
    director: "Christopher Nolan",
    actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    poster: "images/poster-4.png",
    fallbackPoster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80",
    description:
      "Khi Trái Đất dần cạn kiệt sự sống, một nhóm phi hành gia vượt qua lỗ sâu vũ trụ để tìm kiếm hành tinh mới cho nhân loại."
  },
  {
    id: 5,
    title: "Parasite",
    year: 2019,
    genres: ["Kịch tính", "Giật gân", "Hài hước"],
    rating: 8.5,
    duration: "132 phút",
    director: "Bong Joon-ho",
    actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    poster: "images/poster-5.png",
    fallbackPoster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80",
    description:
      "Gia đình ông Ki-taek nghèo khó lần lượt tìm cách thâm nhập vào làm việc cho gia đình thượng lưu Park, kéo theo chuỗi biến cố bất ngờ."
  },
  {
    id: 6,
    title: "Top Gun: Maverick",
    year: 2022,
    genres: ["Hành động", "Kịch tính"],
    rating: 8.3,
    duration: "130 phút",
    director: "Joseph Kosinski",
    actors: "Tom Cruise, Miles Teller, Jennifer Connelly",
    poster: "images/poster-6.png",
    fallbackPoster: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=600&q=80",
    description:
      "Sau hơn 30 năm phục vụ, đại tá Pete 'Maverick' Mitchell trở lại huấn luyện thế hệ phi công ưu tú cho một nhiệm vụ đặc biệt nguy hiểm."
  },
  {
    id: 7,
    title: "Spirited Away",
    year: 2001,
    genres: ["Hoạt hình", "Phiêu lưu", "Gia đình"],
    rating: 8.6,
    duration: "125 phút",
    director: "Hayao Miyazaki",
    actors: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
    poster: "images/poster-7.png",
    fallbackPoster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    description:
      "Cô bé Chihiro lạc vào thế giới linh hồn kỳ bí và phải làm việc tại nhà tắm công cộng của phù thủy Yubaba để giải cứu cha mẹ mình."
  },
  {
    id: 8,
    title: "Toy Story",
    year: 1995,
    genres: ["Hoạt hình", "Hài hước", "Gia đình"],
    rating: 8.3,
    duration: "81 phút",
    director: "John Lasseter",
    actors: "Tom Hanks, Tim Allen, Don Rickles",
    poster: "images/poster-8.png",
    fallbackPoster: "https://images.unsplash.com/photo-1558679908-541bcf1249ff?auto=format&fit=crop&w=600&q=80",
    description:
      "Chàng cao bồi đồ chơi Woody cảm thấy vị trí yêu thích của mình bị đe dọa khi cậu chủ Andy nhận được món quà mới là cảnh sát vũ trụ Buzz Lightyear."
  }
];

// ===== 2. Trạng thái ứng dụng =====
const state = {
  selectedGenres: new Set(),
  searchQuery: ""
};

// ===== 3. Tham chiếu DOM =====
const movieGridEl = document.getElementById("movieGrid");
const genreFiltersEl = document.getElementById("genreFilters");
const searchInputEl = document.getElementById("searchInput");
const clearSearchBtnEl = document.getElementById("clearSearchBtn");
const resetFilterBtnEl = document.getElementById("resetFilterBtn");
const resultCountEl = document.getElementById("resultCount");
const activeFilterSummaryEl = document.getElementById("activeFilterSummary");
const themeToggleEl = document.getElementById("themeToggle");
const movieModalEl = document.getElementById("movieModal");
const modalBodyEl = document.getElementById("modalBody");
const closeModalBtnEl = document.getElementById("closeModalBtn");

// ===== 4. Hàm Debounce tối ưu hiệu năng tìm kiếm =====
function debounce(fn, delay = 400) {
  let timerId = null;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// ===== 5. Tự động phát hiện thể loại & tạo Checkbox =====
function renderGenreFilters() {
  const genreCounts = {};

  moviesData.forEach((movie) => {
    movie.genres.forEach((genre) => {
      genreCounts[genre] = (genreCounts[genre] || 0) + 1;
    });
  });

  const uniqueGenres = Object.keys(genreCounts).sort((a, b) =>
    a.localeCompare(b, "vi")
  );

  genreFiltersEl.innerHTML = uniqueGenres
    .map((genre, index) => {
      const checkboxId = `genre-cb-${index}`;
      return `
        <div class="genre-item">
          <label for="${checkboxId}">
            <input type="checkbox" id="${checkboxId}" value="${genre}" />
            <span>${genre}</span>
          </label>
          <span class="genre-count">${genreCounts[genre]}</span>
        </div>
      `;
    })
    .join("");

  // Lắng nghe thay đổi checkbox
  genreFiltersEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", (event) => {
      const genre = event.target.value;
      if (event.target.checked) {
        state.selectedGenres.add(genre);
      } else {
        state.selectedGenres.delete(genre);
      }
      applyFilters();
    });
  });
}

// ===== 6. Hiển thị danh sách thẻ phim =====
function renderMovies(movies) {
  resultCountEl.textContent = `Đang hiển thị ${movies.length} / ${moviesData.length} bộ phim`;

  if (movies.length === 0) {
    movieGridEl.innerHTML = `
      <div class="empty-state">
        <h3>Không tìm thấy bộ phim phù hợp</h3>
        <p>Hãy thử thay đổi từ khóa tìm kiếm hoặc bỏ bớt bộ lọc thể loại.</p>
      </div>
    `;
    return;
  }

  movieGridEl.innerHTML = movies
    .map(
      (movie) => `
      <article class="movie-card" data-id="${movie.id}" tabindex="0">
        <div class="poster-wrapper">
          <img
            src="${movie.poster}"
            alt="Poster phim ${movie.title}"
            onerror="this.onerror=null; this.src='${movie.fallbackPoster}';"
            loading="lazy"
          />
          <span class="rating-pill">★ ${movie.rating.toFixed(1)}</span>
        </div>
        <div class="card-body">
          <h3 class="movie-title">${movie.title}</h3>
          <div class="movie-meta">
            <span>Năm: ${movie.year}</span>
            <span>${movie.duration}</span>
          </div>
          <div class="genre-tags">
            ${movie.genres.map((g) => `<span class="genre-tag">${g}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// ===== 7. Tích hợp bộ lọc Thể loại + Tìm kiếm theo tên =====
function applyFilters() {
  const keyword = state.searchQuery.trim().toLowerCase();
  const hasGenreFilter = state.selectedGenres.size > 0;

  const filteredMovies = moviesData.filter((movie) => {
    // Kiểm tra điều kiện thể loại (phim thuộc ít nhất 1 thể loại đã tick)
    const matchesGenre =
      !hasGenreFilter ||
      movie.genres.some((genre) => state.selectedGenres.has(genre));

    // Kiểm tra điều kiện từ khóa tên phim
    const matchesTitle =
      keyword === "" || movie.title.toLowerCase().includes(keyword);

    return matchesGenre && matchesTitle;
  });

  // Cập nhật nhãn trạng thái bộ lọc
  const badges = [];
  if (hasGenreFilter) {
    badges.push(`Thể loại: ${Array.from(state.selectedGenres).join(", ")}`);
  }
  if (keyword !== "") {
    badges.push(`Từ khóa: "${state.searchQuery.trim()}"`);
  }
  activeFilterSummaryEl.textContent =
    badges.length > 0 ? badges.join(" • ") : "Tất cả thể loại";

  renderMovies(filteredMovies);
}

// ===== 8. Cửa sổ Modal chi tiết phim =====
function openMovieModal(movieId) {
  const movie = moviesData.find((item) => item.id === Number(movieId));
  if (!movie) return;

  modalBodyEl.innerHTML = `
    <img
      class="modal-poster"
      src="${movie.poster}"
      alt="Poster phim ${movie.title}"
      onerror="this.onerror=null; this.src='${movie.fallbackPoster}';"
    />
    <div class="modal-info">
      <h2 id="modalTitle">${movie.title} (${movie.year})</h2>
      <div class="modal-sub">
        <span>⭐ ${movie.rating.toFixed(1)} / 10</span>
        <span>⏱ ${movie.duration}</span>
        <span>🎭 ${movie.genres.join(", ")}</span>
      </div>
      <p class="modal-desc">${movie.description}</p>
      <div class="modal-details-list">
        <div><strong>Đạo diễn:</strong> ${movie.director}</div>
        <div><strong>Diễn viên chính:</strong> ${movie.actors}</div>
        <div><strong>Năm phát hành:</strong> ${movie.year}</div>
      </div>
    </div>
  `;

  movieModalEl.classList.add("open");
  movieModalEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMovieModal() {
  movieModalEl.classList.remove("open");
  movieModalEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ===== 9. Light / Dark Mode với localStorage =====
const THEME_STORAGE_KEY = "movie_discovery_theme";

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const isDark = savedTheme === "dark";

  document.body.classList.toggle("dark-mode", isDark);
  themeToggleEl.checked = isDark;
}

themeToggleEl.addEventListener("change", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
});

// ===== 10. Đăng ký các sự kiện tương tác =====
const handleDebouncedSearch = debounce((value) => {
  state.searchQuery = value;
  applyFilters();
}, 400);

searchInputEl.addEventListener("input", (event) => {
  const value = event.target.value;
  clearSearchBtnEl.classList.toggle("visible", value.length > 0);
  handleDebouncedSearch(value);
});

clearSearchBtnEl.addEventListener("click", () => {
  searchInputEl.value = "";
  clearSearchBtnEl.classList.remove("visible");
  state.searchQuery = "";
  applyFilters();
  searchInputEl.focus();
});

resetFilterBtnEl.addEventListener("click", () => {
  state.selectedGenres.clear();
  state.searchQuery = "";
  searchInputEl.value = "";
  clearSearchBtnEl.classList.remove("visible");
  genreFiltersEl
    .querySelectorAll('input[type="checkbox"]')
    .forEach((cb) => (cb.checked = false));
  applyFilters();
});

// Mở modal khi click hoặc nhấn Enter trên thẻ phim
movieGridEl.addEventListener("click", (event) => {
  const card = event.target.closest(".movie-card");
  if (card) {
    openMovieModal(card.dataset.id);
  }
});

movieGridEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const card = event.target.closest(".movie-card");
    if (card) {
      openMovieModal(card.dataset.id);
    }
  }
});

// Đóng modal qua nút X, click ra nền tối hoặc bấm phím Escape
closeModalBtnEl.addEventListener("click", closeMovieModal);

movieModalEl.addEventListener("click", (event) => {
  if (event.target === movieModalEl) {
    closeMovieModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && movieModalEl.classList.contains("open")) {
    closeMovieModal();
  }
});

// ===== 11. Khởi chạy ứng dụng =====
initTheme();
renderGenreFilters();
applyFilters();