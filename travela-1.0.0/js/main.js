(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });


    // International Tour carousel
    $(".InternationalTour-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : false,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // packages carousel
    $(".packages-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: false,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        dots: true,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });

    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    }); 

})(jQuery);

if (document.getElementById('loginForm')) {
    const validUsers = [
        { email: "admin@wanderlust.com", password: "admin123" },
        { email: "user@wanderlust.com", password: "user123" },
        { email: "demo@wanderlust.com", password: "demo123" }
    ];
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorAlert = document.getElementById('errorAlert');
        
        let loginValid = false;
        
        for (let i = 0; i < validUsers.length; i++) {
            if (validUsers[i].email === email && validUsers[i].password === password) {
                loginValid = true;
                break;
            }
        }
        
        if (loginValid) {
            localStorage.setItem("isLogin", "true");
            localStorage.setItem("userEmail", email);
            window.location.href = "index.html";
        } else {
            errorAlert.style.display = 'block';
            document.getElementById('password').value = '';
            document.getElementById('password').focus();
            
            setTimeout(function() {
                errorAlert.style.display = 'none';
            }, 3000);
        }
    });
}


if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const errorAlert = document.getElementById('errorAlert');
        const successAlert = document.getElementById('successAlert');
        
        errorAlert.style.display = 'none';
        successAlert.style.display = 'none';
        
        if (fullname === "") {
            errorAlert.innerHTML = "❌ Nama lengkap harus diisi!";
            errorAlert.style.display = 'block';
            alert("⚠️ Nama lengkap harus diisi!");
            return;
        }
        
        if (email === "") {
            errorAlert.innerHTML = "❌ Email harus diisi!";
            errorAlert.style.display = 'block';
            alert("⚠️ Email harus diisi!");
            return;
        }
        
        if (password.length < 6) {
            errorAlert.innerHTML = "❌ Password minimal 6 karakter! (Sekarang: " + password.length + ")";
            errorAlert.style.display = 'block';
            alert("⚠️ Password minimal 6 karakter! Sekarang: " + password.length + " karakter");
            return;
        }
        
        if (password !== confirmPassword) {
            errorAlert.innerHTML = "❌ Password dan konfirmasi password tidak sama!";
            errorAlert.style.display = 'block';
            alert("⚠️ Password dan konfirmasi password tidak sama!");
            return;
        }
        
        successAlert.innerHTML = "✅ Pendaftaran berhasil! Silakan login.";
        successAlert.style.display = 'block';
        alert("✅ Pendaftaran berhasil! Silakan login.");
        
        document.getElementById('registerForm').reset();
        
        setTimeout(function() {
            window.location.href = "login.html";
        }, 2000);
    });
}