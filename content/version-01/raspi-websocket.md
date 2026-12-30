---
date: 2026-12-28T09:00:00+07:00
title: "raspi websocket"
group: "nodenjs"
sorts: 1
terms: "runtime"
owner: Laras Kinanthi Annanto
description: "web server dengan WebSocket untuk mengontrol led di raspberyy pi"
---

## General
Websocket memungkinkan komunikasi dua arah secara real time lewat web.
WebSocket bisa dijalankan bersama server HTTP biasa. klik tombol di browser web, dan mengaktifkan GPIO dan Raspberry Pi untuk menyalakan lampu di rumah. Semuanya real time dan komunikasinya dua arah.
Pada bab ini membuat web server dengan WebSocket, lalu membuat tampilan di browder untuk contoh sebelumnya, yaitu menyelakan dan mematikan LED dengan tombol.
#### Apa yang dibutuhkan?
Raspberry Pi 3, 4, 5 atau Zero 2 W, dengan:
- Raspberry Pi OS (64-bit), internet, SSH, dan Node.js
- Module `rpi-io` (dipasang difolder `nodetest`) dan `socket.io`
- ` Breadbiard
- 1 resistor 68 0hm dan 1 resistor 1k 0hm
- 1 Through  Hole LED
- 1 Push Button
- 4 kabel jumper female to male dan 1 kabel male to male

**note:** Resistor yang dibutuhkan bisa berbeda tergantung jenis LED kecil cukup sekitar 200-500 0hm. Makin kecil nilainya, makin terang LED-nya.
Dibanding contoh sebelumnya, yang baru cuma menyiapkan web server dan memasang `socket.io`.

#### Web Server untuk Raspberry Pi dan Node.js 
Di folder `nodetest`, buat folder baru unruk file HTML:
```bash
mkdir public 
```
Buat file `webserver.js` yang membuka file yang diminta dan mengirim isinya ke client. Kalau ad yang salah, tampilkan error 404
```bash
nano webserver.js
```

`webserver.js`
```js
import http from 'http'; //include the http module
import fs from 'fs'; //include the filesystem module

let server = http.createServer(handler); //create a web server that uses the function handler()
server.listen(8080); //listen to port 8080

function handler (req, res) { //what to do on requests to port 8080
  fs.readFile(import.meta.dirname + '/public/index.html', function(err, data) { //read file index.html in public folder
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'}); //display 404 on error
      return res.end("404 Not Found");
    }
    res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    res.write(data); //write data from index.html
    return res.end();
  });
}
```
Masuk ke folder `public`, lalu buat `index.html`:
```bash
cd public 
nano index.html
```

`index.html`
```html
<!DOCTYPE html>
<html>
<body>

<h1>Control LED light</h1>
<input id="light" type="checkbox">LED

</body>
</html>
```
File ini belum berfungsi, baru sementara. Coba jalankan web servernya:
```bash
cd ..
node webserver.js
```
Buka `http://[RaspberryPi_IP]:8080/` di browser. Kalau web server sudah jalan, lanjut ke bagian WebSocket.

#### Install socket.io
Di folder `nodetest`, pasang versi terbaru `socket.io`:
```bash
npm install socket.io
```

#### Menambahkan WebSocket ke Web Server
Module `socket.io` juga menyediakan script client yang dibutuhkan browser di `/socket.io/socket.io.js`.

`index.html`
```html
<!DOCTYPE html>
<html>
<body>

<h1>Control LED light</h1>
<p><input type="checkbox" id="light"> LED</p>

<script src="/socket.io/socket.io.js"></script> <!-- include the socket.io client script, the server provides it -->
<script>
let socket = io(); //connect to the server that serves the page
let lightbox = document.getElementById("light");
lightbox.addEventListener("change", function() { //when the checkbox changes
  socket.emit("light", Number(this.checked)); //send checkbox status to server (as 1 or 0)
});
socket.on("light", function (data) { //get light status from server
  lightbox.checked = data; //change checkbox according to the LED on the Raspberry Pi
});
</script>

</body>
</html>
```
dan berkas `webserver.js`
```js
import http from 'http'; //include the http module
import fs from 'fs'; //include the filesystem module
import { Server } from 'socket.io'; //include the socket.io server

let server = http.createServer(handler); //create a web server that uses the function handler()
let io = new Server(server); //attach socket.io to the web server
server.listen(8080); //listen to port 8080

function handler (req, res) { //what to do on requests to port 8080
  fs.readFile(import.meta.dirname + '/public/index.html', function(err, data) { //read file index.html in public folder
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'}); //display 404 on error
      return res.end("404 Not Found");
    }
    res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    res.write(data); //write data from index.html
    return res.end();
  });
}

io.on('connection', function (socket) { //WebSocket connection
  socket.on('light', function (data) { //get light switch status from client
    console.log(data); //turn LED on or off, for now we will just show it in console.log
  });
});
```
Jalankan `node webserver.js` dan buka lagi di browser. Seyiap perubahan checkbox akan muncul di console Raspberry Pi, artinya client mengirim perubahan ke server.

