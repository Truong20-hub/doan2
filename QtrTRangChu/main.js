const bottom = document.querySelector("#bottom");
async function loadPage(PageName) {
  const textInner = await fetch(`${PageName}.html`);
  const TextD = await textInner.text();
  bottom.innerHTML = TextD;
  bottom.setAttribute("data-page", PageName);
  if (PageName === "thongtintaikhoan") {
    ThongTinTaiKhoan();
  } else if (PageName === "quanlykhoa") {
    QuanlyKhoa();
  } else if (PageName === "quanlynganh") {
    quanlyNganh();
  } else if (PageName === "quanlymonhoc") {
    quanlymonhoc();
  } else if (PageName === "quanlytaikhoan") {
    quanlytaikhoan();
  } else if (PageName === "quanlygiangvien") {
    QLGiangVien();
  } else if (PageName === "quanlysinhvien") {
    QuanLySinhVien();
  } else if (PageName === "quanlylophoc") {
    QuanLyLopHanhChinh();
  }
}

window.onload = function () {
  loadPage("quanlylophoc");
};
// hiệu ứng trang thông tin tài khoản
function ThongTinTaiKhoan() {
  const view_ct = document.querySelector(
    "#top > div > div:last-child > .Menu_child > img"
  );
  const logo = document.querySelector("#top > div > div:first-child");
  const menuChild = document.querySelector("#top > div > div:last-child > ul");
  const click_out = document.querySelector("#bottom > .click-out");
  const Menu_tag = document.querySelector("#left");
  const container = document.querySelector("#container");
  const archery = document.querySelector("#bottom > div > img");

  const tagDMdad = document.querySelectorAll(".tagTrung");
  let p = true;
  click_out.addEventListener("click", function () {
    if (p) {
      archery.style.transform = "rotate(273deg)";
      container.style.gridTemplateColumns = "0px  1fr";
      container.style.gridTemplateRows = "100px 1fr";
      logo.style.opacity = "1";
      logo.style.width = "7%";
      Menu_tag.style.width = "0";
      Menu_tag.style.opacity = "0";
      p = false;
    } else {
      archery.style.transform = "rotate(90deg)";
      container.style.gridTemplateColumns = "300px  1fr";
      container.style.gridTemplateRows = "100px 1fr";
      bottom.style.removeProperty("grid-column-start");
      bottom.style.removeProperty("grid-column-end");
      Menu_tag.style.gridRowStart = "1";
      Menu_tag.style.gridRowEnd = "3";
      Menu_tag.style.width = "300px";
      Menu_tag.style.transition = "width 0.1s 0.1s ease";
      logo.style.opacity = "0";
      logo.style.width = "10%";
      Menu_tag.style.opacity = "1";
      p = true;
    }
  });
}
const Btn_child_thu_nho = document.getElementById("btnMenu_child");
const hienThi_dangXuat = document.querySelector(".Drop-down");
let p = true;
Btn_child_thu_nho.addEventListener("click", function () {
  if (p) {
    hienThi_dangXuat.style.display = "flex";
    p = false;
  } else {
    hienThi_dangXuat.style.display = "none";
    p = true;
  }
});
// hiệu ứng chuyển trang
action();
function action() {
  let p = [];
  var tag_chung = document.querySelectorAll(".tag");

  for (let i = 0; i < tag_chung.length; i++) {
    p[i] = true;
    tag_chung[i].addEventListener("click", function () {
      tag_chung.forEach(function (tag) {
        tag.style.backgroundColor = "#1e3faa";
        tag.style.border = "none";
      });
      if (p[i]) {
        let pageName = tag_chung[i].dataset.role;
        tag_chung[i].style.backgroundColor = "#475EA2";
        tag_chung[i].style.borderLeft = "10px solid blue";
        p[i] = false;
        loadPage(pageName);
      }
      p[i] = true;
    });
  }
}
// hiệu ứng trang khoa
function QuanlyKhoa() {
  const FormNhapkhoa = document.getElementById("formNhapKhoa");
  const btnThemMoi = document.getElementById("btnThem");
  btnThemMoi.onclick = function () {
    const content = btnThemMoi.dataset.role;
    loadForm(content);
    FormNhapkhoa.style.display = "block";
  };
  let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
  let lit = document.querySelector("#dsKhoa_");
  loadDsKhoa(lit, dsKhoa);
  const btnsuaNgoai = document.querySelectorAll(".btnsua_");
  btnsuaNgoai.forEach(function (value, i) {
    value.addEventListener("click", function () {
      const content = value.dataset.role;
      loadForm(content, i, true);
      FormNhapkhoa.style.display = "block";
    });
  });
  let btnXoa = document.querySelectorAll(".btnXoa_");
  btnXoa.forEach(function (value, i) {
    value.addEventListener("click", function () {
      console.log(value);
      let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
      let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
      const content_ma = dsKhoa[i].maKhoa;

      const khoa = new Khoa();
      if (khoa.remove(content_ma)) {
        loadPage("quanlykhoa");
      }
    });
  });
  const Tk_khoa = document.querySelector("#tk_khoa");
  TimKiemDSChinh(Tk_khoa, dsKhoa, lit, "tenKhoa", loadDsKhoa, false);
}
function HanhDongKhoa(FormNhapkhoa, j, t) {
  const txtMaKhoa = document.querySelector("#txtMaKhoa");
  const txtTenKhoa = document.querySelector("#txtTenKhoa");
  const btnClose = FormNhapkhoa.querySelector("#btnclose");
  const btnthoat = FormNhapkhoa.querySelector("#btnThoat");
  const btnThem = FormNhapkhoa.querySelector("#btnluu");
  console.log("btnThem:", btnThem);

  const txtTong = document.querySelectorAll(
    '.nhaptt > .nhapttct > div > .nhapThongTin > div > input[type="text"],input[type="tel"]'
  );
  const mesLoi = document.querySelector("#mesLoi");
  const mesText = document.querySelector("#mes_text");

  const dsgv_khoa = document.querySelector("#dsgv_khoa");
  const txtEmail = FormNhapkhoa.querySelector("#txtEmail");
  const txtSDT = FormNhapkhoa.querySelector("#txtSDT");
  const msgEmail = FormNhapkhoa.querySelector("#msgEmail");
  const msgSDT = FormNhapkhoa.querySelector("#msgSDT");
  const msg = FormNhapkhoa.querySelectorAll(".msg");
  const combo = document.querySelector("#txtTruongKhoa");
  let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || "[]";
  const TimKiem = document.getElementById("TimKiem");
  let dsGiangVien_1 = JSON.parse(localStorage.getItem("dsGiangVien")) || [];

  let lit = document.querySelector("#dsKhoa_");
  TimKiemDSPhu(TimKiem, dsGiangVien_1, dsKhoa, dsgv_khoa, "hoTen", lit, false);

  if (t) {
    const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
    let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
    loadlit(dsgv_khoa, dsKhoa, dsGiangVien);
    txtMaKhoa.value = dsKhoa[j].maKhoa;
  }
  const dsKhoa_1 = JSON.parse(localStorage.getItem("dsKhoa")) || [];
  let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
  loadlit(dsgv_khoa, dsKhoa_1, dsGiangVien);

  btnClose.addEventListener("click", function () {
    FormNhapkhoa.style.display = "none";
  });
  btnthoat.addEventListener("click", function () {
    FormNhapkhoa.style.display = "none";
  });
  // channgoaile
  ktrarong(txtTong, msg);
  // kiểm tra email
  txtEmail.addEventListener("keyup", function () {
    isemail(txtEmail.value, msgEmail);
  });
  txtSDT.addEventListener("keyup", function () {
    isNumber(txtSDT, txtSDT.value, msgSDT);
  });

  btnThem.addEventListener("click", function () {
    let danhdau = true;
    const dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
    const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];

    // 1. Kiểm tra rỗng
    txtTong.forEach((vl, i) => {
      if (vl.value.trim() === "") {
        msg[i].innerHTML = "Vui lòng không để trống";
        msg[i].style.display = "block";
        msg[i].style.color = "red";
        danhdau = false;
      } else {
        msg[i].style.display = "none";
      }
    });

    // 2. Kiểm tra danh sách giảng viên
    if (dsGiangVien.length === 0) {
      hienThongBaoLoi("Chưa có giảng viên để gán cho khoa!", 2000);
      return;
    }

    // 3. Kiểm tra mã khoa trùng
    const khoaTrung = dsKhoa.find((vl) => vl.maKhoa === txtMaKhoa.value);
    if (khoaTrung) {
      hienThongBaoLoi("Mã khoa đã tồn tại!", 2000);
      return;
    }

    // 4. Nếu dữ liệu hợp lệ
    if (danhdau) {
      const khoa = new Khoa(
        txtMaKhoa.value,
        txtTenKhoa.value,
        txtSDT.value,
        txtEmail.value,
        combo.value
      );
      khoa.save();
      hienThongBaoThanh("Thêm thành công!", 2000);
      txtMaKhoa.value = "";
      txtTenKhoa.value = "";
      txtSDT.value = "";
      txtEmail.value = "";
      combo.value = "";
      combo.innerHTML = "";
      const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
      loadlit(dsgv_khoa, dsKhoa, dsGiangVien);
      loadPage("quanlykhoa");
    } else {
      hienThongBaoLoi("Lỗi! Lưu thất bại", 2000);
    }
  });

  const btnSua = document.querySelector("#btnsua");
  btnSua.addEventListener("click", function () {
    let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
    let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
    const content_ma = txtMaKhoa.value;
    if (content_ma === "") {
      hienThongBaoLoi("lỗi! Ko được để trống mã khoa");
    } else {
      let arr = dsKhoa.find(function (vl, i) {
        return vl.maKhoa === txtMaKhoa.value;
      });
      if (arr) {
        const ob = {
          maKhoa: txtMaKhoa.value,
          tenKhoa: txtTenKhoa.value,
          sdt: txtSDT.value,
          email: txtEmail.value,
          truongKhoa: combo.value,
        };
        const khoa = new Khoa();
        if (khoa.update(txtMaKhoa.value, ob)) {
          hienThongBaoThanh("Sửa thành công!");
          (txtMaKhoa.value = ""),
            (txtTenKhoa.value = ""),
            (txtSDT.value = ""),
            (txtEmail.value = ""),
            (combo.value = "");
          combo.innerHTML = "";
          loadPage("quanlykhoa");
        } else {
          (txtMaKhoa.value = ""),
            (txtTenKhoa.value = ""),
            (txtSDT.value = ""),
            (txtEmail.value = ""),
            (combo.value = "");
          combo.innerHTML = "";
          hienThongBaoLoi("lỗi! sửa không thành công!");
        }
      } else {
        (txtMaKhoa.value = ""),
          (txtTenKhoa.value = ""),
          (txtSDT.value = ""),
          (txtEmail.value = ""),
          (combo.value = "");
        combo.innerHTML = "";
        hienThongBaoLoi("Lỗi! mã khoa chưa  tồn tại");
      }
    }
  });
}
function hienThongBaoLoi(message, time = 3000) {
  const mesLoi = document.getElementById("mesLoi");
  const mesText = document.getElementById("mes_text");

  // Gán nội dung lỗi
  mesText.textContent = message;

  // Reset trạng thái cũ
  mesLoi.style.display = "flex";
  mesLoi.style.opacity = "0";
  mesLoi.style.width = "0";
  mesLoi.style.transition = "opacity 0.5s ease, width 0.5s ease";

  // Cho hiệu ứng hiện dần
  setTimeout(() => {
    mesLoi.style.opacity = "1";
    mesLoi.style.width = "350px";
  }, 10);

  // Sau 'time' mili-giây thì ẩn dần
  setTimeout(() => {
    mesLoi.style.opacity = "0";
    mesLoi.style.width = "0";

    // Sau khi hiệu ứng ẩn xong thì ẩn hoàn toàn
    setTimeout(() => {
      mesLoi.style.display = "none";
      mesText.textContent = "";
    }, 500);
  }, time);
}
function hienThongBaoThanh(message, time = 3000) {
  const mesthanh = document.getElementById("mesthanh");
  const mesText = document.getElementById("mes_thanh");

  // Gán nội dung lỗi
  mesText.textContent = message;

  // Reset trạng thái cũ
  mesthanh.style.display = "flex";
  mesthanh.style.opacity = "0";
  mesthanh.style.width = "0";
  mesthanh.style.transition = "opacity 0.5s ease, width 0.5s ease";

  // Cho hiệu ứng hiện dần
  setTimeout(() => {
    mesthanh.style.opacity = "1";
    mesthanh.style.width = "350px";
  }, 10);

  // Sau 'time' mili-giây thì ẩn dần
  setTimeout(() => {
    mesthanh.style.opacity = "0";
    mesthanh.style.width = "0";

    // Sau khi hiệu ứng ẩn xong thì ẩn hoàn toàn
    setTimeout(() => {
      mesLoi.style.display = "none";
      mesText.textContent = "";
    }, 500);
  }, time);
}
function loadDsKhoa(tbody, arr) {
  let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];

  let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
  arr.forEach(function (value) {
    var gv = dsGiangVien.find(function (vl) {
      return vl.maGiangVien === value.truongKhoa;
    });
    const tr = document.createElement("tr");
    tr.innerHTML = `
              <td class="value_mk">${value.maKhoa}</td>
              <td>${value.tenKhoa}</td>
              <td>${value.sdt}</td>
              <td>${value.email}</td>
              <td>${gv.hoTen}</td>
              <td>
                <button class="btnsua_" data-role="nhapKhoa">
                  <i class="fa-solid fa-pen-to-square" style="color: #007bff;"></i>
                </button>
                <button class="btnXoa_" data-role="nhapKhoa">
                  <i class="fa-solid fa-trash" style="color: #dc3545;"></i>
                </button>`;
    tbody.appendChild(tr);
  });
}
// function kiểm tra số
function isNumber(input, str, msg) {
  if (isNaN(Number(str))) {
    msg.innerHTML = "Vui lòng nhập số!";
    msg.style.display = "block";
    msg.style.color = "red";

    return;
  } else {
    if (str.length < 9 || str.length > 11) {
      msg.innerHTML = "vui lòng nhập số có độ dài từ 9-11 ký tự";
      msg.style.display = "block";
      msg.style.color = "red";
    } else {
      msg.style.display = "none";
    }
  }
}
// function kiểm tra email
function isemail(email, msg) {
  // đầu tiên kiểm tra xem có bao nhiêu cái "@";
  const arr = email.split("");
  const ar = arr.filter(function (key) {
    return key === "@";
  });
  if (ar.length !== 1) {
    msg.innerHTML = "vui lòng kiểm tra cau truc email";
    msg.style.display = "block";
    msg.style.color = "red";
    return false;
  } else {
    const xyz = email.split("@");
    const xy = xyz[0];
    const z = xyz[1];

    if (xy === "" || z === "") {
      msg.innerHTML = "email không họp lệ";
      msg.style.display = "block";
      msg.style.color = "red";
      return false;
    }
    if (
      z.startsWith(".") ||
      xy.startsWith(".") ||
      z.endsWith(".") ||
      xy.endsWith(".")
    ) {
      msg.innerHTML = "Email không hợp lệ";
      msg.style.display = "block";
      msg.style.color = "red";
      return false;
    } else {
      if (!z.includes(".")) {
        msg.innerHTML = "Email không hợp lệ";
        msg.style.display = "block";
        msg.style.color = "red";
        return false;
      } else {
        const arrz = z.split("");
        const index = arrz.indexOf(".");
        if (arrz[index + 1] === ".") {
          msg.innerHTML = "Email không hợp lệ";
          msg.style.display = "block";
          msg.style.color = "red";
          return false;
        } else {
          msg.style.display = "none";
        }
        if (xy.includes(".")) {
          msg.innerHTML = "email không họp lệ";
          msg.style.display = "block";
          msg.style.color = "red";
          return false;
        }
        return true;
      }
    }
  }
}
// function load form
async function loadForm(nameform, i, t) {
  const cos = await fetch(`${nameform}.html`);
  const text = await cos.text();
  const FormNhapkhoa = document.getElementById("formNhapKhoa");
  FormNhapkhoa.innerHTML = text;
  await new Promise((resolve) => setTimeout(resolve, 10));
  if (nameform === "nhapKhoa") {
    await HanhDongKhoa(FormNhapkhoa, i, t);
  } else if (nameform === "nhapnganh") {
    await HanhDongNhapNganh(FormNhapkhoa, i, t);
  } else if (nameform === "nhapMonHoc") {
    await HanhDongNhapmonhoc(FormNhapkhoa, i, t);
  } else if (nameform === "nhapTaiKhoan") {
    await hanhdongTaiKhoan(FormNhapkhoa, i, t);
  } else if (nameform === "NhapGiangVien") {
    await hanhdongGiangVien(FormNhapkhoa, i, t);
  } else if (nameform === "nhapSinhVien") {
    await hanhdongSinhVien(FormNhapkhoa, i, t);
  } else if (nameform === "nhapLopHC") {
    await HanhDongNhapLopHoc(FormNhapkhoa, i, t);
  }
}
HieuUng();
function HieuUng() {
  let v = [];
  for (let i = 0; i < tagDMdad.length; i++) {
    v[i] = true;
    tagDMdad[i].addEventListener("click", function () {
      if (v[i]) {
        ulchild[i].style.display = "block";
        v[i] = false;
      } else {
        ulchild[i].style.display = "none";
        v[i] = true;
      }
    });
  }
}
// kiểm tra txt rong
function ktrarong(txtTong, msg) {
  txtTong.forEach(function (vl, i) {
    vl.addEventListener("blur", function () {
      console.log("bạn vừa nhấp vào input");
      if (vl.value.trim() === "") {
        msg[i].innerHTML = "vui lòng không để trống";
        msg[i].style.display = "block";
        msg[i].style.color = "red";
      } else {
        msg[i].style.display = "none";
      }
    });
    vl.addEventListener("keydown", function () {
      if (vl.value.trim() === "") {
        msg[i].innerHTML = "";
        msg[i].style.display = "none";
      }
    });
  });
}
// hiệu ứng
// var key = true;
// view_ct.addEventListener("click", function () {
//   if (key) {
//     menuChild.style.display = "inline-block";
//     this.style.backgroundColor = "rgba(19, 12, 12, 0.56)";
//     key = false;
//   } else {
//     menuChild.style.display = "none";
//     this.style.backgroundColor = "white";
//     key = true;
//   }
// });
// mô phỏng chức năng giảng viên
// === Tạo sẵn 5 bản ghi giảng viên mẫu ===
function loadlit(dsGiangVien, dsKhoa, ar) {
  dsGiangVien.innerHTML = "";
  const dsGv = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
  const arr_number = [];
  ar.forEach(function (gv) {
    const K = dsKhoa.some(function (khoa) {
      return gv.maGiangVien === khoa.truongKhoa;
    });
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${gv.maGiangVien}</td>
      <td>${gv.hoTen}</td>
      <td>
        <button type="button" class="chon" style = "${
          K ? "background-color: #cccccc; color: #666666" : ""
        }">
          Chọn
        </button>
      </td>`;
    dsGiangVien.appendChild(tr);
  });
  const combo = document.querySelector("#txtTruongKhoa");
  const btnChon = document.querySelectorAll(".chon");
  console.log(btnChon);
  btnChon.forEach(function (btn, i) {
    btn.addEventListener("click", function (e) {
      console.log(e.target);
      const dsGv = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
      const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
      const gv = dsGv[i];
      const laGiangVien = dsKhoa.some(function (Khoa) {
        return Khoa.truongKhoa === gv.maGiangVien;
      });
      if (!laGiangVien) {
        combo.innerHTML = `<option value="${dsGv[i].maGiangVien}">${dsGv[i].hoTen}</option>`;
      }
    });
  });
}
// function quanlyNganh
function quanlyNganh() {
  const FormNhapNganh = document.getElementById("formNhapKhoa");
  const btnThemMoi = document.getElementById("btnThem");
  btnThemMoi.onclick = function () {
    const content = btnThemMoi.dataset.role;
    loadForm(content);
    FormNhapNganh.style.display = "block";
  };
  const dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
  const dsNganh_display = document.querySelector("#dsNganh_");
  loadDsNganh(dsNganh_display, dsNganh);
  const btnsuaNgoai = document.querySelectorAll(".btnsua_");
  btnsuaNgoai.forEach(function (value, i) {
    value.addEventListener("click", function () {
      const content = value.dataset.role;
      loadForm(content, i, true);
      FormNhapNganh.style.display = "block";
    });
  });
  let btnXoa = document.querySelectorAll(".btnXoa_");
  btnXoa.forEach(function (value, i) {
    value.addEventListener("click", function () {
      console.log(value);
      let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
      let dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
      const content_ma = dsNganh[i].maKhoa;

      const nganh = new Nganh();
      if (nganh.remove(content_ma)) {
        loadPage("quanlynganh");
      }
    });
  });
  const Tk_khoa = document.querySelector("#tk_khoa");
  TimKiemDSChinh(
    Tk_khoa,
    dsNganh,
    dsNganh_display,
    "tenNganh",
    loadDsNganh,
    false
  );
}
function HanhDongNhapNganh(FormNhapkhoa, j, t) {
  const txtMaNganh = document.querySelector("#txtMaNganh");
  const txtTenNganh = document.querySelector("#txtTenNganh");
  const btnClose = FormNhapkhoa.querySelector("#btnclose");
  const btnthoat = FormNhapkhoa.querySelector("#btnThoat");
  const btnThem = FormNhapkhoa.querySelector("#btnluu");
  console.log("btnThem:", btnThem);

  const txtTong = document.querySelectorAll(
    '.nhaptt > .nhapttct > div > .nhapThongTin > div > input[type="text"]'
  );
  const mesLoi = document.querySelector("#mesLoi");
  const dsNganh_display = document.querySelector("dsNganh_");
  const mesText = document.querySelector("#mes_text");
  const combo = document.querySelector("#txtMaKhoa");
  const dskhoa_Nganh = document.querySelector("#dskhoa_display");
  const txtEmail = FormNhapkhoa.querySelector("#txtEmail");
  const txtSDT = FormNhapkhoa.querySelector("#txtSDT");
  const msg = FormNhapkhoa.querySelectorAll(".msg");
  const dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
  let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || "[]";
  const radioall = document.querySelectorAll(
    '#txtTrinhDoDaoTao > label > input[type="radio"]'
  );
  const TimKiem = document.getElementById("TimKiem");
  TimKiemDSPhu(
    TimKiem,
    dsKhoa,
    dsNganh,
    dskhoa_Nganh,
    "tenKhoa",
    loadlit_Nganh,
    false
  );

  if (t) {
    const dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
    let dsKhoa_1 = JSON.parse(localStorage.getItem("dsKhoa")) || [];
    txtMaNganh.value = dsNganh[j].maNganh;
  }
  var txtTrinhDoDaotao = "";
  loadlit_Nganh(dskhoa_Nganh, dsNganh, dsKhoa);
  // chon radio
  radioall.forEach(function (radio) {
    radio.addEventListener("change", function () {
      console.log(radio.value);
      txtTrinhDoDaotao = radio.value;
    });
  });
  console.log(txtTrinhDoDaotao);
  // nút thoát
  btnClose.addEventListener("click", function () {
    FormNhapkhoa.style.display = "none";
  });
  btnthoat.addEventListener("click", function () {
    FormNhapkhoa.style.display = "none";
  });
  // channgoaile
  ktrarong(txtTong, msg);
  btnThem.addEventListener("click", function () {
    let danhdau = true;
    const dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
    const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];

    // 1. Kiểm tra rỗng
    txtTong.forEach((vl, i) => {
      if (vl.value.trim() === "") {
        msg[i].innerHTML = "Vui lòng không để trống";
        msg[i].style.display = "block";
        msg[i].style.color = "red";
        danhdau = false;
      } else {
        msg[i].style.display = "none";
      }
    });
    // 1.1 kiem tra co ton tai gia tri khong
    if (txtTrinhDoDaotao === "") {
      hienThongBaoLoi("Vui lòng chọn trình độ đào tạo!");
      return;
    }
    // 2. Kiểm tra danh sách giảng viên
    if (dsKhoa.length === 0) {
      hienThongBaoLoi("Chưa có giảng viên để gán cho khoa!", 2000);
      return;
    }

    // 3. Kiểm tra mã ngành trùng
    const nganhtrung = dsNganh.find(function (value, i) {
      return value.maNganh === txtMaNganh.value;
    });
    if (nganhtrung) {
      hienThongBaoLoi("Mã khoa đã tồn tại!", 2000);
      return;
    }

    // 4. Nếu dữ liệu hợp lệ
    if (danhdau) {
      const nganh = new Nganh(
        txtMaNganh.value,
        txtTenNganh.value,
        combo.value,
        txtTrinhDoDaotao
      );
      nganh.save();
      hienThongBaoThanh("Thêm thành công!", 2000);
      (txtMaNganh.value = ""),
        (txtTenNganh.value = ""),
        (combo.innerHTML = ""),
        (txtTrinhDoDaotao = "");
      const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
      loadlit_Nganh(dskhoa_Nganh, dsNganh, dsKhoa);
      loadPage("quanlynganh");
    } else {
      hienThongBaoLoi("Lỗi! Lưu thất bại", 2000);
    }
  });
  const btnSua = document.querySelector("#btnsua");
  btnSua.addEventListener("click", function () {
    let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
    let dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
    const content_ma = txtMaNganh.value;
    if (content_ma === "") {
      hienThongBaoLoi("lỗi! Ko được để trống mã khoa");
    } else {
      let arr = dsNganh.find(function (vl, i) {
        return vl.maNganh === txtMaNganh.value;
      });
      if (arr) {
        const ob = {
          maNganh: txtMaNganh.value,
          tenNganh: txtTenNganh.value,
          maKhoa: combo.value,
          TrinhDoDaoTao: txtTrinhDoDaotao,
        };
        let nganh = new Nganh();
        if (nganh.update(txtMaNganh.value, ob)) {
          hienThongBaoThanh("Sửa thành công!");
          (txtMaNganh.value = ""),
            (txtTenNganh.value = ""),
            (combo.innerHTML = ""),
            (txtTrinhDoDaotao = "");
          loadPage("quanlynganh");
        } else {
          (txtMaNganh.value = ""),
            (txtTenNganh.value = ""),
            (combo.innerHTML = ""),
            (txtTrinhDoDaotao = "");
          hienThongBaoLoi("lỗi! sửa không thành công!");
        }
      } else {
        (txtMaNganh.value = ""),
          (txtTenNganh.value = ""),
          (combo.innerHTML = ""),
          (txtTrinhDoDaotao = "");
        hienThongBaoLoi("Lỗi! mã ngành chưa  tồn tại");
      }
    }
  });
}
function loadlit_Nganh(listdsKhoa, dsNganh, ar) {
  listdsKhoa.innerHTML = "";
  const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
  const arr_number = [];
  ar.forEach(function (khoa) {
    const K = dsNganh.some(function (Nganh) {
      return khoa.maKhoa === Nganh.maKhoa;
    });
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${khoa.maKhoa}</td>
      <td>${khoa.tenKhoa}</td>
      <td>
        <button type="button" class="chon">
          Chọn
        </button>
      </td>`;
    listdsKhoa.appendChild(tr);
  });
  const combo = document.querySelector("#txtMaKhoa");
  const btnChon = document.querySelectorAll(".chon");
  console.log(btnChon);
  btnChon.forEach(function (btn, i) {
    btn.addEventListener("click", function (e) {
      console.log(e.target);
      const dsGv = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
      const dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
      const khoa = dsKhoa[i];
      combo.innerHTML = `<option value="${dsKhoa[i].maKhoa}">${dsKhoa[i].tenKhoa}</option>`;
    });
  });
}
function loadDsNganh(tbody, arr) {
  let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
  let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
  arr.forEach(function (value) {
    var Khoa = dsKhoa.find(function (vl) {
      return vl.maKhoa === value.maKhoa;
    });
    const tr = document.createElement("tr");
    tr.innerHTML = `
              <td class="value_mk">${value.maNganh}</td>
              <td>${value.tenNganh}</td>
              <td>${Khoa.tenKhoa}</td>
              <td>${value.TrinhDoDaoTao}</td>
              <td>
                <button class="btnsua_" data-role="nhapnganh">
                  <i class="fa-solid fa-pen-to-square" style="color: #007bff;"></i>
                </button>
                <button class="btnXoa_" data-role="nhapnganh">
                  <i class="fa-solid fa-trash" style="color: #dc3545;"></i>
                </button>`;
    tbody.appendChild(tr);
  });
}
function TimKiemDSPhu(
  txtTimKiem,
  dsCanTim,
  dsNGoaivi,
  KhoiHienThi,
  thuocTinhTim,
  loadForm,
  p
) {
  txtTimKiem.addEventListener("keyup", function () {
    KhoiHienThi.innerHTML = "";
    let key = txtTimKiem.value;
    const arr = dsCanTim.filter(function (value) {
      const string_t = value[thuocTinhTim];
      return string_t.toLowerCase().includes(key.toLowerCase());
    });
    if (p) {
      loadForm(KhoiHienThi, arr, 2);
    } else {
      loadForm(KhoiHienThi, dsNGoaivi, arr);
    }
  });
}
function TimKiemDSChinh(
  txtTimKiem,
  dsCanTim,
  KhoiHienThi,
  ThuocTinhTim,
  loadForm,
  p = false,
  sl = 7,
  options = {}
  // mặc định false nếu không truyền
) {
  txtTimKiem.addEventListener("keyup", function () {
    let key = txtTimKiem.value.trim().toLowerCase(); // thêm trim + lower

    // Xóa nội dung cũ
    KhoiHienThi.innerHTML = "";

    let arr;

    // Nếu không nhập gì → hiển thị toàn bộ danh sách
    if (key === "") {
      arr = dsCanTim;
    } else {
      // Lọc dữ liệu, chuyển về lower để so sánh không phân biệt hoa thường
      arr = dsCanTim.filter(function (value) {
        let string_t = value[ThuocTinhTim];
        if (typeof string_t === "string") {
          return string_t.toLowerCase().includes(key);
        }
        return false; // nếu không phải string thì bỏ qua
      });
    }

    // Gọi hàm loadForm với phân trang nếu có
    if (p) {
      loadForm(KhoiHienThi, arr, sl, options);
    } else {
      loadForm(KhoiHienThi, arr);
    }
  });
}
// Quản lý môn học
function quanlymonhoc() {
  const FormNhapNganh = document.getElementById("formNhapKhoa");
  const btnThemMoi = document.getElementById("btnThem");
  btnThemMoi.onclick = function () {
    const content = btnThemMoi.dataset.role;
    loadForm(content);
    FormNhapNganh.style.display = "block";
  };
  const dsMon_display = document.querySelector("#dsMonHoc_");
  let dsMon = JSON.parse(localStorage.getItem("dsMonHoc")) || [];
  loadDsMain(dsMon_display, dsMon, 7);

  const btnsuaNgoai = document.querySelectorAll(".btnsua_");
  btnsuaNgoai.forEach(function (value, i) {
    value.addEventListener("click", function () {
      const content = value.dataset.role;
      loadForm(content, i, true);
      FormNhapNganh.style.display = "block";
    });
  });
  let btnXoa = document.querySelectorAll(".btnXoa_");
  btnXoa.forEach(function (value, i) {
    value.addEventListener("click", function () {
      console.log(value);
      let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
      let dsMonHoc = JSON.parse(localStorage.getItem("dsMonHoc")) || [];
      const content_ma = dsMonHoc[i].maMonHoc;

      const mmonHoc = new MonHoc();
      if (mmonHoc.remove(content_ma)) {
        loadPage("quanlymonhoc");
      }
    });
  });
  const Tk_khoa = document.querySelector("#tk_khoa");
  TimKiemDSChinh(Tk_khoa, dsMon, dsMon_display, "tenMonHoc", loadDsMain, true);
}
function HanhDongNhapmonhoc(FormNhapmonhoc, i, t) {
  // Lấy input
  const txtMaMonHoc = document.getElementById("txtMaMonHoc");
  const txtTenMonHoc = document.getElementById("txtTenMonHoc");
  const txtSoTinChi = document.getElementById("txtSoTinChi");
  const txtSoTiet = document.getElementById("txtSoTiet");
  const txtThuTuUuTien = document.getElementById("txtThuTuUuTien");
  const txtLoaiMon = document.getElementById("txtLoaiMon");
  const txtNganh = document.getElementById("txtNganh");

  // Button
  const btnLuu = document.getElementById("btnLuu");
  const btnSua = document.getElementById("btnSua");
  const btnThoat = document.getElementById("btnThoat");

  // Message
  const msgMaMonHoc = document.getElementById("msgMaMonHoc");
  const msgTenMonHoc = document.getElementById("msgTenMonHoc");
  const msgSoTinChi = document.getElementById("msgSoTinChi");
  const msgSoTiet = document.getElementById("msgSoTiet");
  const msgThuTuUuTien = document.getElementById("msgThuTuUuTien");
  const msgLoaiMon = document.getElementById("msgLoaiMon");
  const msgNganh = document.getElementById("msgNganh");

  let dsMon = JSON.parse(localStorage.getItem("dsMonHoc")) || [];
  let dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
  var dsNganh_display = document.querySelector("#dsNganh_display");

  const TimKiem = document.getElementById("TimKiem");
  console.log(TimKiem);
  TimKiemDSPhu(
    TimKiem,
    dsNganh,
    dsMon,
    dsNganh_display,
    "tenNganh",
    LoadDsSmallChung,
    true
  );
  var txtTong = [
    txtMaMonHoc,
    txtTenMonHoc,
    txtSoTinChi,
    txtSoTiet,
    txtThuTuUuTien,
  ];

  var msgTong = [
    msgMaMonHoc,
    msgTenMonHoc,
    msgSoTinChi,
    msgSoTiet,
    msgThuTuUuTien,
  ];

  // --------- Kiểm tra rỗng khi rời input (onblur) ----------
  for (var j = 0; j < txtTong.length; j++) {
    txtTong[j].onblur = (function (index) {
      return function () {
        if (txtTong[index].value.trim() === "") {
          msgTong[index].innerHTML = "Không được để trống!";
          msgTong[index].style.color = "red";
          msgTong[index].style.display = "block";
        } else {
          msgTong[index].style.display = "none";
        }
      };
    })(j);
  }
  // Nếu là sửa (t = true)
  if (t === true) {
    txtMaMonHoc.value = dsMon[i].maMonHoc;
    txtTenMonHoc.value = dsMon[i].tenMonHoc;
    txtSoTinChi.value = dsMon[i].soTinChi;
    txtSoTiet.value = dsMon[i].soTiet;
    txtThuTuUuTien.value = dsMon[i].thoiGianTuTien;
    txtLoaiMon.value = dsMon[i].loaiMon;
    txtNganh.value = dsMon[i].maNganh;
  }

  // Nút thoát
  btnThoat.addEventListener("click", function () {
    FormNhapmonhoc.style.display = "none";
  });

  // nút thoát
  const btnClose = FormNhapmonhoc.querySelector("#btnclose");
  btnClose.addEventListener("click", function () {
    FormNhapmonhoc.style.display = "none";
  });

  // Nút lưu
  btnLuu.addEventListener("click", function () {
    var loi = false;

    // Kiểm tra rỗng
    if (txtMaMonHoc.value.trim() === "") {
      msgMaMonHoc.innerHTML = "Không được để trống!";
      msgMaMonHoc.style.display = "block";
      loi = true;
    } else {
      msgMaMonHoc.style.display = "none";
    }

    if (txtTenMonHoc.value.trim() === "") {
      msgTenMonHoc.innerHTML = "Không được để trống!";
      msgTenMonHoc.style.display = "block";
      loi = true;
    } else {
      msgTenMonHoc.style.display = "none";
    }

    if (txtSoTinChi.value.trim() === "") {
      msgSoTinChi.innerHTML = "Không được để trống!";
      msgSoTinChi.style.display = "block";
      loi = true;
    } else {
      msgSoTinChi.style.display = "none";
    }

    if (txtLoaiMon.value === "") {
      msgLoaiMon.innerHTML = "Hãy chọn loại môn!";
      msgLoaiMon.style.display = "block";
      loi = true;
    } else {
      msgLoaiMon.style.display = "none";
    }

    if (txtNganh.value === "") {
      msgNganh.innerHTML = "Hãy chọn ngành!";
      msgNganh.style.display = "block";
      loi = true;
    } else {
      msgNganh.style.display = "none";
    }

    if (loi) {
      hienThongBaoLoi("Lưu thất bại!");
      txtMaMonHoc.value = "";
      txtTenMonHoc.value = "";
      txtSoTinChi.value = "";
      txtSoTiet.value = "";
      txtThuTuUuTien.value = "";
      txtLoaiMon.value = "";
      txtNganh.value = "";

      return;
    }

    // Kiểm tra trùng mã môn học
    var trung = dsMon.find(function (mh) {
      return mh.maMonHoc === txtMaMonHoc.value;
    });

    if (trung) {
      hienThongBaoLoi("Mã môn học đã tồn tại!");
      return;
    }

    if (!loi) {
      // Tạo object môn học mới
      var monHoc = new MonHoc(
        txtMaMonHoc.value,
        txtTenMonHoc.value,
        txtSoTinChi.value,
        txtSoTiet.value,
        txtThuTuUuTien.value,
        txtLoaiMon.value,
        txtNganh.value
      );
      console.log(txtNganh.value);

      monHoc.save();
      txtMaMonHoc.value = "";
      txtTenMonHoc.value = "";
      txtSoTinChi.value = "";
      txtSoTiet.value = "";
      txtThuTuUuTien.value = "";
      txtLoaiMon.value = "";
      txtNganh.value = "";
      hienThongBaoThanh("Thêm thành công!");
      loadPage("quanlymonhoc");
      return;
    }
  });

  // Nút sửa
  btnSua.addEventListener("click", function () {
    var dsMon = JSON.parse(localStorage.getItem("dsMonHoc")) || [];
    var obj = {
      maMonHoc: txtMaMonHoc.value,
      tenMonHoc: txtTenMonHoc.value,
      soTinChi: txtSoTinChi.value,
      soTiet: txtSoTiet.value,
      thuTuUuTien: txtThuTuUuTien.value,
      loaiMon: txtLoaiMon.value,
      maNganh: txtNganh.value,
    };
    if (txtMaMonHoc.value === "") {
      hienThongBaoLoi("vui lòng nhập mã môn học");
    }
    let mon = new MonHoc();

    mon.update(txtMaMonHoc.value, obj);
    txtMaMonHoc.value = "";
    txtTenMonHoc.value = "";
    txtSoTinChi.value = "";
    txtSoTiet.value = "";
    txtThuTuUuTien.value = "";
    txtLoaiMon.value = "";
    txtNganh.value = "";
    loadPage("quanlymonhoc");
    hienThongBaoThanh("Thông báo! sửa thành công");
  });

  // load ds ngành

  LoadDsSmallChung(dsNganh_display, dsNganh, 2);
}
// load Danh sách chung
function LoadDsSmallChung(
  khoiTruyen,
  ArrayCanLoad,
  ID = "maNganh",
  TenTHuocTinh = "tenNganh",
  Number_sl = 2,
  comboselector = "#txtMaNganh"
) {
  // Xóa nội dung cũ trước khi load mới (rất quan trọng!)
  khoiTruyen.innerHTML = "";

  const combo = document.querySelector(comboselector);

  ArrayCanLoad.forEach(function (objectInArray, index) {
    const tr = document.createElement("tr");

    // Load các cột dữ liệu
    const keys = Object.keys(objectInArray);
    for (let i = 0; i < Number_sl; i++) {
      const td = document.createElement("td");
      td.innerHTML = objectInArray[keys[i]] || "";
      tr.appendChild(td);
    }

    // Cột nút Chọn
    const td_btn = document.createElement("td");
    td_btn.innerHTML = `<button type="button" class="chon">Chọn</button>`;
    tr.appendChild(td_btn);
    khoiTruyen.appendChild(tr);

    // Gắn sự kiện ngay sau khi tạo nút (an toàn nhất)
    const btn = td_btn.querySelector(".chon");
    btn.addEventListener("click", function () {
      const value = objectInArray[ID];
      const text = objectInArray[TenTHuocTinh];
      combo.innerHTML = `<option value="${value}" selected>${text}</option>`;
    });
  });
}

