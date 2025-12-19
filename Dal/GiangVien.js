class GiangVien {
  constructor(
    maGiangVien,
    hoTen,
    gioiTinh,
    ngaySinh,
    email,
    sdt,
    diaChi,
    trinhDo,
    chucVu,
    khoa
  ) {
    this.maGiangVien = maGiangVien;
    this.hoTen = hoTen;
    this.gioiTinh = gioiTinh;
    this.ngaySinh = ngaySinh;
    this.email = email;
    this.sdt = sdt;
    this.diaChi = diaChi;
    this.trinhDo = trinhDo;
    this.chucVu = chucVu;
    this.khoa = khoa;
  }
  toObject() {
    return {
      maGiangVien: this.maGiangVien,
      hoTen: this.hoTen,
      gioiTinh: this.gioiTinh,
      ngaySinh: this.ngaySinh,
      email: this.email,
      sdt: this.sdt,
      diaChi: this.diaChi,
      trinhDo: this.trinhDo,
      chucVu: this.chucVu,
      khoa: this.khoa,
    };
  }
  save() {
    var dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
    dsGiangVien.push(this.toObject());
    localStorage.setItem("dsGiangVien", JSON.stringify(dsGiangVien));
    var check = localStorage.getItem("dsGiangVien");
    if (check) {
      return true;
    }
    return false;
  }
  update(maGiangVien, newData) {
    var dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
    var arr = dsGiangVien.find(function (a) {
      return a.maGiangVien === maGiangVien;
    });
    var index = dsGiangVien.indexOf(arr);
    dsGiangVien[index] = Object.assign(dsGiangVien[index], newData);
    localStorage.setItem("dsGiangVien", JSON.stringify(dsGiangVien));
    var check = localStorage.getItem("dsGiangVien");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maGiangVien) {
    var dsGiangVien = JSON.parse(localStorage.getItem("dsGiangVien")) || [];
    var arr = dsGiangVien.find(function (a) {
      return a.maGiangVien === maGiangVien;
    });
    var index = dsGiangVien.indexOf(arr);
    dsGiangVien.splice(index, 1);
    localStorage.setItem("dsGiangVien", JSON.stringify(dsGiangVien));
    var check = localStorage.getItem("dsGiangVien");
    if (check) {
      return true;
    }
    return false;
  }
  getall() {
    const arrr = JSON.parse();
  }
}
