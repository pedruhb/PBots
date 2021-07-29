module.exports.getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

module.exports.getRandomLook = () => {
  var Rosto = [180, 185, 190, 195, 200, 205, 206, 207, 208, 209];
  var CoresDoRosto = [14, 10, 1, 8, 12, 1369, 1370, 19, 20, 1371, 30];
  var Cabelo = [100, 105, 110, 115, 125, 135, 145, 155, 165, 170, 676, 679, 681, 802, 830, 889, 891, 892, 893, 3090];
  var CoresDoCabelo = [40, 34, 35, 36, 31, 32, 37, 38, 43, 46, 47, 48, 44, 39, 45, 42];
  var Cores = [90, 210, 91, 66, 1320, 68, 73, 72, 71, 74, 75, 76, 82, 81, 80, 83, 84, 85, 88, 64];
  var Camisa = [210, 215, 220, 225, 230, 235, 240, 245, 250, 255, 262, 265, 266, 267, 804, 805, 806, 807, 808, 809, 875, 876, 877, 878, 3030, 3109, 3110, 3111];
  var Calça = [270, 275, 280, 281, 285, 3023, 3078, 3088, 3116, 3201, 3216, 3290];
  var Sapato = [290, 295, 300, 305, 905, 906, 908, 3068, 3115];
  var Barba = [3590, 3276, 3147, 1212, 1211, 1210, 1208, 1206, 1205, 1204, 1202, 1201];
  var visual = "";
  var a = 0;
  while (a < 6) {
    switch (a) {
      case 0:
        visual = visual + `hr-${Cabelo[Math.floor(Math.random() * Cabelo.length)]}-${CoresDoCabelo[Math.floor(Math.random() * CoresDoCabelo.length)]}.`;
        break;
      case 1:
        visual = visual + `hd-${Rosto[Math.floor(Math.random() * Rosto.length)]}-${CoresDoRosto[Math.floor(Math.random() * CoresDoRosto.length)]}.`;
        break;
      case 2:
        visual = visual + `ch-${Camisa[Math.floor(Math.random() * Camisa.length)]}-${Cores[Math.floor(Math.random() * Cores.length)]}.`;
        break;
      case 3:
        visual = visual + `lg-${Calça[Math.floor(Math.random() * Calça.length)]}-${Cores[Math.floor(Math.random() * Cores.length)]}.`;
        break;
      case 4:
        visual = visual + `sh-${Sapato[Math.floor(Math.random() * Sapato.length)]}-${Cores[Math.floor(Math.random() * Cores.length)]}.`;
        break;
      case 5:
        visual = visual + `sh-${Barba[Math.floor(Math.random() * Barba.length)]}-${Cores[Math.floor(Math.random() * Cores.length)]}.`;
        break;
    }
    a++;
  }
  return visual;
}