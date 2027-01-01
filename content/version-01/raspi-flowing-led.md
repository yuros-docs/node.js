---
date: 2026-12-28T22:20:00+07:00
title: "Raspberry Pi Flowing LEDs dengan Node.js dan onoff"
group: "Raspberry Pi"
sorts: 103
terms: "hardware"
owner: Muhamad Rayhan Athallah
description: "Dokumentasi implementasi efek lampu LED mengalir (Flowing LEDs) pada Raspberry Pi menggunakan Node.js dan pustaka onoff."
---

## General

*Flowing LEDs* (LED mengalir) adalah proyek dasar elektronika dan *Internet of Things* (IoT) pada Raspberry Pi yang menghasilkan efek cahaya menyala dan mati secara berurutan di sepanjang deretan lampu LED, menciptakan ilusi gerakan atau aliran cahaya. Dalam dokumentasi ini, kontrol perangkat keras dilakukan menggunakan Node.js dengan bantuan modul `onoff` untuk mengakses pin GPIO (*General Purpose Input/Output*) pada Raspberry Pi.

Setiap LED dihubungkan ke pin GPIO yang berbeda (menggunakan penomoran BCM) melalui resistor pembatas arus (sekitar 330 Ohm hingga 1 kOhm) ke jalur *Ground* (GND). Skrip program akan menginisialisasi semua pin sebagai *output*, lalu menggunakan fungsi *interval* atau *timeout* untuk menyalakan dan mematikan setiap LED secara bergantian dalam pola tertentu, seperti mengalir ke satu arah atau bolak-balik (*ping-pong*).

## Attribute

Berikut adalah atribut, modul, dan properti utama yang digunakan dalam implementasi *Flowing LEDs* berbasis Node.js (`onoff`) pada Raspberry Pi:

* **`require('onoff').Gpio`**: Konstruktor utama dari paket `onoff` untuk membuat objek kontrol pin GPIO.
* **`new Gpio(pin, direction)`**: Menginisialisasi pin GPIO berdasarkan nomor BCM (contoh: `4`, `17`, `27`, `22`, `18`, `23`, `24`, `25`) dengan arah `'out'` (*output*).
* **`writeSync(value)`**: Metode sinkronus untuk mengatur status logika pin (`1` untuk menyalakan LED / HIGH, `0` untuk mematikan LED / LOW).
* **`unexport()`**: Metode untuk melepaskan sumber daya pin GPIO dari sistem operasi agar dapat digunakan kembali oleh proses lain.
* **`setInterval(callback, delay)`**: Fungsi bawaan JavaScript untuk menjalankan blok kode secara berulang dalam rentang waktu tertentu (dalam milidetik).
* **`setTimeout(callback, delay)`**: Fungsi bawaan JavaScript untuk menunda eksekusi suatu fungsi setelah waktu tertentu (digunakan untuk durasi aliran atau pembersihan).
* **`clearInterval(intervalId)`**: Menghentikan pengulangan yang dijalankan oleh `setInterval`.
* **`process.on('SIGINT', callback)`**: *Event listener* untuk menangani interupsi terminasi program (seperti menekan `Ctrl+C`) agar LED dimatikan dengan aman.

## Example

Berikut adalah lima contoh potongan kode (*code snippet*) untuk mengimplementasikan berbagai pola *Flowing LEDs* menggunakan 8 buah LED pada pin GPIO Raspberry Pi (BCM: `4, 17, 27, 22, 18, 23, 24, 25`).

### code snipet 1

**Inisialisasi Array Objek GPIO LED** Menyiapkan beberapa pin GPIO sekaligus ke dalam satu array agar mudah dikendalikan dalam perulangan.

```javascript
const Gpio = require('onoff').Gpio;

const LED04 = new Gpio(4, 'out');
const LED17 = new Gpio(17, 'out');
const LED27 = new Gpio(27, 'out');
const LED22 = new Gpio(22, 'out');
const LED18 = new Gpio(18, 'out');
const LED23 = new Gpio(23, 'out');
const LED24 = new Gpio(24, 'out');
const LED25 = new Gpio(25, 'out');

const leds = [LED04, LED17, LED27, LED22, LED18, LED23, LED24, LED25];
```

