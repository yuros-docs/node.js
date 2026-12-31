---
date: 2026-12-28T09:00:00+07:00
title: "raspi rgb led websocket"
group: "nodejs"
sorts: 2
terms: "runtime"
owner: Laras Kinanthi Annanto
description: "mengatur warna rgb led dari halaman web lewat websocket"
---

## General
di bab sebelumnya kita belajar memakai WebSocket dan GPIO untuk menyalakan serta mematikan LED. di bab ini kita memakai RGB LED dan memilih warnanya dari halaman web lewat WebSocket.
RGB LED adalah LED dengan 3 warna: merah (RED), hijau (GREEN), dan biru (BLUE). Dengan menyalakan dan mematikan ketiganya, kita bisa membuat 7 warna. Misalnya merah + biru jadi magenta, dan ketiganya jadi putih.
Untuk mengatur kekuatan tiap warna dibutuhkan PWM (Pulse Width Modulation). `rpi-io` mendukung PW, pada pin hardware PWM, tapi jumlah yang bisa dipakai tergantung model Raspberry Pi. Jadi di contoh ini tiap warna hanya dinyalakan atau dimatikan.
#### Apa yang dibutuhkan?
- Raspberry Pi dengan Raspberry Pi OS (64-bit), internet, SSH, dan Node.js
- Module `rpi-io` (di folder `nodetest`) dan ` socket.io
- 1 Breadboard
- 3 resister 220 0hm
- 1 RGB LED (common anode atau common cathode)
- 4 kabel jumper female to male

**note:** Resistor yang dibutuhkan bisa berbeda tergantung jenis LED. Kebanyakan LED kecil cukup sekitar 200-500 ohm. Makin kecil nilainya, makin terang LED-nya

#### Install Module
Bab ini memakai `rpi-io` dari bab GPIO Introduction dan `socket.io` dari bab WebSocket. Kalau sudah mengikuti bab tersebut, keduanya sudahh teroasangan di folder `nodetest`

#### Merakit Rangkaian
Kalau baru belajar elektronik, matikan dulu Raspberry Pi, dan pakai alas atau gelang anti-statis supaya tidak rusak.
```bash
sudo shutdown -h now
```
Tunggu lampu LED di Raspberry Pi berhenti berkedip, baru cabut kabel power. Mencabut tanpa shutdown bisa merusak memory card.
Kita perlu tahu apakah RGB LED-nya common anode atau common cathode. Tanyakan ke penjual atau tes sendiri: hubungkan GND ke kaki terpanjang dan 3.3V ke kaki lain. Kalau menyala, berarti common cathode. kalau tidak, common anode

#### Script RGB LED dan WebSocket
Di folder `nodetest`, buat file `rgbws.js`:
```bash
nano rgbws.js
```

`rgbws.js`
```js
import http from 'http'; //include the http module
import fs from 'fs'; //include the filesystem module
import { Server } from 'socket.io'; //include the socket.io server
import { RIO } from 'rpi-io'; //include rpi-io to interact with the GPIO

let commonAnode = false; //set to true if you have a common anode RGB LED
let ON = commonAnode ? 0 : 1; //common cathode LEDs turn on with 1, common anode LEDs turn on with 0
let OFF = commonAnode ? 1 : 0;

let ledRed = new RIO(4, 'output', { value: OFF, unsupportedPin: true }); //use GPIO pin 4 as output for RED, start off
let ledGreen = new RIO(17, 'output', { value: OFF }); //use GPIO pin 17 as output for GREEN, start off
let ledBlue = new RIO(27, 'output', { value: OFF }); //use GPIO pin 27 as output for BLUE, start off

let server = http.createServer(handler); //create a web server that uses the function handler()
let io = new Server(server); //attach socket.io to the web server
server.listen(8080); //listen to port 8080

function handler (req, res) { //what to do on requests to port 8080
  fs.readFile(import.meta.dirname + '/public/rgb.html', function(err, data) { //read file rgb.html in public folder
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'}); //display 404 on error
      return res.end("404 Not Found");
    }
    res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    res.write(data); //write data from rgb.html
    return res.end();
  });
}

io.on('connection', function (socket) { //WebSocket connection
  socket.on('rgbLed', function (data) { //get the color from the client
    console.log(data); //output data from the WebSocket connection to the console
    ledRed.write(data.red ? ON : OFF); //turn RED on or off
    ledGreen.write(data.green ? ON : OFF); //turn GREEN on or off
    ledBlue.write(data.blue ? ON : OFF); //turn BLUE on or off
  });
});

