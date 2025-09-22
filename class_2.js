const firstName = "Matthias";
const lastName = "Laurand";
let oneRandomNumber = 0;

function tellAuthorsName(){
    console.log("Programmi autor on " + firstName + " " + lastName);
}

function generateNumberValue(){
	return Math.round(Math.random()*10);
}

function dateNowFormattedET(){
	let timeNow = new Date();
	const monthNamesET = ["jaanuar", "veebruar", "märts", "aprill", "mai", "juuni", "juuli", "august", "september", "oktoober", "november", "detsember"];
	return timeNow.getDate() + ". " + monthNamesET[timeNow.getMonth()] + " " + timeNow.getFullYear();
}

function timeNowFormattedET(){
	let timeNow = new Date();
	return timeNow.getHours() + ":" + timeNow.getMinutes() + ":" + timeNow.getSeconds();
}

function weekDayET(){
	let timeNow = new Date();
	const weekdayNamesEt = ["pühapäev", "esmaspäev", "teisipäev", "kolmapäev", "neljapäev", "reede", "laupäev"];
	return weekdayNamesEt[timeNow.getDay()];
}

tellAuthorsName();
oneRandomNumber = generateNumberValue();
console.log("Genereerisin juhusliku arvu " + oneRandomNumber);
//console.log(new Date());
console.log("Täna on " + weekDayET() + " " + dateNowFormattedET());
console.log("Kell on " + timeNowFormattedET());