function loadDsMain(khoiTruyen, ArrayCanLoad, Number_sl, options = {}) {
  // Xóa nội dung cũ
  if (!khoiTruyen) {
    console.error("khoiTruyen là null hoặc undefined!");
    return;
  }
  khoiTruyen.innerHTML = "";

  // Các tùy chọn mặc định (để tương thích code cũ)
  const defaultOptions = {
    dataRoleSua: "nhapMonHoc", // mặc định cho môn học
    dataRoleXoa: "nhapKhoa",
    dataRoleXem: "", // mặc định (có thể sai, nhưng giữ nguyên như cũ)
    showViewButton: false, // có hiển thị nút Xem thêm không
  };

  const opt = { ...defaultOptions, ...options };

  ArrayCanLoad.forEach(function (objectInArray) {
    const tr = document.createElement("tr");

    // Load các cột dữ liệu
    const keys = Object.keys(objectInArray);
    for (let i = 0; i < Number_sl; i++) {
      const td = document.createElement("td");
      td.innerHTML = objectInArray[keys[i]] || "";
      tr.appendChild(td);
    }

    // Cột nút hành động
    const td_btn = document.createElement("td");
    let buttonsHTML = `
      <button class="btnsua_" data-role="${opt.dataRoleSua}">
        <i class="fa-solid fa-pen-to-square" style="color: #007bff;"></i>
      </button>
      <button class="btnXoa_" data-role="${opt.dataRoleXoa}">
        <i class="fa-solid fa-trash" style="color: #dc3545;"></i>
      </button>`;

    // Thêm nút Xem nếu bật
    if (opt.showViewButton) {
      buttonsHTML += `
        <button class="btnxem_" title="Xem thêm" data-role="${opt.dataRoleXem}">
          <i class="fa-solid fa-eye" style="color: #28a745;"></i>
        </button>`;
    }

    td_btn.innerHTML = buttonsHTML;
    tr.appendChild(td_btn);
    khoiTruyen.appendChild(tr);
  });
}
// hàm load Tài khoản rieng
// ================================================
// QUẢN LÝ TÀI KHOẢN
// ================================================
function quanlytaikhoan() {
  const FormNhapTaiKhoan = document.getElementById("formNhapKhoa"); // vẫn dùng chung formNhapKhoa
  const btnThemMoi = document.getElementById("btnThem");

  // Nút Thêm mới
  btnThemMoi.onclick = function () {
    const content = btnThemMoi.dataset.role; // "nhapTaiKhoan"
    loadForm(content);
    FormNhapTaiKhoan.style.display = "block";
  };

  // Load danh sách tài khoản
  let dsTaiKhoan = JSON.parse(localStorage.getItem("dsTaiKhoan")) || [];
  const tbody = document.querySelector("#dsTaiKhoan_");
  loadDsTaiKhoan(tbody, dsTaiKhoan);

  // Nút Sửa (các nút .btnsua_ trong bảng)
  const btnsuaNgoai = document.querySelectorAll(".btnsua_");
  btnsuaNgoai.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      const content = btn.dataset.role; // "nhapTaiKhoan"
      loadForm(content, i, true);
      FormNhapTaiKhoan.style.display = "block";
    });
  });

  // Nút Xóa
  const btnXoa = document.querySelectorAll(".btnXoa_");
  btnXoa.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      if (confirm("Bạn có chắc muốn xóa tài khoản này?")) {
        dsTaiKhoan = JSON.parse(localStorage.getItem("dsTaiKhoan")) || [];
        dsTaiKhoan.splice(i, 1);
        localStorage.setItem("dsTaiKhoan", JSON.stringify(dsTaiKhoan));
        loadPage("quanlytaikhoan"); // reload lại trang
      }
    });
  });

  // Tìm kiếm
  const tkInput = document.querySelector("#tk_taikhoan");
  TimKiemDSChinh(
    tkInput,
    dsTaiKhoan,
    tbody,
    "tenDangNhap",
    loadDsTaiKhoan,
    false
  );
}

