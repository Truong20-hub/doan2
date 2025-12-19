class LopHocPhan {
  constructor(
    maLopHocPhan,
    maMonHoc,
    giangVienPhuTrach,
    thoiGianMo,
    soLuongSinhVien,
    thuTuTuTien
  ) {
    this.maLopHocPhan = maLopHocPhan;
    this.maMonHoc = maMonHoc;
    this.giangVienPhuTrach = giangVienPhuTrach;
    this.thoiGianMo = thoiGianMo;
    this.soLuongSinhVien = soLuongSinhVien;
    this.thuTuTuTien = thuTuTuTien;
  }
  toObject() {
    return {
      maLopHocPhan: this.maLopHocPhan,
      maMonHoc: this.maMonHoc,
      giangVienPhuTrach: this.giangVienPhuTrach,
      thoiGianMo: this.thoiGianMo,
      soLuongSinhVien: this.soLuongSinhVien,
      thuTuTuTien: this.thuTuTuTien,
    };
  }
  save() {
    var dsLopHP = JSON.parse(localStorage.getItem("dsLopHP")) || [];
    dsLopHP.push(this.toObject());
    localStorage.setItem("dsLopHP", JSON.stringify(dsLopHP));
    var check = localStorage.getItem("dsLopHP");
    if (check) {
      return true;
    }
    return false;
  }
  update(maLopHocPhan, newData) {
    var dsLopHP = JSON.parse(localStorage.getItem("dsLopHP")) || [];
    var arr = dsLopHP.find(function (a) {
      return a.maLopHocPhan === maLopHocPhan;
    });
    var index = dsLopHP.indexOf(arr);
    dsLopHP[index] = Object.assign(dsLopHP[index], newData);
    localStorage.setItem("dsLopHP", JSON.stringify(dsLopHP));
    var check = localStorage.getItem("dsLopHP");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maLopHocPhan) {
    var dsLopHP = JSON.parse(localStorage.getItem("dsLopHP")) || [];
    var arr = dsLopHP.find(function (a) {
      return a.maLopHocPhan === maLopHocPhan;
    });
    var index = dsLopHP.indexOf(arr);
    dsLopHP.splice(index, 1);
    localStorage.setItem("dsLopHP", JSON.stringify(dsLopHP));
    var check = localStorage.getItem("dsLopHP");
    if (check) {
      return true;
    }
    return false;
  }
}
