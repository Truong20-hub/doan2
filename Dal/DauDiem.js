class DauDiem {
  constructor(maDD, tenDD, heSoDiem, loaiDiem, moTa) {
    this.maDD = maDD;
    this.tenDD = tenDD;
    this.heSoDiem = heSoDiem;
    this.loaiDiem = loaiDiem;
    this.moTa = moTa;
  }
  toObject() {
    return {
      maDD: this.maDD,
      tenDD: this.tenDD,
      heSoDiem: this.heSoDiem,
      loaiDiem: this.loaiDiem,
      moTa: this.moTa,
    };
  }
  save() {
    var dsDauDiem = JSON.parse(localStorage.getItem("dsDauDiem")) || [];
    dsDauDiem.push(this.toObject());
    localStorage.setItem("dsDauDiem", JSON.stringify(dsDauDiem));
    var check = localStorage.getItem("dsDauDiem");
    if (check) {
      return true;
    }
    return false;
  }
  update(maDD, newData) {
    var dsDauDiem = JSON.parse(localStorage.getItem("dsDauDiem")) || [];
    var arr = dsDauDiem.find(function (a) {
      return a.maDD === maDD;
    });
    var index = dsDauDiem.indexOf(arr);
    dsDauDiem[index] = Object.assign(dsDauDiem[index], newData);
    localStorage.setItem("dsDauDiem", JSON.stringify(dsDauDiem));
    var check = localStorage.getItem("dsDauDiem");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maDD) {
    var dsDauDiem = JSON.parse(localStorage.getItem("dsDauDiem")) || [];
    var arr = dsDauDiem.find(function (a) {
      return a.maDD === maDD;
    });
    var index = dsDauDiem.indexOf(arr);
    dsDauDiem.splice(index, 1);
    localStorage.setItem("dsDauDiem", JSON.stringify(dsDauDiem));
    var check = localStorage.getItem("dsDauDiem");
    if (check) {
      return true;
    }
    return false;
  }
}
