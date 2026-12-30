# Node logging, monitoring, performance 

| Properti | Nilai |
| :--- | :--- |
| date | 2026-12-28 |
| title | Node logging, monitoring dan performance |
| group | 3C |
| sorts | 80,81,82 |
| terms | framework |
| owner | Sabrina Aulia Hafazah |
| description | Penjelasan node.js logging, monitoring, dan performance |

---

## General

**1.Node logging**

Logging adalah proses mencatat aktivitas yang terjadi di dalam aplikasi. Dalam node.js, logging digunakan untuk mengetahui apa yang sedang dilakukan aplikasi, menemukan kesalahan, dan memantau kondisi aplikasi, mencatat aktivatas penting aplikasi, dan mengumpulkan data mengenai penggunaan dan perilaku aplikasi.

**2.Node monitoring** 

memantau kondisi aplikasi node.js dilakukan dengan cara mengumpulkan dan memeriksa data angka serta catatan aktivitas untuk memahami cara kerja sistem. 3 pilar utama pemantauan sistemnya : data angka(metriks), catatan aktivitas(log), dan pelacakan alur(traces).

**3.Node performance** 

merupakan proses memeriksa dan menganalisi kinerja aplikasi untuk mengetahui penyebab lambatnya proses/penggunaan sumber daya yang berlebihan. Beberapa faktor yang dapat mempengaruhi kinerjanya adalah proses CPU yang terlalu berat, kebocoran memori(memory leak), proses input dan output yang lambat, dan penggunaan algoritma yang kurang efisien.

## Attribute

**1.Node logging** 

-console.log() - menampilkan pesan informasi pada console

-console.errror() - menampilkan pesan kesalahan

-console.wrn() - menampilkan pesan peringatan 

-console.debug() - menampilkan informasi untuk kebutuhan debugging

-console.tabel() - menampilkan data dalam bentuk tabel 

-console.time() - memulai perhitungan waktu 

-console.timeEnd() - mengakhiri perhitungan waktu 

-winston - library untuk mengelola pencatatan aktivitas aplikasi

-pino - library yang dirancang dengan penggunaan sumber daya ringan 

**2.Node monitoring** 

-metrics - ngukur kondisi dan aktivitas aplikasi menggunakan data numerik 

-logs - menyimpan catatan kejadian yang berlangsung di aplikasi

-traces - melacak proses permintaan yang melewati beberapa layanan

-prometheus - alat untuk mengumpulkan dan menyimpan data metriks 

**3.Node performance**

-console.time() dan console.timeEnd() - mengukur waktu eksekusi kode

-process.memoryUsage() - penggunaan memori 

-process.cpuUsage() - penggunaan CPU 

-process.uptime() - menampilkan lama waktu proses aplikasi berjalan 

-perf_hooks - modul bawaan node.js untuk melakukan pengukuran kinerja 

-PerformancesObserver - mengamati hasil pengukuran kinerja 

-CPU profiling - untuk mengetahui bagian kode yang menggunakan banyak waktu CPU 


## Example

Berikut contoh node logging, monitoring, dan performances 

###  code snipet 1 -- Basic logging dengan console 

 // Basic logging

        console.log('Info message');

        console.error('Error message');

        console.warn('Warning message');

        console.debug('Debug message');

        // Log objects

        const user = { id: 1, name: 'John', roles: ['admin', 'user'] };

        console.log('User object:', user);

        // Table output for arrays or objects

        console.table([
 
          { name: 'John', age: 30, role: 'admin' },
 
          { name: 'Jane', age: 25, role: 'user' },
 
          { name: 'Bob', age: 40, role: 'guest' }
        
        ]);

       // Timing operations

        console.time('operation');

        // Perform some operations...

        for (let i = 0; i < 1000000; i++) {
  
          // Do something

        }

        console.timeEnd('operation'); // Outputs: operation: 4.269ms

        // Grouping related logs

        console.group('User Processing');

        console.log('Loading user data...');

        console.log('Validating user...');

        console.log('Updating user profile...');

        console.groupEnd();

        // Stack trace

        console.trace('Trace message');

###  code snipet 2 -- struktur logging menggunakan pino 

    const pino = require('pino');

   // Create a logger

  const logger = pino({
  
    level: 'info',
  
    timestamp: pino.stdTimeFunctions.isoTime,
  
    base: { pid: process.pid, hostname: require('os').hostname() }

 });

   // Usage

   logger.info('Application started');

   logger.info({ user: 'john' }, 'User logged in');

   logger.error({ err: new Error('Connection failed') }, 'Database connection error');

###  code snipet 3 --- monitoring pengumpulan metrik aplikasi menggunakan prometheus client 

