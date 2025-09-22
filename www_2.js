const http = require("http");
const fs = require("fs");
const url = require("url");
//Failitee haldamiseks moodul
const path = require("path");
const dateEt = require("./src/dateTimeET");
const textRef = "txt/vanasonad.txt";
const pageHead = '<!DOCTYPE html>\n<html lang="et">\n<head>\n\t<meta charset="utf-8">\n\t<title>Matthias Laurand, veebiprogrammeerimine</title>\n</head>\n<body>\n';
const pageBanner = '<img src="vp_banner_2025_TA.jpg" alt="kursuse bänner"><img src="pildik.png" alt="uus pilt kodutöö jaoks">';
const pageBody = '\t<h1>Matthias Laurand, veebiprogrammeerimine</h1>\n\t <p>See leht on loodud veebiprogrammeerimise kursusel <a href="https://www.tlu.ee">Tallinna Ãœlikoolis</a> ning ei sislda tÃµsiseltvÃµetavat sisu!</p>\n\t<p>Esialgu tutvusime lihtsalt HTML keelega, peatselt programmeerime.</p>\n\t<hr>';
const pageLink = '\n\t<p>Vaata <a href="/vanasonad">vanasõnasid</a>.</p>';
const pageFoot = '\n</body>\n</html>';

http.createServer(function(req, res){
	console.log("Päring: " + req.url);
	let currentUrl = url.parse(req.url, true);
	console.log("Pärsituna: " + currentUrl.pathname);
	
	if(currentUrl.pathname === "/"){
		res.writeHead(200, {"Content-type": "text/html"});
		fs.readFile(textRef, "utf8", (err, data)=>{
	   		res.write(pageHead);
			res.write(pageBody);
			res.write("\n\t<p>TÃ¤na on " + dateEt.weekDay() + " " + dateEt.fullDate() + ".</p>");
			res.write("Vanasõnade leht: " + pageLink);
			res.write(pageFoot);
			return res.end();
		});
	}
	
    else if(currentUrl.pathname === "/vanasonad"){
			
		res.writeHead(200, {"Content-type": "text/html"});
		fs.readFile(textRef, "utf8", (err, data)=>{
			if(err){
				res.write(pageHead);
				res.write(pageBanner);
				res.write(pageBody);
				res.write("\n\t<p>TÃ¤na on " + dateEt.weekDay() + " " + dateEt.fullDate() + ".</p><p>Kahjuks tÃ¤naseks Ã¼htki vanasÃµna vÃ¤lja pakkuda pole!</p>");
				res.write("Vanasõnade leht: " + pageLink)
				res.write(pageFoot);
				return res.end();
			} else {
				let folkWisdom = data.split(";");
				let folkWisdomOutput = "\n\t<ol>";
				for (let i = 0; i < folkWisdom.length; i ++){
					folkWisdomOutput += "\n\t\t<li>" + folkWisdom[i] + "</li>";
				}
				folkWisdomOutput += "\n\t</ol>";
				res.write(pageHead);
				res.write(pageBanner);
				res.write(pageBody);
				res.write("\n\t<p>TÃ¤na on " + dateEt.weekDay() + " " + dateEt.fullDate() + ".</p>");
				res.write("\n\t<h2>Valik Eesti vanasÃµnu</h2>")
				res.write(folkWisdomOutput);
				res.write(pageFoot);
				return res.end();
			}
		});
	}
	
	else if(currentUrl.pathname === "/vp_banner_2025_TA.jpg"){
		//Liidame muidu kättesaamatu piltide kausta meie veebi failiteega
		let bannerPath = path.join(__dirname, "images");
		fs.readFile(bannerPath + currentURL.pathname, (err, data)=>{
			if(err){
				throw(err);
			} else {
				res.writeHead(200, {"Content-type": "image/jpeg"});
				res.end(data);
			}
	
			
		});
	}
}).listen(5104);