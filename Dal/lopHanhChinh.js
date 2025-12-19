class LopHanhChinh {
  constructor(maLopHC, tenLopHC, siSo, nganhHoc, khoaHoc, giaoVienChuNhiem) {
    this.maLopHC = maLopHC;
    this.tenLopHC = tenLopHC;
    this.siSo = siSo;
    this.nganhHoc = nganhHoc;
    this.khoaHoc = khoaHoc;
    this.giaoVienChuNhiem = giaoVienChuNhiem;
  }
  toObject() {
    return {
      maLopHC: this.maLopHC,
      tenLopHC: this.tenLopHC,
      siSo: this.siSo,
      nganhHoc: this.nganhHoc,
      khoaHoc: this.khoaHoc,
      giaoVienChuNhiem: this.giaoVienChuNhiem,
    };
  }
  save() {
    var dsLopHC = JSON.parse(localStorage.getItem("dsLopHC")) || [];
    dsLopHC.push(this.toObject());
    localStorage.setItem("dsLopHC", JSON.stringify(dsLopHC));
    var check = localStorage.getItem("dsLopHC");
    if (check) {
      return true;
    }
    return false;
  }
  update(maLopHC, newData) {
    var dsLopHC = JSON.parse(localStorage.getItem("dsLopHC")) || [];
    var arr = dsLopHC.find(function (a) {
      return a.maLopHC === maLopHC;
    });
    var index = dsLopHC.indexOf(arr);
    dsLopHC[index] = Object.assign(dsLopHC[index], newData);
    localStorage.setItem("dsLopHC", JSON.stringify(dsLopHC));
    var check = localStorage.getItem("dsLopHC");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maLopHC) {
    var dsLopHC = JSON.parse(localStorage.getItem("dsLopHC")) || [];
    var arr = dsLopHC.find(function (a) {
      return a.maLopHC === maLopHC;
    });
    var index = dsLopHC.indexOf(arr);
    dsLopHC.splice(index, 1);
    localStorage.setItem("dsLopHC", JSON.stringify(dsLopHC));
    var check = localStorage.getItem("dsLopHC");
    if (check) {
      return true;
    }
    return false;
  }
}