// ================================================
// HÀNH ĐỘNG FORM NHẬP/SỬA TÀI KHOẢN
// ================================================
async function hanhdongTaiKhoan(FormNhapTaiKhoan, index, isEdit) {
  // Các phần tử trong form
  const txtTenDangNhap = document.querySelector("#txtTenDangNhap");
  const txtMatKhau = document.querySelector("#txtMatKhau");
  const txtQuyenHan = document.querySelector("#txtQuyenHan");
  const txtNguoiDung = document.querySelector("#txtNguoiDung");

  const msgTenDangNhap = document.querySelector("#msgTenDangNhap");
  const msgMatKhau = document.querySelector("#msgMatKhau");
  const msgQuyenHan = document.querySelector("#msgQuyenHan");
  const msgNguoiDung = document.querySelector("#msgNguoiDung");

  const btnLuu = FormNhapTaiKhoan.querySelector("#btnluu");
  const btnSua = FormNhapTaiKhoan.querySelector("#btnsua");
  const btnThoat = FormNhapTaiKhoan.querySelector("#btnThoat");
  const btnClose = FormNhapTaiKhoan.querySelector("#btnclose");

  // Danh sách để kiểm tra trùng
  let dsTaiKhoan = JSON.parse(localStorage.getItem("dsTaiKhoan")) || [];

  // Nếu là chế độ SỬA → điền dữ liệu cũ
  if (isEdit) {
    txtTenDangNhap.value = dsTaiKhoan[index].tenDangNhap;
    txtMatKhau.value = dsTaiKhoan[index].matKhau;
    txtQuyenHan.value = dsTaiKhoan[index].quyenHan;
    txtNguoiDung.value = dsTaiKhoan[index].nguoiDung;
  } else {
    // Thêm mới → làm trống
    txtTenDangNhap.value = "";
    txtMatKhau.value = "";
    txtQuyenHan.value = "";
    txtNguoiDung.value = "";
  }

  // Đóng form
  const closeForm = () => {
    FormNhapTaiKhoan.style.display = "none";
  };
  btnClose.onclick = closeForm;
  btnThoat.onclick = closeForm;

  // Kiểm tra rỗng (blur)
  const inputs = [txtTenDangNhap, txtMatKhau, txtQuyenHan, txtNguoiDung];
  const msgs = [msgTenDangNhap, msgMatKhau, msgQuyenHan, msgNguoiDung];

  inputs.forEach((inp, i) => {
    inp.onblur = () => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        msgs[i].style.color = "red";
      } else {
        msgs[i].style.display = "none";
      }
    };
  });

  // ==================== NÚT LƯU (THÊM MỚI) ====================
  btnLuu.onclick = function () {
    let valid = true;

    // Kiểm tra rỗng
    inputs.forEach((inp, i) => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        valid = false;
      } else {
        msgs[i].style.display = "none";
      }
    });

    if (!valid) {
      hienThongBaoLoi("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    // Kiểm tra trùng tên đăng nhập (trừ trường hợp sửa)
    const trung = dsTaiKhoan.some(
      (acc) => acc.tenDangNhap === txtTenDangNhap.value
    );
    if (trung && !isEdit) {
      hienThongBaoLoi("Tên đăng nhập đã tồn tại!");
      return;
    }

    // Tạo object tài khoản mới
    const taiKhoan = {
      tenDangNhap: txtTenDangNhap.value.trim(),
      matKhau: txtMatKhau.value,
      quyenHan: txtQuyenHan.value,
      nguoiDung: txtNguoiDung.value.trim(),
    };

    if (isEdit) {
      dsTaiKhoan[index] = taiKhoan;
      hienThongBaoThanh("Sửa tài khoản thành công!");
    } else {
      dsTaiKhoan.push(taiKhoan);
      hienThongBaoThanh("Thêm tài khoản thành công!");
    }

    localStorage.setItem("dsTaiKhoan", JSON.stringify(dsTaiKhoan));
    closeForm();
    loadPage("quanlytaikhoan"); // reload danh sách
  };

  // ==================== NÚT SỬA (khi đang ở chế độ sửa) ====================
  btnSua.onclick = function () {
    btnLuu.click(); // dùng chung logic lưu
  };
}