process.on('SIGINT', function () { //function to run when the user ends the program with Ctrl+c
  ledRed.write(OFF); //turn RED off
  ledGreen.write(OFF); //turn GREEN off
  ledBlue.write(OFF); //turn BLUE off
  RIO.closeAll(); //close all GPIO pins to free resources
  process.exit(); //exit completely
});
```
RGB LED common cathode menyala saat pin GPIO bernilai 1, sedangkan common anode menyala saat bernilai 0. kalau pakai common anode, ubah `commonAnode = false` jadi `true`.
Simpan dengan Ctrl+x, konfirmasi dengan `y`, lalu Enter.

#### Raspberry Pi dan Node.js Websocket UI
sekarang saatnya menambahkan html yang memungkinkan input pengguna melalui WebSocket.
Untuk ini kita menginginkan :
- 3 kotak centang, satu untuk setiap warna (RGB)
- lingkarang yang menunjukkan warna saat ini
```bash
cd public
nano rgb.html
```
`rgb.html`
```html
<!DOCTYPE html>
<html>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body {font-family: Arial, sans-serif; margin: 20px;}
label {display: block; font-size: 20px; margin: 10px 0;}
#colorShow {width: 120px; height: 120px; border-radius: 50%; background-color: black;}
</style>
<body>

<h1>RGB Color</h1>
<label><input type="checkbox" id="red"> Red</label>
<label><input type="checkbox" id="green"> Green</label>
<label><input type="checkbox" id="blue"> Blue</label>
<div id="colorShow"></div>

<script src="/socket.io/socket.io.js"></script> <!-- include the socket.io client script, the server provides it -->
<script>
let socket = io(); //connect to the server that serves the page
let boxes = ["red", "green", "blue"];

boxes.forEach(function (color) {
  document.getElementById(color).addEventListener("change", sendColor); //run sendColor when a checkbox changes
});

function sendColor() {
  let rgb = { //1 means on, 0 means off
    red: Number(document.getElementById("red").checked),
    green: Number(document.getElementById("green").checked),
    blue: Number(document.getElementById("blue").checked)
  };
  document.getElementById("colorShow").style.backgroundColor =
    "rgb(" + rgb.red * 255 + "," + rgb.green * 255 + "," + rgb.blue * 255 + ")"; //show the mixed color on the page
  socket.emit("rgbLed", rgb); //send the color to the RGB LED via WebSocket
}
</script>

</body>
</html>
```
Kembali ke folder `nodetest` dan jalankan:
```bash
cd ..
node rgbws.js
```
Buka http://[RaspberryPi_IP]:8080/ di browser. Warna RGB LED akan berubah sesuai pilihan. Akhiri dengan Ctrl+c.

## Attribute
- `red`, `green`, `blue`
- `commonAnode`
- `socket.emit()`
- `write()`
  
## Example
###  code snipet 1
menyalakan merah
```js
ledRed.write(1);
```
###  code snipet 2
menyalakan hijau
```js
ledGreen.write(2);
```
###  code snipet 3
```js
ledBlue.write(1);
```
###  code snipet 4
```js
socket.emeit("rgbLed". { red: 1, green: 0, blue: 1 });
```
###  code snipet 5
mematikan semua warna
```js
ledRed.write(0);
ledGreen.write(0);
ledBlue.write(0);
```

## Security and Privacy
Gunakan hanya di jaringan lokal terpercaya dan jangan buka port tersebut ke internet. untuk pemakaian nyata, tambahkan HTTPS, logim, dan validasi data dari client.

## Technical Summary
Server HTTP Node.js mengirim `rgb.html` ke browser. saat checkbox berubah, browser mengirim event `rgbLed` lewat Socket.IO, lalu server nyala atau mati tiap warna lewat GPIO.

## Spesifications
Web server berjalan pada port 8080. GPIO 4, GPIO 17, dan GPIO 27 digunakan sebagai output untuk warna merah, hijau, dan biru. setiap warna hanya memiliki kondisi menyala atau mati, sehingga dapat menghasilkan 7 warna selain kondisi mati.

## Compability
| Komponen | dukungan |
| --- | --- | 
| RGB LED | common cathode dan common anode |
| Sistem operasi | Raspberry Pi OS (64-) |
| Runtime | Node.js 20.11 atau lebih baru |
| Library | `socket.io`, `rpi-io` |

## Reference
- ref 1: W3Schools. (n.d.). *Node.js Raspberry Pi RGB LED with WebSocket. https://www.w3schools.com/nodejs/nodejs_raspberrypi_rgb_led_websocket.asp


