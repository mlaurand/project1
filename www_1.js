const http = require("http");
const dateET = require("./src/dateTimeET")
const pageHead = '<!DOCTYPE html><html lang="et"><head><meta charset="utf-8"><title>mla, Matthias Laurand</title></head><body>';
const pageBody = '<h1>mla, Matthias Laurand</h1><p>tehtud kursusel12345!! <a href="https://www.tlu.ee">TLÜs</a></p><hr>';
const pageFoot = '</body></html>';

http.createServer(function(req, res){
	res.writeHead(200, {"Content-type": "text/html"});
	//res.write("Ongi nii!");
	res.write(pageHead);
	res.write(pageBody);
	res.write("<p>Täna on " + dateET.weekDay() + ".<p>");
	res.write(pageFoot);
	return res.end();	
}).listen(5104);