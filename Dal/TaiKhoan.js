class TaiKhoan {
  constructor(tenDangNhap, matKhau, quyenHan, nguoiDung) {
    this.tenDangNhap = tenDangNhap;
    this.matKhau = matKhau;
    this.quyenHan = quyenHan;
    this.nguoiDung = nguoiDung;
  }
  toObject() {
    return {
      tenDangNhap: this.tenDangNhap,
      matKhau: this.matKhau,
      quyenHan: this.quyenHan,
      nguoiDung: this.nguoiDung,
    };
  }
  save() {
    var dsTaiKhoan = JSON.parse(localStorage.getItem("dsTaiKhoan")) || [];
    dsTaiKhoan.push(this.toObject());
    localStorage.setItem("dsTaiKhoan", JSON.stringify(dsTaiKhoan));
    var check = localStorage.getItem("dsTaiKhoan");
    if (check) {
      return true;
    }
    return false;
  }
  update(tenDangNhap, newData) {
    var dsTaiKhoan = JSON.parse(localStorage.getItem("dsTaiKhoan")) || [];
    var arr = dsTaiKhoan.find(function (a) {
      return a.tenDangNhap === tenDangNhap;
    });
    var index = dsTaiKhoan.indexOf(arr);
    dsTaiKhoan[index] = Object.assign(dsTaiKhoan[index], newData);
    localStorage.setItem("dsTaiKhoan", JSON.stringify(dsTaiKhoan));
    var check = localStorage.getItem("dsTaiKhoan");
    if (check) {
      return true;
    }
    return false;
  }
  remove(tenDangNhap) {
    var dsTaiKhoan = JSON.parse(localStorage.getItem("dsTaiKhoan")) || [];
    var arr = dsTaiKhoan.find(function (a) {
      return a.tenDangNhap === tenDangNhap;
    });
    var index = dsTaiKhoan.indexOf(arr);
    dsTaiKhoan.splice(index, 1);
    localStorage.setItem("dsTaiKhoan", JSON.stringify(dsTaiKhoan));
    var check = localStorage.getItem("dsTaiKhoan");
    if (check) {
      return true;
    }
    return false;
  }
}
