let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river5 = document.getElementById('river');
let boat6 = document.getElementById('boat');
let nouvil = document.querySelector('.nouvil');
const body = document.body;
// let stars = document.getElementById('stars');

window.onscroll = function () {
  let value = scrollY;
  stars.style.left = value + 'px';
  moon.style.top = value * 4 + 'px';
  mountains3.style.top = value * 2 + 'px';
  mountains4.style.top = value * 1.4 + 'px';
  river5.style.top = value * 1.5 + 'px';
  boat6.style.left = value * 3 + 'px';
  nouvil.style.fontSize = value + 'px';
  if (scrollY >= 67) {
    nouvil.style.fontSize = 67 + 'px';
    nouvil.style.position = 'fixed';
    if (scrollY >= 420) {
      nouvil.style.display = 'none';
    } else {
      nouvil.style.display = 'block';
    }
    if (scrollY > 127) {
      this.document.querySelector('.main').style.background =
        'linear-gradient(#376281, #10001f)';
    } else {
      this.document.querySelector('.main').style.background =
        'linear-gradient(#200016, #10001f)';
    }
  }
};
