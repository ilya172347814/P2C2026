const randomBtn = document.getElementById('random');
function random() {
console.log(Math.random(Math.random() * 10));
}
document.getElementById('random').onclick = random;