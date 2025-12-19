class SinhVien {
  constructor(
    maSv,
    hoTen,
    GioiTinh,
    ngaySinh,
    nganhHoc,
    Khoa,
    MaLopHC,
    sdt,
    email,
    DiaChi,
    TrangThai
  ) {
    this.maSv = maSv;
    this.hoTen = hoTen;
    this.GioiTinh = GioiTinh;
    this.ngaySinh = ngaySinh;
    this.nganhHoc = nganhHoc;
    this.Khoa = Khoa;
    this.MaLopHC = MaLopHC;
    this.DiaChi = DiaChi;
    this.email = email;
    this.TrangThai = TrangThai;
    this.sdt = sdt; // cần bổ sung
  }
  toObject() {
    return {
      maSv: this.maSv,
      hoTen: this.hoTen,
      GioiTinh: this.GioiTinh,
      ngaySinh: this.ngaySinh,
      nganhHoc: this.nganhHoc,
      Khoa: this.Khoa,
      MaLopHC: this.MaLopHC,
      sdt: this.sdt,
      email: this.email,
      DiaChi: this.DiaChi,
      TrangThai: this.TrangThai,
    };
  }
  save() {
    let dsSV = JSON.parse(localStorage.getItem("dsSV")) || [];
    dsSV.push(this.toObject());
    localStorage.setItem("dsSV", JSON.stringify(dsSV));
    let check = localStorage.getItem("dsSV");
    if (check) {
      return true;
    }
    return false;
  }
  update(maSv, newData) {
    let dsSV = JSON.parse(localStorage.getItem("dsSV")) || [];
    let arr = dsSV.find(function (a) {
      return a.maSv === maSv;
    });
    let index = dsSV.indexOf(arr);
    dsSV[index] = Object.assign(dsSV[index], newData);
    localStorage.setItem("dsSV", JSON.stringify(dsSV));
    let check = localStorage.getItem("dsSV");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maSv) {
    let dsSV = JSON.parse(localStorage.getItem("dsSV")) || [];
    let arr = dsSV.find(function (a) {
      return a.maSv === maSv;
    });
    let index = dsSV.indexOf(arr);
    dsSV.splice(index, 1);
    localStorage.setItem("dsSV", JSON.stringify(dsSV));
    let check = localStorage.getItem("dsSV");
    if (check) {
      return true;
    }
    return false;
  }
}
