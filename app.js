const app = document.getElementById("app");

function parseRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);

  if (parts[0] === "thuc-don" && parts[1]) {
    return { page: "detail", drinkId: parts[1] };
  }

  if (parts[0] === "thuc-don") {
    return { page: "menu" };
  }

  return { page: "home" };
}

function drinkCard(drink) {
  return `
    <a class="drink-card" href="#/thuc-don/${drink.id}">
      <img class="drink-thumb" src="${drink.image}" alt="${drink.name}" />
      <div class="drink-body">
        <span class="chip">${drink.tag}</span>
        <div class="drink-top">
          <h3>${drink.name}</h3>
          <span class="price">${formatPrice(drink.priceM)}</span>
        </div>
        <p class="muted">${drink.desc}</p>
      </div>
    </a>
  `;
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="cover-frame">
        <img src="${COVER_IMAGE}" alt="Ảnh bìa HAND COFFEE" />
      </div>
      <div>
        <p class="eyebrow">Đậm vị cà phê - Trọn ngày say mê</p>
        <h1>HAND COFFEE</h1>
        <p>Chọn một món trong thực đơn để xem ảnh chi tiết, giá size M/L và mô tả của món đó.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/thuc-don">Xem thực đơn</a>
        </div>
      </div>
    </section>

    <div class="toolbar">
      <h2 class="section-title">Thực đơn nổi bật</h2>
    </div>
    <section class="drink-grid" aria-label="Danh sách đồ uống">
      ${DRINKS.map(drinkCard).join("")}
    </section>
  `;
}

function renderMenu() {
  app.innerHTML = `
    <a class="back-link" href="#/">← Về trang chủ</a>
    <section class="menu-hero">
      <p class="eyebrow">HAND COFFEE</p>
      <h1>Thực đơn đồ uống</h1>
      <p>Bấm vào từng món để mở ảnh poster chi tiết của món đó.</p>
    </section>
    <section class="drink-grid" aria-label="Thực đơn đồ uống">
      ${DRINKS.map(drinkCard).join("")}
    </section>
  `;
}

function renderDetail(drinkId) {
  const drink = getDrink(drinkId);

  if (!drink) {
    app.innerHTML = `
      <a class="back-link" href="#/thuc-don">← Về thực đơn</a>
      <p>Không tìm thấy món đồ uống này.</p>
    `;
    return;
  }

  renderMenu();
  app.insertAdjacentHTML(
    "beforeend",
    `
      <div class="detail-panel" id="detail-overlay" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <article class="detail-card">
          <div class="detail-photo">
            <img src="${drink.image}" alt="Ảnh chi tiết ${drink.name}" />
          </div>
          <div class="detail-copy">
            <span class="chip">${drink.tag}</span>
            <p class="eyebrow">HAND COFFEE</p>
            <h2 id="detail-title">${drink.name}</h2>
            <p>${drink.desc}</p>
            <div class="size-list">
              <div class="size-row"><span>Size M</span><span>${formatPrice(drink.priceM)}</span></div>
              <div class="size-row"><span>Size L</span><span>${formatPrice(drink.priceL)}</span></div>
            </div>
            <div class="detail-actions">
              <a class="btn btn-ghost" href="#/thuc-don">Đóng</a>
            </div>
          </div>
        </article>
      </div>
    `
  );

  const overlay = document.getElementById("detail-overlay");
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      window.location.hash = "#/thuc-don";
    }
  });
}

function render() {
  const route = parseRoute();

  if (route.page === "detail") {
    renderDetail(route.drinkId);
    return;
  }

  if (route.page === "menu") {
    renderMenu();
    return;
  }

  renderHome();
}

window.addEventListener("hashchange", render);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && parseRoute().page === "detail") {
    window.location.hash = "#/thuc-don";
  }
});

render();
