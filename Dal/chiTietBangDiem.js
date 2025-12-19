class ChiTietBangDiem {
  constructor(maCT, maBD, maDD, diem) {
    this.maCT = maCT;
    this.maBD = maBD;
    this.maDD = maDD;
    this.diem = diem;
  }
  toObject() {
    return {
      maCT: this.maCT,
      maBD: this.maBD,
      maDD: this.maDD,
      diem: this.diem,
    };
  }
  save() {
    var dsChiTietBD = JSON.parse(localStorage.getItem("dsChiTietBD")) || [];
    dsChiTietBD.push(this.toObject());
    localStorage.setItem("dsChiTietBD", JSON.stringify(dsChiTietBD));
    var check = localStorage.getItem("dsChiTietBD");
    if (check) {
      return true;
    }
    return false;
  }
  update(maCT, newData) {
    var dsChiTietBD = JSON.parse(localStorage.getItem("dsChiTietBD")) || [];
    var arr = dsChiTietBD.find(function (a) {
      return a.maCT === maCT;
    });
    var index = dsChiTietBD.indexOf(arr);
    dsChiTietBD[index] = Object.assign(dsChiTietBD[index], newData);
    localStorage.setItem("dsChiTietBD", JSON.stringify(dsChiTietBD));
    var check = localStorage.getItem("dsChiTietBD");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maCT) {
    var dsChiTietBD = JSON.parse(localStorage.getItem("dsChiTietBD")) || [];
    var arr = dsChiTietBD.find(function (a) {
      return a.maCT === maCT;
    });
    var index = dsChiTietBD.indexOf(arr);
    dsChiTietBD.splice(index, 1);
    localStorage.setItem("dsChiTietBD", JSON.stringify(dsChiTietBD));
    var check = localStorage.getItem("dsChiTietBD");
    if (check) {
      return true;
    }
    return false;
  }
}
