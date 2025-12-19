class Khoa {
  constructor(maKhoa, tenKhoa, sdt, email, truongKhoa) {
    this.maKhoa = maKhoa;
    this.tenKhoa = tenKhoa;
    this.sdt = sdt;
    this.email = email;
    this.truongKhoa = truongKhoa;
  }
  toObject() {
    return {
      maKhoa: this.maKhoa,
      tenKhoa: this.tenKhoa,
      sdt: this.sdt,
      email: this.email,
      truongKhoa: this.truongKhoa,
    };
  }
  save() {
    var dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
    dsKhoa.push(this.toObject());
    localStorage.setItem("dsKhoa", JSON.stringify(dsKhoa));
    var check = localStorage.getItem("dsKhoa");
    if (check) {
      return true;
    }
    return false;
  }
  update(maKhoa, newData) {
    var dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
    var arr = dsKhoa.find(function (a) {
      return a.maKhoa === maKhoa;
    });
    var index = dsKhoa.indexOf(arr);
    Object.keys(newData).forEach(function (key) {
      if (newData[key] !== "") {
        dsKhoa[index][key] = newData[key];
      }
    });
    localStorage.setItem("dsKhoa", JSON.stringify(dsKhoa));
    var check = localStorage.getItem("dsKhoa");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maKhoa) {
    var dsKhoa = JSON.parse(localStorage.getItem("dsKhoa")) || [];
    var arr = dsKhoa.find(function (a) {
      return a.maKhoa === maKhoa;
    });
    var index = dsKhoa.indexOf(arr);
    dsKhoa.splice(index, 1);
    localStorage.setItem("dsKhoa", JSON.stringify(dsKhoa));
    var check = localStorage.getItem("dsKhoa");
    if (check) {
      return true;
    }
    return false;
  }
}
