class Nganh {
  constructor(maNganh, tenNganh, maKhoa, TrinhDoDaoTao) {
    this.maNganh = maNganh;
    this.tenNganh = tenNganh;
    this.maKhoa = maKhoa;
    this.TrinhDoDaoTao = TrinhDoDaoTao;
  }
  toObject() {
    return {
      maNganh: this.maNganh,
      tenNganh: this.tenNganh,
      maKhoa: this.maKhoa,
      TrinhDoDaoTao: this.TrinhDoDaoTao,
    };
  }
  save() {
    var dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
    dsNganh.push(this.toObject());
    localStorage.setItem("dsNganh", JSON.stringify(dsNganh));
    var check = localStorage.getItem("dsNganh");
    if (check) {
      return true;
    }
    return false;
  }
  update(maNganh, newData) {
    var dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
    var arr = dsNganh.find(function (a) {
      return a.maNganh === maNganh;
    });
    var index = dsNganh.indexOf(arr);
    Object.keys(newData).forEach(function (key) {
      if (newData[key] !== "") {
        dsNganh[index][key] = newData[key];
      }
    });
    localStorage.setItem("dsNganh", JSON.stringify(dsNganh));
    var check = localStorage.getItem("dsNganh");
    if (check) {
      return true;
    }
    return false;
  }
  remove(maNganh) {
    var dsNganh = JSON.parse(localStorage.getItem("dsNganh")) || [];
    var arr = dsNganh.find(function (a) {
      return a.maNganh === maNganh;
    });
    var index = dsNganh.indexOf(arr);
    dsNganh.splice(index, 1);
    localStorage.setItem("dsNganh", JSON.stringify(dsNganh));
    var check = localStorage.getItem("dsNganh");
    if (check) {
      return true;
    }
    return false;
  }
}
