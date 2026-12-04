//let user = prompt('Введите пароль');
////alert(user == 'pass981');
//if (user == 'pass981') {
//alert('Вход выполнен');
//}
//else if (user == 'tool81') {
//alert('Выполнен вход с ограниченным доступом')
//}
//else {
//alert('Нет доступа');
//}

//let age = prompt('Введите свой возраст');
//if (age < 18) {
//alert('Привет, как дела?')
//}
//else if (age <= 35) {
//alert('Добрый день')
//}
//else {
//alert('Доброго времени суток')
//}

//test = false
//if (test == true) {
//alert('true');
//}
//else {
//alert('false');
//}

//c = -3
//if (c <= 0) {
//alert('true');
//} else {
//alert('false');
//}

//time = prompt('Введите значение');
//if (time < 6 || time > 21) {
//alert('Пора спать');
//}
//else if (time == 13) {
//alert('Пора обедать');
//}
//else {
//alert('Планов нет');
//}

//let color = 'yellow'
//switch (color) {
//case 'red':
//alert('Красный цвет - дороги нет!');
//break;
//case 'green':
//alert('Зеленый цвет - можно идти!');
//break;
//case 'yellow':
//alert('Желтый цвет - стоит подождать');
//break;
//default:
//alert('Светофор сломан')
//break;
//}

//const device = prompt('Введите название устройства:');
////console.log(device);
//switch(device) {
//case 'Компьютер':
//alert('Компьютер - это электронно-вычислительная машина, обрабатывающая и хранящая информацию');
//case 'Ноутбук':
//alert('Ноутбук - переносный компьютер, в корпусе которого обьединены типичные компоненты ПК')
//case 'Телефон':
//alert('Устройство, объединяющее в себе функции персонального органайзера и телефона')
//default:
//alert(`${device} - это устройство  мне не знакомо`);
//}

//function showMessage(name, message = 'Хорошего дня') {
//alert(`Привет ${name}. ${message}`);
//}
//showMessage('Вика', 'Как дела?');
//showMessage('Дима')

//function COM(country, age, deviz) {
//alert(`Страна проживания: ${country}. Возраст: ${age}. Девиз: ${deviz}`);
//}
//
//COM('Россия', 14, 'Только вперед!');

let string = prompt('Введите число между 0 и 3');
string = Number(string);
console.log(string);
switch(string) {
case 0:
alert('Вы ввели число 0');
break;
case 1:
alert('Вы ввели число 1');
break;
case 2:
alert('Вы ввели число 2');
break;
};