class Lop {
  constructor(malop, tenLop, gvPhutrach) {
    this.malop = malop;
    this.tenLop = tenLop;
    this.gvPhutrach = gvPhutrach;
  }
  toObject() {
    return {
      id: this.malop,
      ten: this.tenLop,
      gv: this.gvPhutrach,
    };
  }
  save() {
    let dslop = JSON.parse(localStorage.getItem("dsLop")) || [];
    // thêm vào localstorage
    dslop.push(this.toObject());
    // cập nhật vào trong localStorage
    localStorage.setItem("dsLop", JSON.stringify(dslop));
  }
  remove(id) {
    let dsLop = Lop.getAll();
    let dt = dsLop.find(function (a) {
      return a.id === id;
    });
    if (dt) {
      let number = dsLop.indexOf(dt);
      dsLop.splice(number, 1);
      localStorage.setItem("dsLop", JSON.stringify(dsLop));
      return true;
    }
    return false;
  }
  update(id, newData) {
    let dsLop = Lop.getAll();
    let dt = dsLop.find(function (a) {
      return a.id === id;
    });
    if (dt) {
      let number = dsLop.indexOf(dt);
      dsLop[number] = Object.assign({}, dsLop[number], newData);
      localStorage.setItem("dsLop", JSON.stringify(dsLop));
      return true;
    }
    return false;
  }
  static getAll() {
    return JSON.parse(localStorage.getItem("dsLop")) || [];
  }
  static clear() {
    localStorage.removeItem("dsLop");
  }
}
class LopHanhChinh extends LopHoc {
  constructor(maLop, tenLop, gvPhuTrach, khoaHoc, nganhHoc) {
    super(maLop, tenLop, gvPhuTrach); // gọi constructor lớp cha
    this.khoaHoc = khoaHoc;
    this.nganhHoc = nganhHoc;
  }

  toObject() {
    var base = super.toObject(); // lấy dữ liệu lớp cha
    base.khoaHoc = this.khoaHoc;
    base.nganhHoc = this.nganhHoc;
    base.loai = "Hành chính";
    return base;
  }
}
class LopHocPhan extends LopHoc {
  constructor(maLop, tenLop, gvPhuTrach, soTinChi, phongHoc) {
    super(maLop, tenLop, gvPhuTrach);
    this.soTinChi = soTinChi;
    this.phongHoc = phongHoc;
  }

  toObject() {
    var base = super.toObject();
    base.soTinChi = this.soTinChi;
    base.phongHoc = this.phongHoc;
    base.loai = "Học phần";
    return base;
  }
}
