class LichHoc {
  constructor(maLichHoc, maLopPhan, ngayHoc, tiet, phongHoc) {
    this.maLichHoc = maLichHoc;
    this.maLopPhan = maLopPhan;
    this.ngayHoc = ngayHoc;
    this.tiet = tiet;
    this.phongHoc = phongHoc;
  }
  toObject() {
    return {
      maLichHoc: this.maLichHoc,
      maLopPhan: this.maLopPhan,
      ngayHoc: this.ngayHoc,
      tiet: this.tiet,
      phongHoc: this.phongHoc,
    };
  }
  save() {
    var dsLichHoc = JSON.parse(localStorage.getItem("dsLichHoc")) || [];
    dsLichHoc.push(this.toObject());
    localStorage.setItem("dsLichHoc", JSON.stringify(dsLichHoc));
    var check = localStorage.getItem("dsLichHoc");
    if (check) {
      return true;
    }
    return false;
  }
  update(maLichHoc, newData) {
    var dsLichHoc = JSON.parse(localStorage.getItem("dsLichHoc")) || [];
    var arr = dsLichHoc.find(function (a) {
      return a.maLichHoc === maLichHoc;
    });
    var index = dsLichHoc.indexOf(arr);
    dsLichHoc[index] = Object.assign(dsLichHoc[index], newData);
    localStorage.setItem("dsLichHoc", JSON.stringify(dsLichHoc));
    var check = localStorage.getItem("dsLichHoc");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maLichHoc) {
    var dsLichHoc = JSON.parse(localStorage.getItem("dsLichHoc")) || [];
    var arr = dsLichHoc.find(function (a) {
      return a.maLichHoc === maLichHoc;
    });
    var index = dsLichHoc.indexOf(arr);
    dsLichHoc.splice(index, 1);
    localStorage.setItem("dsLichHoc", JSON.stringify(dsLichHoc));
    var check = localStorage.getItem("dsLichHoc");
    if (check) {
      return true;
    }
    return false;
  }
}
