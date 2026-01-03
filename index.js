function tampilMateri(pertemuan) {
    let isi = document.getElementById("isiMateri");
    isi.style.textAlign = "justify";

    if (pertemuan === 1) {
        isi.innerHTML = `
            <h3>KONSEP DASAR SISTEM, INFORMASI MANAJEMEN DAN SISTEM INFORMASI MANAJEMEN (SIM)</h3>
            <p>Konsep dasar sistem merupakan fondasi utama untuk memahami Sistem Informasi Manajemen (SIM). Secara esensial, sistem didefinisikan sebagai sekumpulan komponen yang saling berinteraksi dan bekerja sama untuk mencapai suatu tujuan bersama. Dalam konteks ini, sebuah sistem memiliki karakteristik seperti masukan (input), proses, keluaran (output), umpan balik (feedback), dan batasan (boundary). Pemahaman ini penting karena segala hal—mulai dari organisasi bisnis hingga proses biologis—dapat dianalisis sebagai sebuah sistem. Dengan memandang suatu entitas sebagai sistem, kita dapat mengidentifikasi bagaimana bagian-bagian yang berbeda saling bergantung dan berkontribusi pada kinerja keseluruhan.</p> <br>

            <p>Informasi manajemen merujuk pada data yang telah diolah dan diberi konteks sehingga menjadi relevan, akurat, dan tepat waktu untuk mendukung pengambilan keputusan oleh berbagai tingkatan manajemen dalam organisasi. Berbeda dengan data mentah, informasi manajemen memiliki nilai strategis karena dapat mengurangi ketidakpastian, memberikan gambaran kinerja, dan membantu dalam perencanaan, pengorganisasian, pengarahan, dan pengendalian sumber daya organisasi. Kualitas informasi sangat ditentukan oleh faktor seperti ketepatan, kemutakhiran, relevansi, dan kejelasan, yang semuanya diperlukan agar informasi dapat menjadi alat yang efektif bagi manajer.</p> <br>

            <p>Sistem Informasi Manajemen (SIM) adalah sintesis dari kedua konsep di atas. SIM dapat didefinisikan sebagai suatu sistem terintegrasi yang dirancang untuk menyediakan informasi yang dibutuhkan oleh berbagai level manajemen (operasional, taktis, dan strategis) guna mendukung operasi, analisis, dan pengambilan keputusan dalam organisasi. SIM menggabungkan teknologi informasi, prosedur, data, dan sumber daya manusia untuk mengumpulkan, memproses, menyimpan, dan mendistribusikan informasi. Secara fungsional, SIM sering mencakup subsistem seperti sistem akuntansi, sistem manajemen sumber daya manusia, atau sistem pendukung keputusan. Tujuan utamanya adalah meningkatkan efisiensi operasional, memberikan keunggulan kompetitif, dan membantu organisasi mencapai tujuannya melalui pemanfaatan informasi yang efektif. Dengan demikian, SIM bukan sekadar perangkat lunak atau teknologi, melainkan sebuah kerangka kerja menyeluruh yang memandang informasi sebagai aset strategis yang harus dikelola secara sistematis.</p>
        `;
    } 
    else if (pertemuan === 2) {
        isi.innerHTML = `
            <h3>GAMBARAN UMUM SISTEM INFORMASI MANAJEMEN</h3>
            <p>Secara umum, organisasi yang berkembang membutuhkan manajemen dalam beberapa hal, termasuk manajemen strategis, manajemen sumber daya manusia, manufaktur, pemasaran dan jenis manajemen lainnya. Oleh karena itu, definisi manajemen yang paling spesifik adalah ilmu tentang detail, pengorganisasian, memimpin dan mengelola usaha organisasi dan penggunaan sumber daya organisasi untuk mencapai tujuan yang telah ditetapkan.</p>

            <p>Secara umum ada tiga tingkatan manajemen dalam sebuah organisasi, yaitu manajemen atas, manajemen menengah dan manajemen bawah. Tiga tingkat utama manajemen membentuk hierarki yang diatur dalam urutan kepentingannya dalam organisasi. Manajemen atas (Eksekutif) adalah tingkatan yang bertanggung jawab atas keseluruhan kinerja manajemen organisasi. Mereka memegang posisi ini seperti CEO, CIO, Vice President, dan lain-lain. Para manager pada level manajemen tertinggi memiliki wewenang, otoritas terbesar di dalam pengelolaan lembaga atau bisnis mereka. Manajemen menengah adalah manager tempat para manager puncak bergantung. Mereka biasanya memegang posisi dengan jabatan ini, seperti manager umum, pabrik, manager regional dan manager departemen. Direktur interim ini bertanggung jawab untuk melaksanakan rencana dan kebijakan yang ditetapkan oleh administrasi publik dan memastikan koordinasi antar administrasi publik. Manager ini juga menjalankan fungsi tingkat tinggi di departemen atau unit bisnis mereka, seperti perencanaan, pengembangan kebijakan, penggalangan dana, dan administrasi departemen mereka. Lower management adalah kepala seksi atau mandor pada tingkat manajemen paling bawah. Manajemen bawah ini umumnya menempati posisi sebagai kepala departemen, kepala divisi, supervisor, pengawas.</p>
        `;
    } 
    else if (pertemuan === 3) {
        isi.innerHTML = `
            <h3>Pertemuan 3 – CSS Dasar</h3>
            <p>CSS digunakan untuk mengatur tampilan website.</p>
            <p>Membahas selector, warna, font, margin, dan padding.</p>
        `;
    } 
    else if (pertemuan === 4) {
        isi.innerHTML = `
            <h3>Pertemuan 4 – JavaScript Dasar</h3>
            <p>JavaScript digunakan untuk interaksi pada halaman web.</p>
            <p>Contoh: event klik, manipulasi elemen HTML.</p>
        `;
    } 
    else if (pertemuan === 5) {
        isi.innerHTML = `
            <h3>Pertemuan 5 – Struktur Website</h3>
            <p>Membahas struktur folder dan pemisahan file HTML, CSS, dan JS.</p>
        `;
    }
}
