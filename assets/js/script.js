'use strict';

/*
  JavaScript = jezik koji stranici daje "ponašanje" (klikovi, otvaranje, zatvaranje).
  Ovdje radi samo dvije stvari:
  1) otvara/zatvara kontakte u lijevoj kartici (na mobitelu)
  2) prebacuje stranice kad klikneš meni (O meni, Iskustvo, Projekti, Kontakt)
*/


// 1) KONTAKTI: dugme "Prikaži kontakte"
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function () {
  sidebar.classList.toggle("active");   // toggle = ako je otvoreno zatvori, ako je zatvoreno otvori
});


// 2) MENI: svako dugme ima data-nav-link="ime-stranice", a svaka stranica data-page="ime-stranice"
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

for (const link of navigationLinks) {
  link.addEventListener("click", function () {
    const cilj = this.dataset.navLink;   // npr. "iskustvo"

    // prikaži samo stranicu koja odgovara kliknutom dugmetu
    for (const page of pages) {
      page.classList.toggle("active", page.dataset.page === cilj);
    }

    // označi aktivno dugme u meniju
    for (const l of navigationLinks) {
      l.classList.toggle("active", l === this);
    }

    window.scrollTo(0, 0);   // vrati na vrh stranice
  });
}