### code snipet 2

**Aliran LED Satu Arah Berurutan** Menyalakan setiap LED secara bergantian dari indeks pertama ke indeks terakhir, lalu kembali lagi ke awal dengan jeda waktu 100 ms.

```javascript
const Gpio = require('onoff').Gpio;
const leds = [4, 17, 27, 22, 18, 23, 24, 25].map(pin => new Gpio(pin, 'out'));
let indexCount = 0;

const flowInterval = setInterval(() => {
  // Matikan semua LED terlebih dahulu
  leds.forEach(led => led.writeSync(0));

  // Nyalakan LED pada indeks saat ini
  leds[indexCount].writeSync(1);

  indexCount++;
  if (indexCount >= leds.length) {
    indexCount = 0;
  }
}, 100);
```

### code snipet 3

**Aliran LED Bolak-Balik (Ping-Pong Effect)** Membuat cahaya mengalir dari kiri ke kanan, kemudian memantul kembali dari kanan ke kiri secara terus-menerus.

```javascript
const Gpio = require('onoff').Gpio;
const leds = [4, 17, 27, 22, 18, 23, 24, 25].map(pin => new Gpio(pin, 'out'));
let indexCount = 0;
let dir = 'up';

const flowInterval = setInterval(() => {
  leds.forEach(led => led.writeSync(0));

  if (indexCount === 0) dir = 'up';
  if (indexCount >= leds.length - 1) dir = 'down';

  leds[indexCount].writeSync(1);

  if (dir === 'up') {
    indexCount++;
  } else {
    indexCount--;
  }
}, 100);
```

### code snipet 4

**Menyalakan LED Secara Berurutan Lalu Mematikan (Fill & Clear)** Efek di mana LED menyala satu per satu hingga semuanya menyala, kemudian dimatikan satu per satu.

```javascript
const Gpio = require('onoff').Gpio;
const leds = [4, 17, 27, 22, 18, 23, 24, 25].map(pin => new Gpio(pin, 'out'));
let indexCount = 0;
let state = 1; // 1 = menyalakan, 0 = mematikan

const fillInterval = setInterval(() => {
  leds[indexCount].writeSync(state);
  indexCount++;

  if (indexCount >= leds.length) {
    indexCount = 0;
    state = state === 1 ? 0 : 1;
  }
}, 150);
```

### code snipet 5

**Fungsi Pembersihan (Cleanup / Unexport)** Menghentikan interval aliran cahaya, mematikan seluruh LED, dan melepaskan pin GPIO saat program dihentikan secara manual (`Ctrl+C`).

```javascript
function unexportOnClose() {
  clearInterval(flowInterval);
  leds.forEach(currentValue => {
    currentValue.writeSync(0);
    currentValue.unexport();
  });
  process.exit(0);
}

process.on('SIGINT', unexportOnClose);
```

## Security and Privacy

Meskipun proyek *Flowing LEDs* bersifat lokal dan tidak memproses data pribadi pengguna secara langsung, aspek keamanan perangkat keras dan sistem tetap perlu diperhatikan:

* **Keamanan Listrik & Pin GPIO**: Pin GPIO Raspberry Pi beroperasi pada level logika **3,3V** dan memiliki batas arus yang ketat. Penggunaan resistor pembatas arus wajib dilakukan agar LED tidak menarik arus berlebih yang dapat merusak pin GPIO atau SoC.
* **Hak Akses Perangkat Keras (Permissions)**: Mengakses antarmuka GPIO melalui `onoff` pada Linux dapat memerlukan keanggotaan grup `gpio` atau hak akses yang sesuai. Hindari menjalankan skrip pihak ketiga sebagai `root` tanpa audit kode untuk mencegah *privilege escalation*.
* **Isolasi Jaringan & Privasi**: Jika proyek ini kelak dihubungkan ke antarmuka web, MQTT, atau REST API untuk kontrol jarak jauh, pastikan autentikasi, enkripsi (TLS), dan pembatasan akses diterapkan agar perangkat IoT tidak terekspos ke jaringan publik.
* **Integritas Dependensi**: Verifikasi paket `onoff` dan dependensinya melalui *lockfile* (`package-lock.json`) serta audit keamanan (`npm audit`) untuk mengurangi risiko *supply-chain attack*.

