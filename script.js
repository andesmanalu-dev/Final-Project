// =======================
// DATA PRODUK
// =======================
const products = [
    ["Arduino Uno R3", "Rp 150.000", "Arduino_Board.png", "https://tk.tokopedia.com/ZSupXCWwn/"],
    ["Breadboard", "Rp 10.000", "Breadboard.png", "https://tk.tokopedia.com/ZSupqbxGT/"],
    ["Kabel Jumper", "Rp 20.000", "Kabel_Jumper.png", "https://tk.tokopedia.com/ZSupb1qrc/"],
    ["LCD I2C", "Rp 20.000", "LCD.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"],
    ["DHT11", "Rp 20.000", "DHT11.jpg", "https://tk.tokopedia.com/ZSupXCWwn/"],
    ["HC-SR04", "Rp 20.000", "Ultrasonik.jpg", "https://tk.tokopedia.com/ZSupqbxGT/"],
    ["PIR", "Rp 20.000", "PIR.jpg", "https://tk.tokopedia.com/ZSupb1qrc/"],
    ["MQ-2", "Rp 20.000", "MQ2.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"],
    ["Touch Sensor", "Rp 20.000", "Sensor Sentuh.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"],
    ["LDR", "Rp 20.000", "LDR.png", "https://tk.tokopedia.com/ZSupqTRAv/"],
    ["Rain Sensor", "Rp 20.000", "Rain Sensor.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"]
];


// LOAD SAAT PAGE READY

document.addEventListener("DOMContentLoaded", function () {

    // ===== SET ACTIVE NAV LINK =====
    const currentPage = window.location.pathname.split('/').pop() || 'firstpage.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        // Ambil href dari link
        const href = link.getAttribute('href').split('/').pop();
        
        // Jika href cocok dengan halaman saat ini, tambah class active
        if (href === currentPage || (currentPage === '' && href === 'firstpage.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Menampilkkan PRODUK 
    const container = document.getElementById("productContainer");

    if (container) {
        for (let i = 0; i < products.length; i++) {
            container.innerHTML += `
                <div class="product">
                    <img src="${products[i][2]}" alt="${products[i][0]}">
                    <h3>${products[i][0]}</h3>
                    <p>${products[i][1]}</p>
                    <a href="${products[i][3]}" target="_blank">Beli Sekarang</a>
                </div>
            `;
        }
    }


    // Menampilkan CONTACT FORM 

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const nama = document.getElementById("nama").value.trim();
            const email = document.getElementById("email").value.trim();
            const subjek = document.getElementById("subjek").value;
            const pesan = document.getElementById("pesan").value.trim();

            // Validasi kosong
            if (nama === "" || email === "" || subjek === "" || pesan === "") {
                swal("Oops!", "Semua field harus diisi!", "error");
                return;
            }

            // Validasi email
            if (!validateEmail(email)) {
                swal("Oops!", "Format email tidak valid!", "error");
                return;
            }

            // Sukses
            swal({
                title: "Berhasil!",
                text: "Pesan berhasil dikirim!",
                icon: "success",
            }).then(() => {
                form.reset();
            });
        });
    }
});

// =======================
// VALIDASI EMAIL
// =======================
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}


// const products = [
//         ["Arduino Uno R3", "Rp 150.000", "Arduino_Board.png", "https://tk.tokopedia.com/ZSupXCWwn/"],
//         ["Breadboard", "Rp 10.000", "Breadboard.png", "https://tk.tokopedia.com/ZSupqbxGT/"],
//         ["Kabel Jumper", "Rp 20.000", "Kabel_Jumper.png", "https://tk.tokopedia.com/ZSupb1qrc/"],
//         ["LCD I2C", "Rp 20.000", "LCD.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"],
//         ["DHT11", "Rp 20.000", "DHT11.jpg", "https://tk.tokopedia.com/ZSupXCWwn/"],
//         ["HC-SR04", "Rp 20.000", "Ultrasonik.jpg", "https://tk.tokopedia.com/ZSupqbxGT/"],
//         ["PIR", "Rp 20.000", "PIR.jpg", "https://tk.tokopedia.com/ZSupb1qrc/"],
//         ["MQ-2", "Rp 20.000", "MQ2.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"],
//         ["Touch Sensor", "Rp 20.000", "Sensor Sentuh.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"],
//         ["LDR", "Rp 20.000", "LDR.png", "https://tk.tokopedia.com/ZSupqTRAv/"],
//         ["Rain Sensor", "Rp 20.000", "Rain Sensor.jpg", "https://tk.tokopedia.com/ZSupqTRAv/"]
//     ];

