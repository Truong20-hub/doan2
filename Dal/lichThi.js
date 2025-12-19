class LichThi {
  constructor(
    maLopPhan,
    ngayThi,
    gioThi,
    phongThi,
    maPhong,
    ghiChu,
    giangVienGiamThi
  ) {
    this.maLopPhan = maLopPhan;
    this.ngayThi = ngayThi;
    this.gioThi = gioThi;
    this.phongThi = phongThi;
    this.maPhong = maPhong;
    this.ghiChu = ghiChu;
    this.giangVienGiamThi = giangVienGiamThi;
  }
  toObject() {
    return {
      maLopPhan: this.maLopPhan,
      ngayThi: this.ngayThi,
      gioThi: this.gioThi,
      phongThi: this.phongThi,
      maPhong: this.maPhong,
      ghiChu: this.ghiChu,
      giangVienGiamThi: this.giangVienGiamThi,
    };
  }
  save() {
    var dsLichThi = JSON.parse(localStorage.getItem("dsLichThi")) || [];
    dsLichThi.push(this.toObject());
    localStorage.setItem("dsLichThi", JSON.stringify(dsLichThi));
    var check = localStorage.getItem("dsLichThi");
    if (check) {
      return true;
    }
    return false;
  }
  update(maLopPhan, newData) {
    var dsLichThi = JSON.parse(localStorage.getItem("dsLichThi")) || [];
    var arr = dsLichThi.find(function (a) {
      return a.maLopPhan === maLopPhan;
    });
    var index = dsLichThi.indexOf(arr);
    dsLichThi[index] = Object.assign(dsLichThi[index], newData);
    localStorage.setItem("dsLichThi", JSON.stringify(dsLichThi));
    var check = localStorage.getItem("dsLichThi");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maLopPhan) {
    var dsLichThi = JSON.parse(localStorage.getItem("dsLichThi")) || [];
    var arr = dsLichThi.find(function (a) {
      return a.maLopPhan === maLopPhan;
    });
    var index = dsLichThi.indexOf(arr);
    dsLichThi.splice(index, 1);
    localStorage.setItem("dsLichThi", JSON.stringify(dsLichThi));
    var check = localStorage.getItem("dsLichThi");
    if (check) {
      return true;
    }
    return false;
  }
}
