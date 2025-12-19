const frmDangnhap = document.getElementById("frmQuenMatKhau");
const txtMatKhauNew = document.getElementById("txtMatkhauNew");
const txtTaiKhoan = document.getElementById("txtTaiKhoan");
const txtNhapLai = document.getElementById("txtNhapLai");
const meseageBox = document.getElementsByClassName("Meseage");
const btnDatlai = document.querySelector("#control > button:first-child");
const btnCancel = document.querySelector("#control > button:last-child");
// hiệu năng
// hiệu  ứng chạm chuột
const btnTong = document.querySelectorAll("#control > button");
btnTong.forEach(function (item) {
  item.addEventListener("mouseover", function () {
    item.style.backgroundColor = "rgba(173, 157, 157, 0.55)";
    item.style.cursor = "pointer";
    item.style.border = "1px solid rgba(173, 157, 157, 0.55)";
  });
  item.addEventListener("mouseout", function () {
    item.style.backgroundColor = "rgb(21, 182, 21)";
  });
});
btnDatlai.addEventListener("mouseover", function () {
  this.style.transform = "scale(1.06)";
  this.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.25)";
});
btnCancel.addEventListener("mouseover", function () {
  this.style.transform = "scale(1.06)";
  this.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.25)";
});
btnDatlai.addEventListener("mouseout", function () {
  this.style.transform = "none";
});
btnCancel.addEventListener("mouseout", function () {
  this.style.transform = "none";
});
txtNhapLai.addEventListener("keyup", function () {
  if (txtNhapLai.value != txtMatKhauNew.value) {
    meseageBox[2].innerHTML = "Mật khẩu không khớp!";
    meseageBox[2].style.color = "red";
    console.log("" + this.value + "," + txtMatKhauNew.value);
    //meseageBox[2].style.width = "100%";
  } else {
    meseageBox[2].innerHTML = "";
  }
});
btnCancel.addEventListener("click", function () {
  location.href = "../Dangnhap/index.html";
});
