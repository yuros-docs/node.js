---
date: 2026-12-28T20:43:00+07:00
title: "Raspberry Pi LED & Pushbutton"
group: "Raspberry Pi"
sorts: 33
terms: "programing"
owner: Muhamad Rayhan Athallah
description: "Dokumentasi dasar pengendalian komponen output LED dan input Pushbutton pada Raspberry Pi menggunakan antarmuka GPIO dan bahasa pemrograman Python."
---

## General
Pengendalian **LED** (*Light Emitting Diode*) dan **Pushbutton** merupakan dasar utama dalam pemrograman antarmuka perangkat keras (*hardware interfacing*) menggunakan Raspberry Pi. Komunikasi antara perangkat lunak dan kedua komponen elektronik ini dilakukan melalui pin **GPIO** (*General Purpose Input/Output*) yang tersedia pada papan Raspberry Pi.

LED berfungsi sebagai perangkat *output* digital yang dapat dinyalakan (*HIGH* / 3.3V) atau dimatikan (*LOW* / 0V) berdasarkan logika program. Sementara itu, Pushbutton berfungsi sebagai perangkat *input* digital yang mengubah kondisi tegangan listrik ketika ditekan. Dengan memanfaatkan pustaka Python seperti `RPi.GPIO` atau `gpiozero`, pengembang dapat membaca status tombol untuk memicu aksi tertentu, seperti menyalakan, mematikan, atau mengubah pola kedipan LED secara interaktif.

## Attribute
Berikut adalah atribut dan parameter utama yang sering digunakan dalam pemrograman LED dan Pushbutton pada Raspberry Pi (berdasarkan standar pustaka `RPi.GPIO` dan `gpiozero`):

- **`GPIO.setmode(mode)`**: Menentukan sistem penomoran pin yang digunakan, yaitu `GPIO.BCM` (berdasarkan nomor *chip* Broadcom) atau `GPIO.BOARD` (berdasarkan urutan fisik pin pada *header*).
- **`GPIO.setup(channel, state, pull_up_down)`**: Mengatur mode pin apakah sebagai keluaran (`GPIO.OUT`) untuk LED atau masukan (`GPIO.IN`) untuk Pushbutton. Parameter `pull_up_down` dapat diisi `GPIO.PUD_UP` atau `GPIO.PUD_DOWN` untuk memanfaatkan resistor internal.
- **`GPIO.output(channel, value)`**: Mengirim sinyal digital ke pin *output* (`GPIO.HIGH` / `1` / `True` untuk menyalakan LED, atau `GPIO.LOW` / `0` / `False` untuk mematikannya).
- **`GPIO.input(channel)`**: Membaca nilai tegangan logika saat ini dari pin *input* (mengembalikan `True`/`1` jika *HIGH* dan `False`/`0` jika *LOW*).
- **`GPIO.cleanup()`**: Mengatur ulang seluruh saluran pin GPIO yang telah digunakan kembali ke status *default* aman (*input*) setelah program selesai dieksekusi.
- **`bouncetime`**: Parameter opsional (dalam milidetik) pada *event detection* untuk mencegah pembacaan ganda akibat getaran mekanis (*switch bouncing*) saat Pushbutton ditekan.

## Example

Berikut adalah contoh kode implementasi dasar dalam bahasa Python untuk mengendalikan LED dan membaca input Pushbutton pada Raspberry Pi:

### code snipet 1
Menyalakan dan mematikan LED secara berkala (*blink*) menggunakan `RPi.GPIO`:

```python
import RPi.GPIO as GPIO
import time

LED_PIN = 18

GPIO.setmode(GPIO.BCM)
GPIO.setup(LED_PIN, GPIO.OUT)

try:
    while True:
        GPIO.output(LED_PIN, GPIO.HIGH)  # LED menyala
        time.sleep(1)
        GPIO.output(LED_PIN, GPIO.LOW)   # LED mati
        time.sleep(1)
except KeyboardInterrupt:
    GPIO.cleanup()
```

