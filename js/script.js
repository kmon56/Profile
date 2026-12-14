
/* ==============================
   1. TẢI CÁC SECTION
============================== */

const components = [

    ["header", "sections/header.html"],

    ["section1", "sections/section1.html"],

    ["section2", "sections/section2.html"],

    ["section3", "sections/section3.html"],

    ["section4", "sections/section4.html"],

    ["section5", "sections/section5.html"],

    ["footer", "sections/footer.html"]

];


/* ==============================
   2. HÀM LOAD HTML
============================== */

async function loadComponents() {

    try {

        await Promise.all(

            components.map(async ([id, path]) => {

                const response = await fetch(path);

                if (!response.ok) {

                    throw new Error(
                        `Không thể tải ${path}`
                    );

                }

                document.getElementById(id).innerHTML =
                    await response.text();

            })

        );

        // Cập nhật năm
        document.getElementById("currentYear").textContent =
            new Date().getFullYear();

        setupNavigation();

        setupContactForm();

        setupScrollEffects();

    }

    catch (error) {

        console.error(error);

        document.body.insertAdjacentHTML(
            "afterbegin",

            '<div class="alert alert-danger m-3">' +
            'Không tải được các thành phần website. ' +
            'Hãy chạy trang bằng Live Server.' +
            '</div>'
        );

    }

}


/* ==============================
   3. XỬ LÝ MENU
============================== */

function setupNavigation() {

    const navLinks =
        document.querySelectorAll(".navbar .nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            const menu =
                document.querySelector(".navbar-collapse");

            if (menu && menu.classList.contains("show")) {

                bootstrap.Collapse
                    .getOrCreateInstance(menu)
                    .hide();

            }

        });

    });

}


/* ==============================
   4. CONTACT FORM
============================== */

function setupContactForm() {

    const form =
        document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        const name =
            document.getElementById("fullName").value.trim();

        const message =
            document.getElementById("formMessage");

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }

        message.textContent =
            `Cảm ơn ${name}! Form đang ở chế độ minh họa và chưa gửi dữ liệu đi.`;

        message.className =
            "small mt-3 mb-0 text-success";

        form.reset();

    });

}


/* ==============================
   5. HIỆU ỨNG CUỘN TRANG
============================== */

function setupScrollEffects() {

    const topButton =
        document.getElementById("backToTop");

    // Hiển thị nút khi cuộn
    window.addEventListener("scroll", () => {

        topButton.classList.toggle(
            "show",
            window.scrollY > 400
        );

    });

    // Quay lại đầu trang
    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });


    // Hiệu ứng xuất hiện Section
    const sections =
        document.querySelectorAll("main section");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    sections.forEach(section => {

        section.classList.add("reveal");

        observer.observe(section);

    });

}


/* ==============================
   6. CHẠY WEBSITE
============================== */

loadComponents();


// Hiệu ứng xuất hiện khi cuộn trang
function revealOnScroll() {
    const elements = document.querySelectorAll(
        '.reveal-left, .reveal-right'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    elements.forEach(element => {
        observer.observe(element);
    });
}

// Chạy sau khi các section được tải
revealOnScroll();