// ================================================
// LOAD DANH SÁCH TÀI KHOẢN RA BẢNG
// ================================================
function loadDsTaiKhoan(tbody, arr) {
  tbody.innerHTML = ""; // xóa cũ

  arr.forEach((tk, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${tk.tenDangNhap}</td>
      <td>${tk.quyenHan}</td>
      <td>${tk.nguoiDung}</td>
      <td>********</td>
      <td>
        <button class="btnsua_" data-role="nhapTaiKhoan">
          <i class="fa-solid fa-pen-to-square" style="color:#007bff"></i>
        </button>
        <button class="btnXoa_" data-role="nhapTaiKhoan">
          <i class="fa-solid fa-trash" style="color:#dc3545"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

/***************************
 *
 *
 * QUẢN LÝ GIẢNG VIÊN
 *
 *
 */
function QLGiangVien() {
  const FormNhapTaiKhoan = document.getElementById("formNhapKhoa"); // vẫn dùng chung formNhapKhoa
  const btnThemMoi = document.getElementById("btnThem");

  // Nút Thêm mới
  btnThemMoi.onclick = function () {
    const content = btnThemMoi.dataset.role; // "nhapTaiKhoan"
    loadForm(content);
    FormNhapTaiKhoan.style.display = "block";
  };

  // Load danh sách tài khoản
  let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
  const tbody = document.querySelector("#tblGiangVien_");
  loadDsMain(tbody, dsGiangVien, 6, {
    dataRoleSua: "NhapGiangVien", // đúng form sửa giảng viên
    dataRoleXoa: "NhapGiangVien",
    dataRoleXem: "NhapGiangVien", // hoặc giá trị gì bạn muốn
    showViewButton: true, // có nút Xem
  });
  // Nút Sửa (các nút .btnsua_ trong bảng)
  const btnsuaNgoai = document.querySelectorAll(".btnsua_");
  btnsuaNgoai.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      const content = btn.dataset.role; //
      loadForm(content, i, true);
      FormNhapTaiKhoan.style.display = "block";
    });
  });

  // Nút Xóa
  const btnXoa = document.querySelectorAll(".btnXoa_");
  btnXoa.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      if (confirm("Bạn có chắc muốn xóa tài khoản này?")) {
        dsTaiKhoan = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
        dsTaiKhoan.splice(i, 1);
        localStorage.setItem("dsGiangVien", JSON.stringify(dsTaiKhoan));
        loadPage("quanlygiangvien"); // reload lại trang
      }
    });
  });
  // nút xem chi tiết
  const btnView_app = document.querySelectorAll(".btnxem_");
  btnView_app.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      const content = btn.dataset.role; //
      loadForm(content, i, true);
      FormNhapTaiKhoan.style.display = "block";
    });
  });

  // Tìm kiếm
  const tkInput = document.querySelector("#search_");
  TimKiemDSChinh(tkInput, dsGiangVien, tbody, "hoTen", loadDsMain, true, 6, {
    dataRoleSua: "NhapGiangVien", // đúng form sửa giảng viên
    dataRoleXoa: "NhapGiangVien",
    dataRoleXem: "NhapGiangVien", // hoặc giá trị gì bạn muốn
    showViewButton: true, // có nút Xem
  });
}
async function hanhdongGiangVien(FormNhapGiangVien, index, isEdit) {
  // Các phần tử input trong form
  const txtMaGV = document.querySelector("#txtMaGV");
  const txtHoTen = document.querySelector("#txtHoTen");
  const txtGioiTinh = document.querySelector("#txtGioiTinh");
  const txtNgaySinh = document.querySelector("#txtNgaySinh");
  const txtEmail = document.querySelector("#txtEmail");
  const txtSDT = document.querySelector("#txtSDT");
  const txtDiaChi = document.querySelector("#txtDiaChi");
  const txtTrinhDo = document.querySelector("#txtTrinhDo");
  const txtChucVu = document.querySelector("#txtChucVu");
  const txtKhoa = document.querySelector("#txtKhoa"); // select đã chọn khoa

  // Các thông báo lỗi
  const msgMaGV = document.querySelector("#msgMaGV");
  const msgHoTen = document.querySelector("#msgHoTen");
  const msgGioiTinh = document.querySelector("#msgGioiTinh");
  const msgNgaySinh = document.querySelector("#msgNgaySinh");
  const msgEmail = document.querySelector("#msgEmail");
  const msgSDT = document.querySelector("#msgSDT");
  const msgDiaChi = document.querySelector("#msgDiaChi");
  const msgTrinhDo = document.querySelector("#msgTrinhDo");
  const msgChucVu = document.querySelector("#msgChucVu");
  const msgKhoa = document.querySelector("#msgKhoa");

  // Các nút
  const btnLuu = FormNhapGiangVien.querySelector("#btnluu");
  const btnSua = FormNhapGiangVien.querySelector("#btnsua");
  const btnThoat = FormNhapGiangVien.querySelector("#btnThoat");
  const btnClose = FormNhapGiangVien.querySelector("#btnclose");
  // 1. Lấy dữ liệu khoa từ localStorage
  let dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];

  // 2. Lấy tbody nơi hiển thị danh sách khoa phụ
  const dsKhoa_display = document.querySelector("#dskhoa"); // thay bằng id thực tế của bạn

  // 3. Gọi hàm để load danh sách khoa (hiển thị 2 cột: mã + tên)
  LoadDsSmallChung(dsKhoa_display, dsKhoa, 2);

  // Lấy danh sách giảng viên từ localStorage
  let dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
  const btnChon = document.querySelectorAll(".chon");
  btnChon.forEach(function (btn, i) {
    btn.addEventListener("click", function (e) {
      const combo = document.querySelector("#txtKhoa");
      combo.innerHTML = `<option value="${dsKhoa[i].maKhoa}">${dsKhoa[i].tenKhoa}</option>`;
    });
  });
  const TimKiem = document.getElementById("TimKiem");
  console.log(TimKiem);
  TimKiemDSPhu(
    TimKiem,
    dsKhoa,
    dsGiangVien,
    dsKhoa_display,
    "tenKhoa",
    LoadDsSmallChung,
    true
  );

  // Nếu là chế độ SỬA → điền dữ liệu cũ
  if (isEdit && index !== undefined) {
    const gv = dsGiangVien[index];
    txtMaGV.value = gv.maGiangVien;
    txtHoTen.value = gv.hoTen;
    txtGioiTinh.value = gv.gioiTinh;
    txtNgaySinh.value = gv.ngaySinh;
    txtEmail.value = gv.email;
    txtSDT.value = gv.sdt;
    txtDiaChi.value = gv.diaChi;
    txtTrinhDo.value = gv.trinhDo;
    txtChucVu.value = gv.chucVu;
    const Khoa = getNamebyid(dsKhoa, gv.maKhoa, "maKhoa");
    txtKhoa.add(new Option(`${Khoa.tenKhoa}`, `${Khoa.maKhoa}`));
  } else {
    // Thêm mới → làm trống form
    txtMaGV.value = "";
    txtHoTen.value = "";
    txtGioiTinh.value = "";
    txtNgaySinh.value = "";
    txtEmail.value = "";
    txtSDT.value = "";
    txtDiaChi.value = "";
    txtTrinhDo.value = "";
    txtChucVu.value = "";
    txtKhoa.value = "";
  }

  // Đóng form
  const closeForm = () => {
    FormNhapGiangVien.style.display = "none";
  };
  btnClose.onclick = closeForm;
  btnThoat.onclick = closeForm;

  // Danh sách input và msg tương ứng để validate
  const inputs = [
    txtMaGV,
    txtHoTen,
    txtGioiTinh,
    txtNgaySinh,
    txtEmail,
    txtSDT,
    txtDiaChi,
    txtTrinhDo,
    txtChucVu,
    txtKhoa,
  ];
  const msgs = [
    msgMaGV,
    msgHoTen,
    msgGioiTinh,
    msgNgaySinh,
    msgEmail,
    msgSDT,
    msgDiaChi,
    msgTrinhDo,
    msgChucVu,
    msgKhoa,
  ];

  // Validate khi rời khỏi input (blur)
  inputs.forEach((inp, i) => {
    inp.onblur = () => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        msgs[i].style.color = "red";
      } else {
        msgs[i].style.display = "none";
      }
    };
  });

  // ==================== NÚT LƯU (THÊM MỚI HOẶC SỬA) ====================
  const luuGiangVien = function () {
    let valid = true;

    // Kiểm tra tất cả các trường rỗng
    inputs.forEach((inp, i) => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        msgs[i].style.color = "red";
        valid = false;
      } else {
        msgs[i].style.display = "none";
      }
    });

    if (!valid) {
      hienThongBaoLoi("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    // Kiểm tra trùng mã giảng viên (chỉ khi thêm mới)
    const trungMaGV = dsGiangVien.some(
      (gv) => gv.maGV === txtMaGV.value.trim()
    );
    if (trungMaGV && !isEdit) {
      hienThongBaoLoi("Mã giảng viên đã tồn tại!");
      msgMaGV.textContent = "Mã giảng viên đã tồn tại!";
      msgMaGV.style.display = "block";
      return;
    }

    // Tạo object giảng viên
    const giangVien = {
      maGiangVien: txtMaGV.value.trim(),
      hoTen: txtHoTen.value.trim(),
      gioiTinh: txtGioiTinh.value,
      ngaySinh: txtNgaySinh.value,
      email: txtEmail.value.trim(),
      sdt: txtSDT.value.trim(),
      diaChi: txtDiaChi.value.trim(),
      trinhDo: txtTrinhDo.value.trim(),
      chucVu: txtChucVu.value.trim(),
      maKhoa: txtKhoa.value, // mã khoa được chọn từ select
    };

    if (isEdit) {
      dsGiangVien[index] = giangVien;
      hienThongBaoThanh("Sửa thông tin giảng viên thành công!");
    } else {
      dsGiangVien.push(giangVien);
      hienThongBaoThanh("Thêm giảng viên thành công!");
    }

    // Lưu vào localStorage
    localStorage.setItem("dsGiangVien", JSON.stringify(dsGiangVien));

    closeForm();
    loadPage("quanlygiangvien"); // hàm reload danh sách giảng viên của bạn
  };

  // Gán sự kiện cho nút Lưu và nút Sửa
  btnLuu.onclick = luuGiangVien;
  btnSua.onclick = luuGiangVien; // nút Sửa cũng dùng chung logic lưu
}
// hàm lấy tên theo mã
function getNamebyid(dsCanTim, maCanTim, thuocTinhTim) {
  return dsCanTim.find(function (vl) {
    return vl[thuocTinhTim] === maCanTim;
  });
}
///**
//  Hàm quản lý sinh viên
// **/
function QuanLySinhVien() {
  const FormNhapTaiKhoan = document.getElementById("formNhapKhoa"); // vẫn dùng chung formNhapKhoa
  const btnThemMoi = document.getElementById("btnThem");

  // Nút Thêm mới
  btnThemMoi.onclick = function () {
    const content = btnThemMoi.dataset.role; // "nhapTaiKhoan"
    loadForm(content);
    FormNhapTaiKhoan.style.display = "block";
  };
}
async function hanhdongSinhVien(FormNhapSinhVien, index, isEdit) {
  // Các phần tử input trong form
  const txtMaSV = document.querySelector("#txtMaSV");
  const txtHoTen = document.querySelector("#txtHoTen");
  const txtGioiTinh = document.querySelector("#txtGioiTinh");
  const txtNgaySinh = document.querySelector("#txtNgaySinh");
  const txtNganhHoc = document.querySelector("#txtNganhHoc"); // select ngành
  const txtMaLopHC = document.querySelector("#txtMaLopHC");
  const txtSDT = document.querySelector("#txtSDT");
  const txtEmail = document.querySelector("#txtEmail");
  const txtDiaChi = document.querySelector("#txtDiaChi");
  const txtTrangThai = document.querySelector("#txtTrangThai");

  // Các thông báo lỗi
  const msgMaSV = document.querySelector("#msgMaSV");
  const msgHoTen = document.querySelector("#msgHoTen");
  const msgGioiTinh = document.querySelector("#msgGioiTinh");
  const msgNgaySinh = document.querySelector("#msgNgaySinh");
  const msgNganhHoc = document.querySelector("#msgNganhHoc");
  const msgMaLopHC = document.querySelector("#msgMaLopHC");
  const msgSDT = document.querySelector("#msgSDT");
  const msgEmail = document.querySelector("#msgEmail");
  const msgDiaChi = document.querySelector("#msgDiaChi");
  const msgTrangThai = document.querySelector("#msgTrangThai");

  // Các nút
  const btnLuu = FormNhapSinhVien.querySelector("#btnluu");
  const btnSua = FormNhapSinhVien.querySelector("#btnsua");
  const btnThoat = FormNhapSinhVien.querySelector("#btnThoat");
  const btnClose = FormNhapSinhVien.querySelector("#btnclose");

  // 1. Lấy dữ liệu ngành từ localStorage
  let dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];

  // 2. Lấy tbody hiển thị danh sách ngành phụ (bên phải form)
  const dsNganh_display = document.querySelector("#dsNganh_display");

  // 3. Load danh sách ngành (2 cột: mã + tên)
  LoadDsSmallChung(dsNganh_display, dsNganh, 2);

  // 4. Gắn sự kiện cho các nút "Chọn" trong bảng ngành
  const btnChon = document.querySelectorAll(".chon");
  btnChon.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      txtNganhHoc.innerHTML = `<option value="${dsNganh[i].maNganh}" selected>${dsNganh[i].tenNganh}</option>`;
    });
  });

  // 5. Tìm kiếm ngành
  const TimKiem = document.getElementById("TimKiem");
  TimKiemDSPhu(
    TimKiem,
    dsNganh,
    [], // dsNGoaivi không cần dùng ở đây (có thể để rỗng)
    dsNganh_display,
    "tenNganh",
    LoadDsSmallChung,
    2 // số cột
  );

  // Lấy danh sách sinh viên từ localStorage
  let dsSinhVien = JSON.parse(localStorage.getItem("dsSinhVien")) || [];

  // Nếu là chế độ SỬA → điền dữ liệu cũ
  if (isEdit && index !== undefined) {
    const sv = dsSinhVien[index];
    txtMaSV.value = sv.maSv || "";
    txtHoTen.value = sv.hoTen || "";
    txtGioiTinh.value = sv.GioiTinh || "";
    txtNgaySinh.value = sv.ngaySinh || "";
    txtMaLopHC.value = sv.MaLopHC || "";
    txtSDT.value = sv.sdt || "";
    txtEmail.value = sv.email || "";
    txtDiaChi.value = sv.DiaChi || "";
    txtTrangThai.value = sv.TrangThai || "Đang học";

    // Điền ngành
    if (sv.nganhHoc) {
      const nganh = dsNganh.find((n) => n.maNganh === sv.nganhHoc);
      if (nganh) {
        txtNganhHoc.innerHTML = `<option value="${nganh.maNganh}" selected>${nganh.tenNganh}</option>`;
      }
    }
  } else {
    // Thêm mới → làm trống form
    txtMaSV.value = "";
    txtHoTen.value = "";
    txtGioiTinh.value = "";
    txtNgaySinh.value = "";
    txtNganhHoc.innerHTML = '<option value="">-- Chọn ngành học --</option>';
    txtMaLopHC.value = "";
    txtSDT.value = "";
    txtEmail.value = "";
    txtDiaChi.value = "";
    txtTrangThai.value = "Đang học";
  }

  // Đóng form
  const closeForm = () => {
    FormNhapSinhVien.style.display = "none";
  };
  btnClose.onclick = closeForm;
  btnThoat.onclick = closeForm;

  // Danh sách input và msg để validate
  const inputs = [
    txtMaSV,
    txtHoTen,
    txtGioiTinh,
    txtNgaySinh,
    txtNganhHoc,
    txtMaLopHC,
    txtSDT,
    txtEmail,
    txtDiaChi,
    txtTrangThai,
  ];
  const msgs = [
    msgMaSV,
    msgHoTen,
    msgGioiTinh,
    msgNgaySinh,
    msgNganhHoc,
    msgMaLopHC,
    msgSDT,
    msgEmail,
    msgDiaChi,
    msgTrangThai,
  ];

  // Validate khi rời input (blur)
  inputs.forEach((inp, i) => {
    inp.onblur = () => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        msgs[i].style.color = "red";
      } else {
        msgs[i].style.display = "none";
      }
    };
  });

  // ==================== NÚT LƯU (THÊM MỚI HOẶC SỬA) ====================
  const luuSinhVien = function () {
    let valid = true;

    // Kiểm tra rỗng
    inputs.forEach((inp, i) => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        msgs[i].style.color = "red";
        valid = false;
      } else {
        msgs[i].style.display = "none";
      }
    });

    if (!valid) {
      hienThongBaoLoi("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    // Kiểm tra trùng mã sinh viên (chỉ khi thêm mới)
    const trungMaSV = dsSinhVien.some((sv) => sv.maSv === txtMaSV.value.trim());
    if (trungMaSV && !isEdit) {
      hienThongBaoLoi("Mã sinh viên đã tồn tại!");
      msgMaSV.textContent = "Mã sinh viên đã tồn tại!";
      msgMaSV.style.display = "block";
      return;
    }

    // Tạo object sinh viên
    const sinhVien = {
      maSv: txtMaSV.value.trim(),
      hoTen: txtHoTen.value.trim(),
      GioiTinh: txtGioiTinh.value,
      ngaySinh: txtNgaySinh.value,
      nganhHoc: txtNganhHoc.value, // mã ngành
      MaLopHC: txtMaLopHC.value.trim(),
      sdt: txtSDT.value.trim(),
      email: txtEmail.value.trim(),
      DiaChi: txtDiaChi.value.trim(),
      TrangThai: txtTrangThai.value,
    };

    if (isEdit) {
      dsSinhVien[index] = sinhVien;
      hienThongBaoThanh("Sửa thông tin sinh viên thành công!");
    } else {
      dsSinhVien.push(sinhVien);
      hienThongBaoThanh("Thêm sinh viên thành công!");
    }

    // Lưu vào localStorage
    localStorage.setItem("dsSinhVien", JSON.stringify(dsSinhVien));

    closeForm();
    loadPage("quanlysinhvien"); // <-- Bạn cần tạo trang này, hoặc đổi tên phù hợp
  };

  // Gán sự kiện
  btnLuu.onclick = luuSinhVien;
  btnSua.onclick = luuSinhVien;
}
/***
 * Hàm quản lý lớp hành chính
 */

