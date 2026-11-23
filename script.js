
document.addEventListener("DOMContentLoaded", async function () {

    // Danh sách file HTML cần tải
    const files = [
        { id: "header", file: "components/header.html" },
        { id: "section-home", file: "sections/home.html" },
        { id: "section-experience", file: "sections/experience.html" },
        { id: "section-skills", file: "sections/skills.html" },
        { id: "section-projects", file: "sections/projects.html" },
        { id: "section-contact", file: "sections/contact.html" },
        { id: "footer", file: "components/footer.html" }
    ];

    // Tải các file HTML
    await Promise.all(files.map(async function (item) {

        let response = await fetch(item.file);

        if (!response.ok) {
            throw new Error("Không tải được file: " + item.file);
        }

        let html = await response.text();

        document.getElementById(item.id).innerHTML = html;

    }));

    // Đóng menu khi nhấn vào danh mục
    document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {

        link.addEventListener("click", function () {

            let menu = document.querySelector(".navbar-collapse");

            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }

        });

    });

    // Xử lý form liên hệ
    let contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Cảm ơn bạn đã liên hệ với tôi!");

        contactForm.reset();

    });

});