## Technical Summary

Implementasi *Flowing LEDs* menggunakan arsitektur kontrol *event-driven* berbasis JavaScript di atas runtime Node.js:

* **Alur Kontrol**: Modul `onoff` membungkus akses GPIO Linux (`sysfs` pada kernel lama atau antarmuka karakter `gpiochip` / `libgpiod` pada kernel yang lebih baru, bergantung pada versi pustaka dan OS).
* **Penjadwalan Waktu**: Pola animasi diatur melalui *timer* `setInterval` (100 ms untuk aliran/ping-pong dan 150 ms untuk *fill & clear*). Karena `writeSync` bersifat sinkronus dan berjalan di *event loop* utama, jumlah pin yang kecil (8 LED) tetap responsif, namun untuk frekuensi tinggi atau *PWM* presisi tinggi disarankan memakai perangkat keras khusus.
* **Manajemen Siklus Hidup**: Penanganan sinyal `SIGINT` memastikan *interval* dihentikan, status pin dikembalikan ke `0`, dan *handle* GPIO dilepas (`unexport()`) sehingga tidak menyisakan pin dalam kondisi menggantung (*dangling state*).

## Spesifications

* **Mikrokomputer Target**: Raspberry Pi (header 40-pin, penomoran BCM).
* **Pin GPIO Digunakan**: BCM `4, 17, 27, 22, 18, 23, 24, 25` (8 kanal *output* digital).
* **Tegangan Logika I/O**: 3,3V DC (bukan 5V toleran).
* **Komponen Pendukung**: 8x LED, 8x resistor pembatas arus (330 Ohm - 1 kOhm), kabel *jumper*, *breadboard*, jalur GND.
* **Bahasa & Runtime**: JavaScript (Node.js).
* **Pustaka Utama**: `onoff` (kelas `Gpio`).
* **Interval Pola Contoh**: 100 ms (aliran searah & *ping-pong*), 150 ms (*fill & clear*).

## Compability

Berikut adalah tabel kompatibilitas teknologi *Raspberry Pi Flowing LEDs* berbasis Node.js (`onoff`) dengan ekosistem perangkat keras dan perangkat lunak lainnya:

| Teknologi / Komponen | Status Kompatibilitas | Keterangan |
| :--- | :--- | :--- |
| **Raspberry Pi OS (Debian/Linux)** | Kompatibel | Mendukung antarmuka sysfs / libgpiod pada sistem operasi berbasis Linux. |
| **Raspberry Pi Model 3 / 4 / Zero W** | Kompatibel | Menggunakan pin header 40-pin standar (penomoran BCM). |
| **Raspberry Pi 5** | Terbatas | Membutuhkan pustaka alternatif berbasis `libgpiod` terbaru atau *wrapper* karena perubahan chip I/O RP1. |
| **Node.js (v14 - v20 LTS)** | Kompatibel | Berjalan optimal dengan modul npm `onoff`. |
| **Python (`RPi.GPIO` / `gpiozero`)** | Alternatif | Konsep rangkaian sama, namun sintaks kontrol ditulis dalam bahasa Python. |
| **Windows / macOS** | Tidak Kompatibel | Tidak memiliki akses langsung ke pin GPIO fisik Raspberry Pi. |

## Reference

- W3Schools. (n.d.). *Node.js Raspberry Pi Flowing LEDs*. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_raspberrypi_flowing_leds.asp
- Node.js Foundation. (n.d.). *Timers: setInterval & setTimeout*. Node.js Documentation. https://nodejs.org/api/timers.html
date: 2026-12-28T22:20:00+07:00
title: "Raspberry Pi Flowing LEDs dengan Node.js dan onoff"
group: "Raspberry Pi"
sorts: 33
terms: "programing"
owner: Muhamad Rayhan Athallah
description: "Dokumentasi implementasi efek lampu LED mengalir (Flowing LEDs) pada Raspberry Pi menggunakan Node.js dan pustaka onoff."
---