function QuanLyLopHanhChinh() {
  const FormNhapTaiKhoan = document.getElementById("formNhapKhoa"); // vẫn dùng chung formNhapKhoa
  const btnThemMoi = document.getElementById("btnThem");

  // Nút Thêm mới
  btnThemMoi.onclick = function () {
    const content = btnThemMoi.dataset.role; // "nhapTaiKhoan"
    loadForm(content);
    FormNhapTaiKhoan.style.display = "block";
  };

  // // Load danh sách lớp hocj
  let dsLopHoc = JSON.parse(localStorage.getItem("dsLopHC")) || [];
  const tbody = document.querySelector("#tblLopHC_");
  loadDsMain(tbody, dsLopHoc, 5, {
    dataRoleSua: "NhapLopHC", // đúng form sửa giảng viên
    dataRoleXoa: "NhapLopHC",
    dataRoleXem: "NhapLopHC", // hoặc giá trị gì bạn muốn
    showViewButton: true, // có nút Xem
  });
  // // Nút Sửa (các nút .btnsua_ trong bảng)
  const btnsuaNgoai = document.querySelectorAll(".btnsua_");
  btnsuaNgoai.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      const content = btn.dataset.role; // ví dụ: nhapLopHC
      loadForm(content, i, true);
      FormNhapTaiKhoan.style.display = "block";
    });
  });
  // // Nút Xóa
  const btnXoa = document.querySelectorAll(".btnXoa_");
  btnXoa.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      if (confirm("Bạn có chắc muốn xóa tài khoản này?")) {
        dsTaiKhoan = JSON.parse(localStorage.getItem("dsLopHC")) || [];
        dsTaiKhoan.splice(i, 1);
        localStorage.setItem("dsLopHC", JSON.stringify(dsTaiKhoan));
        loadPage("quanlylophoc"); // reload lại trang
      }
    });
  });
  // nút xem chi tiết
  // const btnView_app = document.querySelectorAll(".btnxem_");
  // btnView_app.forEach(function (btn, i) {
  //   btn.addEventListener("click", function () {
  //     const content = btn.dataset.role; //
  //     loadForm(content, i, true);
  //     FormNhapTaiKhoan.style.display = "block";
  //   });
  // });

  // // Tìm kiếm
  // const tkInput = document.querySelector("#search_");
  // TimKiemDSChinh(tkInput, dsGiangVien, tbody, "hoTen", loadDsMain, true, 6, {
  //   dataRoleSua: "NhapGiangVien", // đúng form sửa giảng viên
  //   dataRoleXoa: "NhapGiangVien",
  //   dataRoleXem: "NhapGiangVien", // hoặc giá trị gì bạn muốn
  //   showViewButton: true, // có nút Xem
  // });
}
function HanhDongNhapLopHoc(FormNhapLopHC, i, isEdit) {
  const txtMaLopHC = document.querySelector("#txtMaLopHC");
  const txtTenLopHC = document.querySelector("#txtTenLopHC");
  const txtMaNganh = document.querySelector("#txtMaNganh");
  const txtSiSoToiDa = document.querySelector("#txtSiSoToiDa");
  const txtNamNhapHoc = document.querySelector("#txtNamNhapHoc");

  const btnClose = FormNhapLopHC.querySelector("#btnclose");
  const btnthoat = FormNhapLopHC.querySelector("#btnThoat");
  const btnThem = FormNhapLopHC.querySelector("#btnluu");
  const btnSua = FormNhapLopHC.querySelector("#btnsua");
  const txtTong = FormNhapLopHC.querySelectorAll(
    'input[type="text"], input[type="number"], select'
  );
  const msg = FormNhapLopHC.querySelectorAll(".msg");

  let dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
  const dsNganh_display = document.querySelector("#dsNganh_display");
  const TimKiem = document.getElementById("TimKiem");
  // 1. Lấy dữ liệu khoa từ localStorage
  let dsKhoa = JSON.parse(localStorage.getItem("dsNganh")) || [];
  // 3. Gọi hàm để load danh sách khoa (hiển thị 2 cột: mã + tên)
  LoadDsSmallChung(dsNganh_display, dsNganh);

  // Đóng form
  const closeForm = () => {
    FormNhapLopHC.style.display = "none";
  };
  btnClose.onclick = closeForm;
  btnthoat.onclick = closeForm;
  // Danh sách input và msg tương ứng để validate
  const inputs = [
    txtMaLopHC,
    txtTenLopHC,
    txtMaNganh,
    txtSiSoToiDa,
    txtNamNhapHoc,
  ];

  const msgs = [
    msgMaLopHC,
    msgTenLopHC,
    msgMaNganh,
    msgSiSoToiDa,
    msgNamNhapHoc,
  ];
  // Nếu là chế độ SỬA → điền dữ liệu cũ
  // Nếu là chế độ SỬA → điền dữ liệu cũ
  if (isEdit && i !== undefined) {
    const lop = dsLopHC[i];
    txtMaLopHC.value = lop.maLopHC;
    txtTenLopHC.value = lop.tenLopHC;
    txtSiSoToiDa.value = lop.siSoToiDa;
    txtNamNhapHoc.value = lop.namNhapHoc;
    const Nganh = getNamebyid(dsNganh, lop.maNganh, "maNganh");
    txtMaNganh.add(new Option(`${Nganh.tenNganh}`, `${Nganh.maNganh}`));
  } else {
    // Thêm mới → làm trống form
    txtMaLopHC.value = "";
    txtTenLopHC.value = "";
    txtSiSoToiDa.value = "";
    txtNamNhapHoc.value = "";
    txtMaNganh.value = "";
  }
  // Validate khi rời khỏi input (blur)
  inputs.forEach((inp, i) => {
    inp.onblur = () => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        msgs[i].style.color = "red";
      } else {
        msgs[i].style.display = "none";
      }
    };
  });
  // ==================== NÚT LƯU (THÊM MỚI HOẶC SỬA) ====================
  const luuLopHC = function () {
    let valid = true;

    // Kiểm tra tất cả các trường rỗng
    inputs.forEach((inp, i) => {
      if (inp.value.trim() === "") {
        msgs[i].textContent = "Vui lòng không để trống";
        msgs[i].style.display = "block";
        msgs[i].style.color = "red";
        valid = false;
      } else {
        msgs[i].style.display = "none";
      }
    });

    if (!valid) {
      hienThongBaoLoi("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    // Kiểm tra trùng mã lớp hành chính (chỉ khi thêm mới)
    // Kiểm tra danh sách lớp hành chính có tồn tại không
    let dsLopHC = JSON.parse(localStorage.getItem("dsLopHC"));
    if (!dsLopHC) {
      dsLopHC = []; // Nếu chưa có thì khởi tạo mảng rỗng
    }

    // Kiểm tra trùng mã lớp hành chính (chỉ khi thêm mới)
    const trungMaLopHC = dsLopHC.some(
      (lop) => lop.maLopHC === txtMaLopHC.value.trim()
    );
    if (trungMaLopHC && !isEdit) {
      hienThongBaoLoi("Mã lớp hành chính đã tồn tại!");
      msgMaLopHC.textContent = "Mã lớp hành chính đã tồn tại!";
      msgMaLopHC.style.display = "block";
      return;
    }

    // Tạo object lớp hành chính
    const lopHC = {
      maLopHC: txtMaLopHC.value.trim(),
      tenLopHC: txtTenLopHC.value.trim(),
      maNganh: txtMaNganh.value, // mã ngành được chọn từ select
      siSoToiDa: txtSiSoToiDa.value,
      namNhapHoc: txtNamNhapHoc.value,
    };

    if (isEdit) {
      dsLopHC[i] = lopHC;
      hienThongBaoThanh("Sửa lớp hành chính thành công!");
    } else {
      dsLopHC.push(lopHC);
      hienThongBaoThanh("Thêm lớp hành chính thành công!");
    }

    // Lưu vào localStorage
    localStorage.setItem("dsLopHC", JSON.stringify(dsLopHC));

    closeForm();
    loadPage("quanlylophoc"); // reload trang quản lý lớp hành chính
  };
  btnThem.onclick = luuLopHC;
  btnSua.onclick = luuLopHC;
}
