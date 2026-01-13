var fs =require ("fs");
fs.unlink("del.txt" ,function (err){
    if (err) throw err;
    console.log("FILE DEL")
}
);



