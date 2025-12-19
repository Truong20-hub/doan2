// trang của học sinh
const Display_Body = document.querySelector(".body-Than");
const ThanhDieuHuongTong = document.querySelectorAll(
  "nav > a:not(nav > a:last-child)"
);
ChuyenTrang();
// function chuyển trang
function ChuyenTrang() {
  ThanhDieuHuongTong.forEach(function (navchild) {
    navchild.addEventListener("click", function () {
      const v = navchild.dataset.role;
      loadPage(v);
    });
  });
}
window.onload = function () {
  loadPage("home");
};
// function loadPage
async function loadPage(PageName) {
  const textInner = await fetch(`${PageName}.html`);
  const TextD = await textInner.text();
  Display_Body.innerHTML = TextD;
  Display_Body.setAttribute("data-page", PageName);
}