### code snipet 2
Membaca status Pushbutton menggunakan resistor *pull-up* internal:

```python
import RPi.GPIO as GPIO
import time

BUTTON_PIN = 17

GPIO.setmode(GPIO.BCM)
GPIO.setup(BUTTON_PIN, GPIO.IN, pull_up_down=GPIO.PUD_UP)

try:
    while True:
        if GPIO.input(BUTTON_PIN) == GPIO.LOW:
            print("Tombol sedang ditekan!")
        time.sleep(0.1)
except KeyboardInterrupt:
    GPIO.cleanup()
```

### code snipet 3
Mengontrol LED menggunakan Pushbutton (LED menyala hanya saat tombol ditahan):

```python
import RPi.GPIO as GPIO

LED_PIN = 18
BUTTON_PIN = 17

GPIO.setmode(GPIO.BCM)
GPIO.setup(LED_PIN, GPIO.OUT)
GPIO.setup(BUTTON_PIN, GPIO.IN, pull_up_down=GPIO.PUD_UP)

try:
    while True:
        button_state = GPIO.input(BUTTON_PIN)
        if button_state == GPIO.LOW:
            GPIO.output(LED_PIN, GPIO.HIGH)
        else:
            GPIO.output(LED_PIN, GPIO.LOW)
except KeyboardInterrupt:
    GPIO.cleanup()
```

### code snipet 4
Membuat saklar *toggle* (tekan sekali untuk menyalakan, tekan lagi untuk mematikan) dengan fitur *debounce*:

```python
import RPi.GPIO as GPIO

LED_PIN = 18
BUTTON_PIN = 17
led_state = False

GPIO.setmode(GPIO.BCM)
GPIO.setup(LED_PIN, GPIO.OUT)
GPIO.setup(BUTTON_PIN, GPIO.IN, pull_up_down=GPIO.PUD_UP)

def toggle_led(channel):
    global led_state
    led_state = not led_state
    GPIO.output(LED_PIN, led_state)

GPIO.add_event_detect(BUTTON_PIN, GPIO.FALLING, callback=toggle_led, bouncetime=300)

try:
    input("Tekan Enter untuk keluar...\n")
finally:
    GPIO.cleanup()
```

### code snipet 5
Alternatif kode ringkas mengendalikan LED dan Pushbutton menggunakan pustaka modern `gpiozero`:

```python
from gpiozero import LED, Button
from signal import pause

led = LED(18)
button = Button(17)

button.when_pressed = led.on
button.when_released = led.off

pause()
```

## Compability

| Teknologi / Komponen | Status Kompatibilitas | Keterangan |
| :--- | :--- | :--- |
| Raspberry Pi OS (32-bit / 64-bit) | Kompatibel | Mendukung pustaka `RPi.GPIO` dan `gpiozero` secara *native*. |
| Raspberry Pi 3 / 4 / 5 / Zero | Kompatibel | Menggunakan standar *header* 40-pin GPIO 3.3V (pada Pi 5 disarankan menggunakan `gpiozero` atau `lgpio`). |
| Python 3.x | Kompatibel | Bahasa pemrograman standar utama untuk mengakses pin GPIO. |
| Resistor 220Ω - 330Ω | Wajib (untuk LED) | Membatasi arus listrik agar LED dan pin GPIO tidak mengalami kerusakan akibat kelebihan beban. |
| Tegangan Logika 5V (seperti Arduino) | Tidak Langsung Kompatibel | Pin GPIO Raspberry Pi hanya mentoleransi 3.3V; membutuhkan *logic level shifter* atau pembagi tegangan jika dihubungkan ke perangkat 5V. |

## Reference
- W3Schools. (n.d.). *Raspberry Pi - Blinking LED & GPIO Tutorial*. Diakses dari https://www.w3schools.com/nodejs/nodejs_raspberrypi_blinking_led.asp
