/* ---------------------------------------------------- */
/* -- ملف الجافاسكربت (script.js) لموقع صيدلية كنوز الصحة -- */
/* ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', function() {

    /* --- 1. تفعيل قائمة الهامبرغر (للتنقل في الشاشات الصغيرة) --- */
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
        });
    }

    /* --- 2. تأثير الظهور التدريجي للعناصر عند التمرير للأسفل --- */
    const animatedElements = document.querySelectorAll('.intro, .projects, .form-container, .about-card, .offer-card, .article-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animatedElements.forEach(element => {
        if(element) observer.observe(element);
    });

    /*
    ================================================================
    --- 4. نظام تسجيل الدخول وإنشاء الحساب (باستخدام localStorage) ---
    ================================================================
    */

    // --- أ. منطق صفحة إنشاء الحساب ---
    const registerForm = document.querySelector('#register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            const firstName = document.querySelector('#firstName').value;
            const email = document.querySelector('#email').value;
            const password = document.querySelector('#password').value;

            // التحقق مما إذا كان البريد الإلكتروني مسجلاً بالفعل
            if (localStorage.getItem(email)) {
                alert('هذا البريد الإلكتروني مسجل بالفعل. يرجى استخدام بريد آخر أو تسجيل الدخول.');
                return;
            }

            // إنشاء كائن المستخدم
            const user = {
                firstName: firstName,
                email: email,
                password: password 
            };

            // حفظ بيانات المستخدم وحالة الدخول
            localStorage.setItem(email, JSON.stringify(user));
            localStorage.setItem('currentUser', email);

            alert('تم إنشاء حسابك بنجاح! سيتم توجيهك إلى الصفحة الرئيسية.');
            window.location.href = 'index.html';
        });
    }

    // --- ب. منطق صفحة تسجيل الدخول ---
    const loginForm = document.querySelector('#login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const email = document.querySelector('#email').value;
            const password = document.querySelector('#password').value;

            const storedUser = localStorage.getItem(email);

            if (storedUser) {
                const user = JSON.parse(storedUser);
                if (user.password === password) {
                    localStorage.setItem('currentUser', email);
                    alert('تم تسجيل الدخول بنجاح!');
                    window.location.href = 'index.html';
                } else {
                    alert('كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.');
                }
            } else {
                alert('هذا البريد الإلكتروني غير مسجل. يرجى إنشاء حساب جديد.');
            }
        });
    }

    // --- ج. تحديث الهيدر بناءً على حالة تسجيل الدخول ---
    function updateUserNav() {
        const currentUserEmail = localStorage.getItem('currentUser');
        const navList = document.querySelector('.nav-list');

        if (currentUserEmail && navList) {
            const storedUser = localStorage.getItem(currentUserEmail);
            if (storedUser) {
                const user = JSON.parse(storedUser);
                
                const loginLink = navList.querySelector('a[href="login.html"]');
                const registerLink = navList.querySelector('a[href="register a new account.html"]');
                if (loginLink) loginLink.parentElement.remove();
                if (registerLink) registerLink.parentElement.remove();

                if (!document.querySelector('#logout-btn')) {
                    const welcomeLi = document.createElement('li');
                    welcomeLi.innerHTML = `<span class="welcome-user">أهلاً، ${user.firstName}</span>`;
                    
                    const logoutLi = document.createElement('li');
                    logoutLi.innerHTML = '<a href="#" id="logout-btn">تسجيل الخروج</a>';

                    navList.appendChild(welcomeLi);
                    navList.appendChild(logoutLi);

                    const logoutBtn = document.querySelector('#logout-btn');
                    if (logoutBtn) {
                        logoutBtn.addEventListener('click', function(event) {
                            event.preventDefault();
                            localStorage.removeItem('currentUser');
                            alert('تم تسجيل الخروج بنجاح.');
                            window.location.reload();
                        });
                    }
                }
            }
        }
    }
    
    updateUserNav();

});

/* ==================================================== */
/* == إضافة: انتقال سلس وتأثير وميض عند الضغط على العنوان == */
/* ==================================================== */
document.addEventListener('DOMContentLoaded', function() {
    // نبحث عن رابط العنوان في الصفحة
    const addressLink = document.querySelector('#address-link');
    // نبحث عن قسم الخريطة
    const mapSection = document.querySelector('#map-section');

    // نتأكد من وجود العنصرين قبل إضافة أي وظيفة
    if (addressLink && mapSection) {
        // عند الضغط على رابط العنوان
        addressLink.addEventListener('click', function(event) {
            // 1. نمنع السلوك الافتراضي للرابط (القفز المباشر)
            event.preventDefault();

            // 2. نقوم بعمل انتقال سلس إلى قسم الخريطة
            mapSection.scrollIntoView({
                behavior: 'smooth', // هذا هو سر الانتقال السلس
                block: 'center'     // اجعل الخريطة في منتصف الشاشة
            });

            // 3. نضيف تأثير وميض للخريطة لجذب الانتباه
            mapSection.classList.add('highlight-map');

            // 4. نزيل تأثير الوميض بعد ثانيتين حتى لا يبقى للأبد
            setTimeout(() => {
                mapSection.classList.remove('highlight-map');
            }, 2000); // 2000 مللي ثانية = ثانيتان
        });
    }
});
