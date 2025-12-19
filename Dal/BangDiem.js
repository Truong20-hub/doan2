class BangDiem {
  constructor(maBD, maSinhVien, maMonHoc, khoaHoc, diem) {
    this.maBD = maBD;
    this.maSinhVien = maSinhVien;
    this.maMonHoc = maMonHoc;
    this.khoaHoc = khoaHoc;
  }
  toObject() {
    return {
      maBD: this.maBD,
      maSinhVien: this.maSinhVien,
      maMonHoc: this.maMonHoc,
      khoaHoc: this.khoaHoc,
    };
  }
  save() {
    var dsBangDiem = JSON.parse(localStorage.getItem("dsBangDiem")) || [];
    dsBangDiem.push(this.toObject());
    localStorage.setItem("dsBangDiem", JSON.stringify(dsBangDiem));
    var check = localStorage.getItem("dsBangDiem");
    if (check) {
      return true;
    }
    return false;
  }
  update(maBD, newData) {
    var dsBangDiem = JSON.parse(localStorage.getItem("dsBangDiem")) || [];
    var arr = dsBangDiem.find(function (a) {
      return a.maBD === maBD;
    });
    var index = dsBangDiem.indexOf(arr);
    dsBangDiem[index] = Object.assign(dsBangDiem[index], newData);
    localStorage.setItem("dsBangDiem", JSON.stringify(dsBangDiem));
    var check = localStorage.getItem("dsBangDiem");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maBD) {
    var dsBangDiem = JSON.parse(localStorage.getItem("dsBangDiem")) || [];
    var arr = dsBangDiem.find(function (a) {
      return a.maBD === maBD;
    });
    var index = dsBangDiem.indexOf(arr);
    dsBangDiem.splice(index, 1);
    localStorage.setItem("dsBangDiem", JSON.stringify(dsBangDiem));
    var check = localStorage.getItem("dsBangDiem");
    if (check) {
      return true;
    }
    return false;
  }
}
