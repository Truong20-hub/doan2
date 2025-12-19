class MonHoc {
  constructor(
    maMonHoc,
    tenMonHoc,
    soTinChi,
    soTiet,
    thoiGianTuTien,
    loaiMon,
    maNganh
  ) {
    this.maMonHoc = maMonHoc;
    this.tenMonHoc = tenMonHoc;
    this.soTinChi = soTinChi;
    this.soTiet = soTiet;
    this.thoiGianTuTien = thoiGianTuTien;
    this.loaiMon = loaiMon;
    this.maNganh = maNganh;
  }
  toObject() {
    return {
      maMonHoc: this.maMonHoc,
      tenMonHoc: this.tenMonHoc,
      soTinChi: this.soTinChi,
      soTiet: this.soTiet,
      thoiGianTuTien: this.thoiGianTuTien,
      loaiMon: this.loaiMon,
      maNganh: this.maNganh,
    };
  }
  save() {
    var dsMonHoc = JSON.parse(localStorage.getItem("dsMonHoc")) || [];
    dsMonHoc.push(this.toObject());
    localStorage.setItem("dsMonHoc", JSON.stringify(dsMonHoc));
    var check = localStorage.getItem("dsMonHoc");
    if (check) {
      return true;
    }
    return false;
  }
  update(maMonHoc, newData) {
    var index = 0;
    var dsMonHoc = JSON.parse(localStorage.getItem("dsMonHoc")) || [];
    dsMonHoc.forEach(function (value, i) {
      if (value.maMonHoc === maMonHoc) {
        index = i;
      }
    });
    var obj = Object.keys(newData);
    obj.forEach(function (value) {
      if (newData[value] !== "") {
        dsMonHoc[index][value] = newData[value];
      }
    });
    localStorage.setItem("dsMonHoc", JSON.stringify(dsMonHoc));
  }
  remove(maMonHoc) {
    var dsMonHoc = JSON.parse(localStorage.getItem("dsMonHoc")) || [];
    var arr = dsMonHoc.find(function (a) {
      return a.maMonHoc === maMonHoc;
    });
    var index = dsMonHoc.indexOf(arr);
    dsMonHoc.splice(index, 1);
    localStorage.setItem("dsMonHoc", JSON.stringify(dsMonHoc));
    var check = localStorage.getItem("dsMonHoc");
    if (check) {
      return true;
    }
    return false;
  }
}