## General

*Flowing LEDs* (LED mengalir) adalah proyek dasar elektronika dan *Internet of Things* (IoT) pada Raspberry Pi yang menghasilkan efek cahaya menyala dan mati secara berurutan di sepanjang deretan lampu LED, menciptakan ilusi gerakan atau aliran cahaya. Dalam dokumentasi ini, kontrol perangkat keras dilakukan menggunakan Node.js dengan bantuan modul `onoff` untuk mengakses pin GPIO (*General Purpose Input/Output*) pada Raspberry Pi.

Setiap LED dihubungkan ke pin GPIO yang berbeda (menggunakan penomoran BCM) melalui resistor pembatas arus (sekitar 330 Ohm hingga 1 kOhm) ke jalur *Ground* (GND). Skrip program akan menginisialisasi semua pin sebagai *output*, lalu menggunakan fungsi *interval* atau *timeout* untuk menyalakan dan mematikan setiap LED secara bergantian dalam pola tertentu, seperti mengalir ke satu arah atau bolak-balik (*ping-pong*).

## Attribute

Berikut adalah atribut, modul, dan properti utama yang digunakan dalam implementasi *Flowing LEDs* berbasis Node.js (`onoff`) pada Raspberry Pi:

* **`require('onoff').Gpio`**: Konstruktor utama dari paket `onoff` untuk membuat objek kontrol pin GPIO.
* **`new Gpio(pin, direction)`**: Menginisialisasi pin GPIO berdasarkan nomor BCM (contoh: `4`, `17`, `27`, `22`, `18`, `23`, `24`, `25`) dengan arah `'out'` (*output*).
* **`writeSync(value)`**: Metode sinkronus untuk mengatur status logika pin (`1` untuk menyalakan LED / HIGH, `0` untuk mematikan LED / LOW).
* **`unexport()`**: Metode untuk melepaskan sumber daya pin GPIO dari sistem operasi agar dapat digunakan kembali oleh proses lain.
* **`setInterval(callback, delay)`**: Fungsi bawaan JavaScript untuk menjalankan blok kode secara berulang dalam rentang waktu tertentu (dalam milidetik).
* **`setTimeout(callback, delay)`**: Fungsi bawaan JavaScript untuk menunda eksekusi suatu fungsi setelah waktu tertentu (digunakan untuk durasi aliran atau pembersihan).
* **`clearInterval(intervalId)`**: Menghentikan pengulangan yang dijalankan oleh `setInterval`.
* **`process.on('SIGINT', callback)`**: *Event listener* untuk menangani interupsi terminasi program (seperti menekan `Ctrl+C`) agar LED dimatikan dengan aman.

## Example

Berikut adalah lima contoh potongan kode (*code snippet*) untuk mengimplementasikan berbagai pola *Flowing LEDs* menggunakan 8 buah LED pada pin GPIO Raspberry Pi (BCM: `4, 17, 27, 22, 18, 23, 24, 25`).

### code snipet 1

**Inisialisasi Array Objek GPIO LED** Menyiapkan beberapa pin GPIO sekaligus ke dalam satu array agar mudah dikendalikan dalam perulangan.

```javascript
const Gpio = require('onoff').Gpio;

const LED04 = new Gpio(4, 'out');
const LED17 = new Gpio(17, 'out');
const LED27 = new Gpio(27, 'out');
const LED22 = new Gpio(22, 'out');
const LED18 = new Gpio(18, 'out');
const LED23 = new Gpio(23, 'out');
const LED24 = new Gpio(24, 'out');
const LED25 = new Gpio(25, 'out');

const leds = [LED04, LED17, LED27, LED22, LED18, LED23, LED24, LED25];
```

### code snipet 2

**Aliran LED Satu Arah Berurutan** Menyalakan setiap LED secara bergantian dari indeks pertama ke indeks terakhir, lalu kembali lagi ke awal dengan jeda waktu 100 ms.

