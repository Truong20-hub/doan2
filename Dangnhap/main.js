const frmDangnhap = document.getElementById("frmDangnhap");
const txtMatKhau = document.getElementById("MK");
const txtTaiKhoan = document.getElementById("TK");
const meseageBox = document.getElementsByClassName("Measege_box");
const btnDangNhap = document.querySelector(
  ".TR_Tong > td:last-child > button:first-child"
);
const btnCancel = document.querySelector(
  ".TR_Tong > td:last-child > button:last-child"
);
// hiệu năng
// hiệu  ứng chạm chuột
const btnTong = document.querySelectorAll(".TR_Tong > td:last-child > button");
btnTong.forEach(function (item) {
  item.addEventListener("mouseover", function () {
    item.style.backgroundColor = "rgba(173, 157, 157, 0.55)";
    item.style.cursor = "pointer";
  });
  item.addEventListener("mouseout", function () {
    item.style.backgroundColor = "rgb(21, 182, 21)";
  });
});
const LinkQmk = document.querySelector(".tail td > a ");
LinkQmk.addEventListener("mouseover", function () {
  this.style.color = "red";
});
LinkQmk.addEventListener("mouseout", function () {
  this.style.color = "white";
});
btnDangNhap.addEventListener("mouseover", function () {
  this.style.transform = "scale(1.06)";
  this.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.25)";
});
btnCancel.addEventListener("mouseover", function () {
  this.style.transform = "scale(1.06)";
  this.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.25)";
});
btnCancel.addEventListener("mouseout", function () {
  this.style.transform = "none";
});
btnCancel.addEventListener("click", function () {
  location.href = "../QtrnguoiDung/index.html";
});
btnDangNhap.addEventListener("mouseout", function () {
  this.style.transform = "none";
});
