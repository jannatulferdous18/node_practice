import path from "path";
import os from "os";
import fs from "fs";

/* PATH MODULE */

// JOIN
const joinObj = path.join("users", "images", "logo.png");
console.log("Join module: " + joinObj);

// RESOLVE - create absolute path
const resolveObj = path.resolve("data", "users.json");
console.log("Resolve module:" + resolveObj);

// BASENAME
const baseObj = path.basename(joinObj);
console.log("Basename module: " + baseObj);

// DIRNAME
const dirObj = path.dirname(resolveObj);
console.log("DirName module: " + dirObj);

// Extension
const extObj = path.extname(resolveObj);
console.log("Extension module: " + extObj);

// PARSE - split path into parts
const pathObj = path.parse("./beach_photo.avif");
console.log("Parse module: ");
console.log(pathObj);
// Renaming a file
const newPathObj = pathObj.name + "_backup" + pathObj.ext;
console.log(newPathObj);

// FORMAT - build a path from parts as an object)
const file = { dir: "/users/images", name: "photo", ext: "png" };
const formatObj = path.format(file);
console.log("Format module: " + formatObj);

// ABSOLUTE
console.log(path.isAbsolute("/users"));
console.log(path.isAbsolute("users"));

/* OS MODULE */

// OS Platform
const osPlatform = os.platform();
console.log(`Operating System of this computer is ${osPlatform}`);

// Total System Memory in bytes
const totMem = os.totalmem();
console.log(`Total System Memory is ${totMem}`);

// Free Memory in bytes
const freeMem = os.freemem();
console.log(`Free Memory is ${freeMem}`);

const usedMem = totMem - freeMem;
console.log(`Used Memory is ${usedMem}`);

// HOSTNAME
console.log(`Host name of this system is ${os.hostname()}`);

// SYSTEM UPTIME
const upTimeHr = os.uptime() / 3600;
console.log(`Uptime of the system is ${upTimeHr} hour`);

// GET IP Address
const interfaces = os.networkInterfaces();
function getLocalIpAddress() {
  for (const interfaceName in interfaces) {
    const networkInterface = interfaces[interfaceName];
    console.log(networkInterface);

    for (const entry of networkInterface) {
      if (entry.family === "IPv4" && !entry.internal) {
        return entry.address;
      }
    }
  }
  return "127.0.0.1";
}
console.log(`Local IP: ${getLocalIpAddress()}`);

/* FILE SYSTEM MODULE */

// READ A FILE
fs.readFile("./users.json", (err, data) => {
  if (err) {
    console.log("Error " + err);
  } else {
    const user = JSON.parse(data);
    console.log(user);
  }
});

// WRITE IN A FILE
/* const newUser = {
  name: "Breixo Galáns",
  language: "Galician",
  id: "4VRLON0GPEZYFCVL",
  bio: "Integer vehicula, arcu sit amet egestas efficitur, orci justo interdum massa, eget ullamcorper risus ligula tristique libero. Morbi ac tellus erat. In id elit malesuada, pulvinar mi eu, imperdiet nulla. Vestibulum pharetra libero et velit gravida euismod. Cras dictum dolor lacinia lectus vehicula rutrum.",
  version: 1.62,
};

const jsonUser = JSON.stringify(newUser);

fs.writeFile("./users.json", jsonUser, (err) => {
  if (err) console.log("Error " + err);
  else console.log("Data written to file");
}); */

//ADD CONTEND TO A FILE (APPEND does not work in JSON)
const newUser2 = {
  name: "Brais Verdiñas",
  language: "Galician",
  id: "BT407GHCC0IHXCD3",
  bio: "Quisque maximus sodales mauris ut elementum. Ut viverra quis eros eu tincidunt. Sed eu libero maximus nunc lacinia lobortis et sit amet nisi. In id elit malesuada, pulvinar mi eu, imperdiet nulla. Curabitur quis commodo quam.",
  version: 5.01,
};

function addUser(newUser2) {
  fs.readFile("./users2.json", (err, data) => {
    if (err) console.log("Error" + err);
    var userList = JSON.parse(data);
    userList.push(newUser2);
    fs.writeFile("./users2.json", JSON.stringify(userList, null, 2), (err) => {
      if (err) console.log("Error" + err);
      else console.log("Data added successfully");
    });
  });
}
addUser(newUser2);