```javascript
const Gpio = require('onoff').Gpio;
const leds = [4, 17, 27, 22, 18, 23, 24, 25].map(pin => new Gpio(pin, 'out'));
let indexCount = 0;

const flowInterval = setInterval(() => {
  // Matikan semua LED terlebih dahulu
  leds.forEach(led => led.writeSync(0));

  // Nyalakan LED pada indeks saat ini
  leds[indexCount].writeSync(1);

  indexCount++;
  if (indexCount >= leds.length) {
    indexCount = 0;
  }
}, 100);
```

### code snipet 3

**Aliran LED Bolak-Balik (Ping-Pong Effect)** Membuat cahaya mengalir dari kiri ke kanan, kemudian memantul kembali dari kanan ke kiri secara terus-menerus.

```javascript
const Gpio = require('onoff').Gpio;
const leds = [4, 17, 27, 22, 18, 23, 24, 25].map(pin => new Gpio(pin, 'out'));
let indexCount = 0;
let dir = 'up';

const flowInterval = setInterval(() => {
  leds.forEach(led => led.writeSync(0));

  if (indexCount === 0) dir = 'up';
  if (indexCount >= leds.length - 1) dir = 'down';

  leds[indexCount].writeSync(1);

  if (dir === 'up') {
    indexCount++;
  } else {
    indexCount--;
  }
}, 100);
```

### code snipet 4

**Menyalakan LED Secara Berurutan Lalu Mematikan (Fill & Clear)** Efek di mana LED menyala satu per satu hingga semuanya menyala, kemudian dimatikan satu per satu.

```javascript
const Gpio = require('onoff').Gpio;
const leds = [4, 17, 27, 22, 18, 23, 24, 25].map(pin => new Gpio(pin, 'out'));
let indexCount = 0;
let state = 1; // 1 = menyalakan, 0 = mematikan

const fillInterval = setInterval(() => {
  leds[indexCount].writeSync(state);
  indexCount++;

  if (indexCount >= leds.length) {
    indexCount = 0;
    state = state === 1 ? 0 : 1;
  }
}, 150);
```

### code snipet 5

**Fungsi Pembersihan (Cleanup / Unexport)** Menghentikan interval aliran cahaya, mematikan seluruh LED, dan melepaskan pin GPIO saat program dihentikan secara manual (`Ctrl+C`).

```javascript
function unexportOnClose() {
  clearInterval(flowInterval);
  leds.forEach(currentValue => {
    currentValue.writeSync(0);
    currentValue.unexport();
  });
  process.exit(0);
}

process.on('SIGINT', unexportOnClose);
```

## Compability

Berikut adalah tabel kompatibilitas teknologi *Raspberry Pi Flowing LEDs* berbasis Node.js (`onoff`) dengan ekosistem perangkat keras dan perangkat lunak lainnya:

| Teknologi / Komponen | Status Kompatibilitas | Keterangan |
| :--- | :--- | :--- |
| **Raspberry Pi OS (Debian/Linux)** | Kompatibel | Mendukung antarmuka sysfs / libgpiod pada sistem operasi berbasis Linux. |
| **Raspberry Pi Model 3 / 4 / Zero W** | Kompatibel | Menggunakan pin header 40-pin standar (penomoran BCM). |
| **Raspberry Pi 5** | Terbatas | Membutuhkan pustaka alternatif berbasis `libgpiod` terbaru atau *wrapper* karena perubahan chip I/O RP1. |
| **Node.js (v14 - v20 LTS)** | Kompatibel | Berjalan optimal dengan modul npm `onoff`. |
| **Python (`RPi.GPIO` / `gpiozero`)** | Alternatif | Konsep rangkaian sama, namun sintaks kontrol ditulis dalam bahasa Python. |
| **Windows / macOS** | Tidak Kompatibel | Tidak memiliki akses langsung ke pin GPIO fisik Raspberry Pi. |

## Reference

* W3Schools. (n.d.). *Node.js Raspberry Pi Flowing LEDs*. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_raspberrypi_flowing_leds.asp