#### Menambahkan Hardware dan mengirim respons ke client
Sekarang tambahkan LED yang dikontrol push button

`webserver.js`
```js
import http from 'http'; //include the http module
import fs from 'fs'; //include the filesystem module
import { Server } from 'socket.io'; //include the socket.io server
import { RIO } from 'rpi-io'; //include rpi-io to interact with the GPIO

let LED = new RIO(4, 'output', { unsupportedPin: true }); //use GPIO pin 4 as output
let pushButton = new RIO(17, 'input'); //use GPIO pin 17 as input
let lightvalue = 0; //variable for current status

let server = http.createServer(handler); //create a web server that uses the function handler()
let io = new Server(server); //attach socket.io to the web server
server.listen(8080); //listen to port 8080

function handler (req, res) { //what to do on requests to port 8080
  fs.readFile(import.meta.dirname + '/public/index.html', function(err, data) { //read file index.html in public folder
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'}); //display 404 on error
      return res.end("404 Not Found");
    }
    res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    res.write(data); //write data from index.html
    return res.end();
  });
}

pushButton.monitoringStart(function (edge) { //watch the button, and run this function when it changes
  lightvalue = pushButton.read(); //get the button state (1 or 0)
  LED.write(lightvalue); //turn LED on or off
  io.emit('light', lightvalue); //send the new status to all connected browsers
}, 'both', 30); //handle both presses and releases, and ignore bounces shorter than 30ms

io.on('connection', function (socket) { //WebSocket connection
  socket.emit('light', lightvalue); //send the current status to the new browser
  socket.on('light', function (data) { //get light switch status from client
    lightvalue = data ? 1 : 0; //make sure the value is 1 or 0
    LED.write(lightvalue); //turn LED on or off
    socket.broadcast.emit('light', lightvalue); //send the new status to all other browsers
  });
});

process.on('SIGINT', function () { //function to run when the user ends the program with Ctrl+c
  LED.write(0); //turn LED off
  RIO.closeAll(); //close all GPIO pins to free resources
  process.exit(); //exit completely
});
```
Jalankan `node webserver.js`. LED akan menyala dan mati saat checkbox diklik. Saar tombol di breadboard ditekan, LED dan checkbox juga ikut berubah. Akhiri program dengan Ctrl+c

## Attribute
- `socket.io`
- `rpi-io`
- `emit()`
- `on()`
- `broadcast.emit()`

## Example
###  code snipet 1
menyambungkan ke server
```js
let socket = io();
```
###  code snipet 2
mengirim data ke server
```js
socket.emit("light", 1);
```
###  code snipet 3
menerima data dari browser
```js
socket.on('light', function (data) {
  console.log(data);
});
```
###  code snipet 4
mengirim ke semua browser
```js
io.emit('light', 1);
```
###  code snipet 5
mengirim ke browser lain
```js
socket.broadcast.emit('light', 1):
```

## Security and Privacy
contoh ini memakai http tanpa enkripsi dan tanpa autentikasi, sehingga siapapun yang bisa mengakses port 8080 bisa mengontrol LED. hanya digunakan jaringan lokal terpercaya dan jangan buka port tersebut ke internet. untuk pemakaian nyatanya, tambahkan HTTPS, login, dan validasi data dari client.

## Technical Summary
server HTTP node.js mengirim `index.html` ke browser, lalu socket.IO menangani komunikasi dua arah. perubahan checkbox diteruskan ke GPIO 4 (LED). perubahan push button di GPIO 17 mengubah LED dan dikirim ke semua browser yang terhubung

## Spesifications
| Komponen | Spesifikasi |
| --- | --- | 
| Port server | 8080 |
| Protokol | HTTP dan Socket.IO (Websocket, dengan cadangan HTTP long-polling) |
| Output | GPIO 4 (LED) |
| Input | GPPIO 17 (push button) |
| Debounce | 30 ms|

## Compability
| Komponen | Dukungan |
| --- | --- |
| Perangkat | Raspberry Pi 3, 4, 5, dan Zero 2 W |
| Sistem operasi | Raspberry Pi OS (64-bit) |
| Runtime | Node.js 20.11 atau lebih baru |
| Library | `socket.io`, `rpi-io` |

## Reference
- ref 1 : ref 1: W3Schools. (n.d.). *Node.js and Raspberry Pi - Webserver with WebSocket*. https://www.w3schools.com/nodejs/nodejs_raspberrypi_webserver_websocket.asp

