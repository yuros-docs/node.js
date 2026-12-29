---
tanggal: 26 Desember 2026
judul: NODE JS CI/CD
kelompok: ""
jenis: 4
ketentuan: pemograman
pemilik: Raisha Robiatus Sholihah
keterangan: Penjelasan NODE JS CI/CD beserta contoh kode
---

#### General ####
CI/CD (*Continuous Integration*, *Continuous Delivery*, dan *Continuous Deployment*) adalah pendekatan otomatisasi dari pengujian hingga peluncuran aplikasi—serupa *ban berjalan* di pabrik yang memeriksa kode di tiap tahapan sebelum diteruskan.

*Continuous Integration* (CI) menjalankan *build* dan pengujian otomatis setiap ada *push* atau *pull request*; *Continuous Delivery* menjaga kode selalu siap rilis dengan persetujuan manual ke *production*; sedangkan *Continuous Deployment* merilis perubahan yang lolos uji ke *production* secara otomatis.

#### Attribute ####
- **Topik:** Node.js Continuous Integration (CI) dan Continuous Deployment (CD)
- **Format Dokumen:** Markdown (`.md`)
- **Bahasa:** Bahasa Indonesia
- **Alat / Teknologi Terkait:** GitHub Actions, GitLab CI/CD, Jenkins, CircleCI, Travis CI, Docker, Docker Compose

#### Example ####
Contoh konfigurasi *workflow* GitHub Actions dan *Dockerfile* untuk proyek Node.js.

##### code snipet 1 #####
```
yaml
name: CI Dasar
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '24'
      - run: npm ci
      - run: npm test
```

##### code snipet 2 #####
```
name: CI Matrix
Copy path
on:
Copy path
0: pull_request
Copy path
jobs:
Copy path
test:
Copy path
runs-on: ubuntu-latest
Copy path
strategy:1 key
Copy path
steps:4 items
Copy path
```

##### code snipet 3 #####
```
name: Lint
Copy path
on:
Copy path
0: push
Copy path
jobs:
Copy path
lint:
Copy path
runs-on: ubuntu-latest
Copy path
steps:4 items
Copy path
```

##### code snipet 4 #####
```
name: CI dan Deploy
Copy path
on:
Copy path
push:
Copy path
branches:1 item
Copy path
jobs:
Copy path
test:
Copy path
runs-on: ubuntu-latest
Copy path
steps:3 items
Copy path
deploy:
Copy path
needs: test
Copy path
runs-on: ubuntu-latest
Copy path
steps:1 item
Copy path
```

##### code snipet 5 #####
```
FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "app.js"]
```
#### Security and Privacy ####
* Simpan kredensial deployment, token, dan password pada fitur secrets platform CI/CD, bukan menuliskannya langsung di berkas workflow YAML atau Dockerfile.
* Jalankan audit keamanan dependensi secara berkala menggunakan npm audit untuk mendeteksi kerentanan paket.
* Pada container Docker, gunakan pengguna non-root (USER node) dan multi-stage build agar artefak build dan hak akses tetap terjaga.
* Batasi pemicu job deploy (misalnya dengan needs: test dan kondisi branch main) agar perubahan yang gagal diuji tidak terkirim ke lingkungan target.

#### Technical Summary ####
* Alur lingkungan umumnya bergerak dari Development -> Testing -> Staging -> Production.
* npm ci memasang dependensi secara bersih dan deterministik berdasarkan package-lock.json, sehingga ideal untuk pipeline CI/CD dan build Docker.
* Strategy matrix pada GitHub Actions memungkinkan pengujian lintas beberapa versi Node.js sekaligus, sedangkan cache: 'npm' mempercepat pengunduhan paket.
* Docker mengemas aplikasi dan dependensinya ke dalam container yang seragam, sementara Docker Compose mempermudah pengembangan lokal dengan volume sinkronisasi kode (volumes) dan pemetaan port (ports).

#### Spesifications ####
* Lokasi Workflow GitHub Actions: .github/workflows/*.yml
* Aksi Umum: actions/checkout@v4, actions/setup-node@v4
* Perintah Dependensi & Uji: npm ci, npm test, npm run lint, npm audit
* Konfigurasi Container: FROM, WORKDIR, COPY, RUN, EXPOSE, CMD, serta services, build, ports, volumes, environment, command pada Docker Compose

#### Compability ####

|Teknologi / Platform|Tingkat Kompatibilitas|Catatan Integrasi|
|--------------------|----------------------|-----------------|
|GitHub Actions|Tinggi|Konfigurasi YAML di .github/workflows/ dengan runner seperti ubuntu-latest|
|Docker & Docker Compose|Tinggi|Menstandarkan lingkungan runtime Node.js dan layanan pendukung di lokal maupun server|
|npm (npm ci / npm test)|Tinggi|Membutuhkan package.json dan package-lock.json yang konsisten|
|GitLab CI/CD, Jenkins, CircleCI, Travis CI|Tinggi|Alternatif platform CI/CD dengan konsep pipeline, stage, dan secrets serupa|

#### Reference ####
W3Schools. (t.t.). Node.js CI/CD. Diakses 26 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_ci_cd.asp
