const fs = require("fs");
//impordime oma kuupäeva mooduli
const dateET = require("./src/dateTimeET")
const textRef = "txt/vanasonad.txt";

function pickOneSentence(rawText){
	//jagan teksti ";" järgi massiiviks, listiks
	let oldWisdomList = rawText.split(";");
	//console.log(oldWisdomList);
	//let wisdomCount = oldWisdomList.length;
	//console.log(wisdomCount);
	//loosin ja väljastan ühe vanasõna
	let wisdomOfTheDay = oldWisdomList[Math.round(Math.random() * (oldWisdomList.length - 1))];
	console.log(wisdomOfTheDay);
}

function readTextFile(){
	fs.readFile(textRef, "utf8", (err, data)=>{
		if(err){
			console.log(err);
		}	else {
			//console.log(data);
			pickOneSentence(data);
		}			
	});
}

console.log("Täna on " + dateET.weekDay() + " " + dateET.fullDate());
console.log("Kell on " + dateET.fullTime());
console.log("On " + dateET.partOfDay() + ".");
console.log("Tänane vanasõna on:");
readTextFile();
