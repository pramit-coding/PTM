var fs= require("fs");
fs.writeFile("text.txt", "I changed the content", 
    function(err){
        if (err) throw err;
        console.log("content changed")
    }
);