node.js menggunakan prometheus client untuk mengumpulkan metrik aplikasi, contohnya di bawah ini : 

      const express = require('express');

      const client = require('prom-client');


      // Create a Registry to register the metrics

      const register = new client.Registry();


      // Add a default label which is added to all metrics

      register.setDefaultLabels({
  
      app: 'nodejs-monitoring-demo'

    });


    // Enable collection of default metrics

    client.collectDefaultMetrics({ register });

    // Create a custom metric

    const httpRequestDurationMicroseconds = new client.Histogram({
 
      name: 'http_request_duration_seconds',
  
      help: 'Duration of HTTP requests in seconds',
 
      labelNames: ['method', 'route', 'code'],
  
      buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10] // buckets for response time

    });

    const app = express();

    // Custom middleware to track request duration
    
    app.use((req, res, next) => {
      
      const end = httpRequestDurationMicroseconds.startTimer();
      
      res.on('finish', () => {
        
        end({ method: req.method, route: req.path, code: res.statusCode });
  
    });

      });
      
      next();

    });

    // Expose metrics endpoint

    app.get('/metrics', async (req, res) => {
  
      res.set('Content-Type', register.contentType);
  
      res.end(await register.metrics());
  
    });

    // Example route

    app.get('/', (req, res) => {
  
      res.send('Hello, Observability!');

    });

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
  
        console.log(`Server running on port ${PORT}`);

    });

###  code snipet 4 --- mengukur waktu eksekuis menggunakan console.time() dan console.timeEnd() 

   // Measure execution time

   console.time('operation');

   // Some operation to measure

   const array = Array(1000000).fill().map((_, i) => i);

   array.sort((a, b) => b - a);

   console.timeEnd('operation');

   // Output: operation: 123.45ms

###  code snipet 5 --- mengukur kinerja menggunakan performance hooks 

   const { performance, PerformanceObserver } = require('perf_hooks');

   // Create a performance observer

  const obs = new PerformanceObserver((items) => {
 
    items.getEntries().forEach((entry) => {
   
      console.log(`${entry.name}: ${entry.duration.toFixed(2)}ms`);

    });

  });

   // Subscribe to performance events

   obs.observe({ entryTypes: ['measure'] });


  // Mark the beginning of an operation

  performance.mark('start');

  // Simulate some work

  const data = [];

  for (let i = 0; i < 1000000; i++) {
  
    data.push(i * i);
 }

  // Mark the end and measure

  performance.mark('end');

  performance.measure('Data processing time', 'start', 'end');

  // Clean up marks

  performance.clearMarks();

## Security and Privacy

Keamanan dan privasi perlu diperhatikan ketika melakukan logging dan monitoring karena data yang dicatat bisa berisi informasi penting dari aplikasi maupun pengguna.

-jangan mencatat kata sandi, token, token API key, dan informasi autentikasi lainnya ke dalam log 

-jangan menyimpang informasi pribadi pengguna tanpa perlindungan yang sesuai 

-batasi akses terhadap file log agar tidak dapat dibaca oleh pihak lain


## Technical Summary

**1.logging**, digunakan untuk mencatat aktivitas aplikasi, node.js menyediakan objek console untuk pencatatan, winston dan pino bisa digunakan untuk pengelolaan log yang lebih terstruktur 

**2.monitoring**, digunakan untuk mengetahui kondisi aplikasi melalui tiga jenis data : metrics, logs, dan traces pengumpulan data tersebut dibantu menggunakan promentheus 

**3.performance** 

digunakan untuk menganalisis kinerja aplikasi, node.js menyediakan cara bawaan seperti process.memoryUsage(), process.cpuUsage() dan modul perf_hooks untuk mengukur penggunaan sumber daya dan waktu eksekusi program. 


## Spesifications

spesifikasi teknologi yang dipakai 

-runtime -- node.js

-bahasa pemrograman -- javaScript

-logging bawaan -- console API

-perfomance analysis -- perf_hooks

-library logging -- winston dan pino 

-process statistics -- process.memoryUsage(), process.cpuUsage(), process.uptime()

## Compability

| Teknologi | Keterangan |
| :--- | :--- |
| Console API | Dapat digunakan secara langsung tanpa instalasi tambahan. |
| Winston | Memerlukan instalasi melalui NPM. |
| Pino | Memerlukan instalasi melalui NPM. |
| process | Merupakan objek global bawaan Node.js. |
| perf_hooks | Merupakan modul bawaan Node.js. |
| Prometheus Client | Memerlukan library prom-client dan dapat diintegrasikan dengan aplikasi Express. |

## Reference

list of reference for documentation compilation, Use APA Style of citation

- W3Schools. (n.d.). Node.js logging. https://www.w3schools.com/nodejs/nodejs_logging.asp

- W3Schools. (n.d.). Node.js monitoring & observability. https://www.w3schools.com/nodejs/nodejs_monitoring_observability.asp

- W3Schools. (n.d.). Node.js performance diagnostics. https://www.w3schools.com/nodejs/nodejs_performance.asp
