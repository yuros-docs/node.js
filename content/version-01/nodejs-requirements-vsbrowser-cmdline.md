- - -
**Date:** 2026-12-27 

**Title:** Nodejs Reuirement, Vs Browser, Node Command Line

**Group:** 3C 

**Sorts:** 4 

**Terms:** Programming 

**Owner:** Aulia Hersyafira Harahap (1251170020) 

**Description:** Penjelasan singkat mengenai Node.JS Requirements, Node.js vs Browser, Node Command Line
- - -

### **General**
Node.js menjalankan JavaScript di luar browser dan dirancang untuk pengembangan sisi server (server-side), sedangkan browser dipakai untuk aplikasi sisi klien (client-side). Dokumentasi ini membahas tiga topik:
1. JavaScript Requirements: dasar JavaScript yang perlu dikuasai sebelum belajar Node.js.
2. Node.js vs Browser: perbedaan lingkungan dan kemampuan keduanya.
3. Command Line: cara menjalankan, mengatur, dan men-debug program Node.js lewat terminal.

### **Attribute**
| Fitur | Keterangan |
|---|---|
| Topik | JavaScript Requirements, Node.js vs Browser, Command Line
Bahasa	JavaScript |
| Lingkungan | Node.js (server-side) dan browser (client-side) |
| Module | CommonJS dan ES Modules | 
| Package manager | npm / yarn |
| Menjalankan file | node app.js |
| Mode interaktif | REPL (node) | 
| Cek versi | node -v |
| Debugging | node –inspect app.js |

### **Example:**
1. Variabel dan fungsi : 

let name = 'Node.js';
const version = 20;

function greet(user) {
  return `Hello, ${user}!`;
}

const add = (a, b) => a + b;

console.log(greet('Developer')); // Hello, Developer!
console.log(add(5, 3));          // 8

2. Promise dan async/await : 

const fetchData = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve('Promise resolved!'), 1000);
  });
};

async function getData() {
  const result = await fetchData();
  console.log(result);
}

getData();

3. Akses file (hanya di Node.js) : 

const fs = require('fs');

fs.readFile('myfile.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
// Di browser, akses file seperti ini tidak diizinkan demi keamanan.

4. Argumen command line: 

// args.js
console.log('All arguments:', process.argv);
console.log('First argument:', process.argv[2]);
console.log('Second argument:', process.argv[3]);

// Jalankan: node args.js hello world

5. Environment variabel 

// env.js
console.log('Environment:', process.env.NODE_ENV || 'development');
console.log('Custom variable:', process.env.MY_VARIABLE);

// Jalankan (macOS/Linux):
// NODE_ENV=production MY_VARIABLE=test node env.js

### **Security and Privacy**
Browser berjalan di dalam sandbox dengan akses terbatas, sedangkan Node.js memiliki akses penuh ke sistem file dan jaringan, sehingga sebaiknya hanya kode yang dipercaya yang dijalankan. Opsi --inspect=0.0.0.0:9229 perlu digunakan dengan hati-hati, terutama di server produksi, karena membuka debugging jarak jauh. Environment variable juga bisa berisi data sensitif, misalnya URL database, sehingga nilainya sebaiknya tidak ditampilkan di log. Untuk memeriksa kerentanan pada package, gunakan perintah npm audit.

### **Technical Summary**
Node.js menyediakan API untuk sistem file, jaringan, dan sistem operasi, sedangkan browser menyediakan DOM dan API antarmuka. Objek global di Node.js adalah global, sementara di browser adalah window atau self. Keduanya menggunakan event loop, tetapi Node.js memiliki API tambahan, misalnya untuk timer dan proses. Di Node.js, argumen program dibaca melalui process.argv dan environment variable melalui process.env. 

### **Specifications**
Node.js mendukung dua sistem module, yaitu CommonJS dan ES Modules, serta menggunakan npm atau yarn sebagai package manager. Debugger bawaannya menggunakan port 9229 dan dapat dihubungkan ke Chrome DevTools melalui chrome://inspect. Perintah Node.js dijalankan lewat terminal, yaitu Command Prompt, PowerShell, atau Windows Terminal di Windows, dan Terminal di macOS atau Linux. 

### **Compability**
| Fitur | Node.js | Browser | 
| --- | --- |---|
| Akses sistem file | ya | tidak |
| Jaringan TCP/UDP | ya | tidak |
| Akses DOM | tidak | ya |
| Objek global | global | window / self |
| Module | CommonJS/ESM | ESM/ <script> |
| Environment variabel | ya ( process.env ) | tidak |
| Keamanan | Akses penuh ke OS | *Sandbox* | 
| Pengelolaan package | npm/yarn | CDN / *bundler* |

### **Reference**

[W3Schools. (n.d.). *Node.js command line usage.*](https://www.w3schools.com/nodejs/nodejs_command_line.asp)

[W3Schools. (n.d.). *Node.js JavaScript requirements.*](https://www.w3schools.com/nodejs/nodejs_js_requirements.asp)

[W3Schools. (n.d.). *Node.js vs browser.*](https://www.w3schools.com/nodejs/nodejs_vs_browser.asp)