// const container = document.getElementById("productContainer");

//     for (let i = 0; i < products.length; i++) {
//         container.innerHTML += `
//             <div class="product">
//                 <img src="${products[i][2]}" alt="${products[i][0]}">
//                 <h3>${products[i][0]}</h3>
//                 <p>${products[i][1]}</p>
//                 <a href="${products[i][3]}" target="_blank">Beli Sekarang</a>
//             </div>
//         `;
//     }

// document.addEventListener("DOMContentLoaded", function () {
//     const form = document.getElementById("contactForm");

//     form.addEventListener("submit", function (e) {
//         e.preventDefault();

//         const nama = document.getElementById("nama").value.trim();
//         const email = document.getElementById("email").value.trim();
//         const subjek = document.getElementById("subjek").value;
//         const pesan = document.getElementById("pesan").value.trim();

//         // Validasi kosong
//         if (nama === "" || email === "" || subjek === "" || pesan === "") {
//             swal("Oops!", "Semua field harus diisi!", "error");
//             return;
//         }

//         // Validasi email
//         if (!validateEmail(email)) {
//             swal("Oops!", "Format email tidak valid!", "error");
//             return;
//         }

//         // Sukses
//         swal({
//             title: "Berhasil!",
//             text: "Pesan berhasil dikirim!",
//             icon: "success",
//         }).then(() => {
//             form.reset();
//         });
//     });
// });

// // fungsi validasi email
// function validateEmail(email) {
//     const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return regex.test(email);
// }

// // function validateForm() {
// //     const form = document.getElementById("contactForm");

// //     const nama = document.getElementById("nama").value.trim();
// //     const email = document.getElementById("email").value.trim();
// //     const subjek = document.getElementById("subjek").value;
// //     const pesan = document.getElementById("pesan").value.trim();

// //     // Validasi kosong
// //     if (nama === "" || email === "" || subjek === "" || pesan === "") {
// //         swal("Oops!", "Semua field harus diisi!", "error");
// //         return false;
// //     }

// //     // Validasi email
// //     if (!validateEmail(email)) {
// //         swal("Oops!", "Format email tidak valid!", "error");
// //         return false;
// //     }

// //     // Sukses
// //     swal({
// //         title: "Berhasil!",
// //         text: "Pesan berhasil dikirim!",
// //         icon: "success",
// //     }).then(() => {
// //         form.reset();
// //     });

// //     return false; // cegah reload
// // }

// // // fungsi validasi email
// // function validateEmail(email) {
// //     const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //     return regex.test(email);
// // }
// // function validateForm() {
// //     const nama = document.getElementById("nama").value.trim();
// //     const email = document.getElementById("email").value.trim();
// //     const subjek = document.getElementById("subjek").value;
// //     const pesan = document.getElementById("pesan").value.trim();
// //     const status = document.getElementById("status");

// //     if (!nama || !email || !subjek || !pesan) {
// //         status.style.color = "red";
// //         status.textContent = "Semua field wajib diisi!";
// //         return false;
// //     }

// //     if (!validateEmail(email)) {
// //         status.style.color = "red";
// //         status.textContent = "Format email tidak valid!";
// //         return false;
// //     }

// //     status.style.color = "green";
// //     status.textContent = "Pesan berhasil dikirim! ✔️";

// //     return false; // biar tidak reload halaman
// // }

// // function validateEmail(email) {
// //     const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //     return regex.test(email);
// // }