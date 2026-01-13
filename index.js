var fs = require("fs");

fs.rename("rename.txt","hello.txt", function (err){
    if (err) throw err;
    console.log("File renamed")
}
);