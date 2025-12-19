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
  if (PageName === "class-manage") {
    QuanLyLopHocGiangVien();
  } else if (PageName === "class-manage-phu") {
    QuanlyFormPhu();
  } else if (PageName == "addLop") {
    frmNhapLop();
  } else if (PageName == "attendance") {
    frmDiemDanh();
  } else if (PageName == "attendance-phu") {
    frmAttenPhu();
  } else if (PageName == "grade-management") {
    frmGrade();
  }
}
function QuanLyLopHocGiangVien() {
  let Tag = document.querySelectorAll(
    ".container_Lop_GiangVien > div > .contentClass > div > div > span"
  );
  let btnAdd_dis = document.querySelector(
    "main[data-page='class-manage'] > div:last-child "
  );

  btnAdd_dis.addEventListener("click", function () {
    loadPage("addLop");
  });
  Tag.forEach(function (t) {
    t.addEventListener("click", function () {
      loadPage("class-manage-phu");
    });
  });
}
function QuanlyFormPhu() {
  let cancel = document.getElementById("back-to-class");
  cancel.addEventListener("click", function () {
    loadPage("class-manage");
  });
}
function frmNhapLop() {
  let btnXoa = document.querySelector(".btn-group > button:first-child");
  btnXoa.addEventListener("click", function () {
    loadPage("class-manage");
  });
}
// js củ form điểm danh
function frmDiemDanh() {
  let Tag = document.querySelectorAll(
    ".container_Lop_GiangVien > div > .contentClass > div > div > span"
  );
  // let btnAdd_dis = document.querySelector(
  //   "main[data-page='class-manage'] > div:last-child "
  // );
  // btnAdd_dis.addEventListener("click", function () {
  //   loadPage("addLop");
  // });
  Tag.forEach(function (t) {
    t.addEventListener("click", function () {
      loadPage("attendance-phu");
    });
  });
}
function frmAttenPhu() {
  let cancel = document.getElementById("back-to-class");
  cancel.addEventListener("click", function () {
    loadPage("attendance");
  });
}
function frmGrade() {
  let Tag = document.querySelectorAll(
    ".container_Lop_GiangVien > div > .contentClass > div > div > span"
  );
  let btnAdd_dis = document.querySelector(
    "main[data-page='grade-management'] > div:last-child "
  );
  btnAdd_dis.addEventListener("click", function () {
    loadPage("addLop");
  });
  Tag.forEach(function (t) {
    t.addEventListener("click", function () {
      loadPage("grade-phu");
    });
  });
}
