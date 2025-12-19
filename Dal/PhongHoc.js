class PhongHoc {
  constructor(maPhongHoc, tenPhong, sucChua, trangThai) {
    this.maPhongHoc = maPhongHoc;
    this.tenPhong = tenPhong;
    this.sucChua = sucChua;
    this.trangThai = trangThai;
  }
  toObject() {
    return {
      maPhongHoc: this.maPhongHoc,
      tenPhong: this.tenPhong,
      sucChua: this.sucChua,
      trangThai: this.trangThai,
    };
  }
  save() {
    var dsPhongHoc = JSON.parse(localStorage.getItem("dsPhongHoc")) || [];
    dsPhongHoc.push(this.toObject());
    localStorage.setItem("dsPhongHoc", JSON.stringify(dsPhongHoc));
    var check = localStorage.getItem("dsPhongHoc");
    if (check) {
      return true;
    }
    return false;
  }
  update(maPhongHoc, newData) {
    var dsPhongHoc = JSON.parse(localStorage.getItem("dsPhongHoc")) || [];
    var arr = dsPhongHoc.find(function (a) {
      return a.maPhongHoc === maPhongHoc;
    });
    var index = dsPhongHoc.indexOf(arr);
    dsPhongHoc[index] = Object.assign(dsPhongHoc[index], newData);
    localStorage.setItem("dsPhongHoc", JSON.stringify(dsPhongHoc));
    var check = localStorage.getItem("dsPhongHoc");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maPhongHoc) {
    var dsPhongHoc = JSON.parse(localStorage.getItem("dsPhongHoc")) || [];
    var arr = dsPhongHoc.find(function (a) {
      return a.maPhongHoc === maPhongHoc;
    });
    var index = dsPhongHoc.indexOf(arr);
    dsPhongHoc.splice(index, 1);
    localStorage.setItem("dsPhongHoc", JSON.stringify(dsPhongHoc));
    var check = localStorage.getItem("dsPhongHoc");
    if (check) {
      return true;
    }
    return false;
  }
}
