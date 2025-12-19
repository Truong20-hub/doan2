class DiemDanh {
  constructor(maDiemDanh, ngayDiemDanh, maSinhVien, maLichHoc, trangThai) {
    this.maDiemDanh = maDiemDanh;
    this.ngayDiemDanh = ngayDiemDanh;
    this.maSinhVien = maSinhVien;
    this.maLichHoc = maLichHoc;
    this.trangThai = trangThai;
  }
  toObject() {
    return {
      maDiemDanh: this.maDiemDanh,
      ngayDiemDanh: this.ngayDiemDanh,
      maSinhVien: this.maSinhVien,
      maLichHoc: this.maLichHoc,
      trangThai: this.trangThai,
    };
  }
  save() {
    var dsDiemDanh = JSON.parse(localStorage.getItem("dsDiemDanh")) || [];
    dsDiemDanh.push(this.toObject());
    localStorage.setItem("dsDiemDanh", JSON.stringify(dsDiemDanh));
    var check = localStorage.getItem("dsDiemDanh");
    if (check) {
      return true;
    }
    return false;
  }
  update(maDiemDanh, newData) {
    var dsDiemDanh = JSON.parse(localStorage.getItem("dsDiemDanh")) || [];
    var arr = dsDiemDanh.find(function (a) {
      return a.maDiemDanh === maDiemDanh;
    });
    var index = dsDiemDanh.indexOf(arr);
    dsDiemDanh[index] = Object.assign(dsDiemDanh[index], newData);
    localStorage.setItem("dsDiemDanh", JSON.stringify(dsDiemDanh));
    var check = localStorage.getItem("dsDiemDanh");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maDiemDanh) {
    var dsDiemDanh = JSON.parse(localStorage.getItem("dsDiemDanh")) || [];
    var arr = dsDiemDanh.find(function (a) {
      return a.maDiemDanh === maDiemDanh;
    });
    var index = dsDiemDanh.indexOf(arr);
    dsDiemDanh.splice(index, 1);
    localStorage.setItem("dsDiemDanh", JSON.stringify(dsDiemDanh));
    var check = localStorage.getItem("dsDiemDanh");
    if (check) {
      return true;
    }
    return false;
  }
}
