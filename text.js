document.addEventListener("DOMContentLoaded", () => {
    const faqContainer = document.querySelector(".faq-content");
    const groups = document.querySelectorAll(".faq-group");

    groups.forEach(g => {
        const body = g.querySelector(".faq-group-body");
        const icon = g.querySelector("i");

        if (body.classList.contains("open")) {
            body.style.maxHeight = body.scrollHeight + 'px';
            if (icon) {
                icon.classList.remove("fa-plus");
                icon.classList.add("fa-minus");
            }
        } else {
            body.style.maxHeight = "0";
        }
    });

    faqContainer.addEventListener("click", (e) => {
        const groupHeader = e.target.closest(".faq-group-header");
        if(!groupHeader) return;


        const group = groupHeader.parentElement;
    const groupBody = group.querySelector(".faq-group-body");
    const icon = groupHeader.querySelector("i");
    const isOpen = groupBody.classList.contains("open");

    if (isOpen) {
        groupBody.classList.remove("open");
        groupBody.style.maxHeight = "0";
        if (icon) {
            icon.classList.remove("fa-minus");
            icon.classList.add("fa-plus");
        }
    } else {
        groupBody.classList.add("open");
        groupBody.style.maxHeight = groupBody.scrollHeight + 'px';
        if (icon) {
            icon.classList.add("fa-minus");
            icon.classList.remove("fa-plus");
        }
    }

    groups.forEach(otherGroup => {
        if (otherGroup !== group) {
            const otherBody = otherGroup.querySelector(".faq-group-body");
            const otherIcon = otherGroup.querySelector(".faq-group-header i");

            otherBody.classList.remove("open");
            otherBody.style.maxHeight = "0";

            if (icon) {
                otherIcon.classList.remove("fa-minus");
                otherIcon.classList.add("fa-plus");
            }

        }
    })
    })

    

})

document.addEventListener("DOMContentLoaded", () => {
    const hamburgerButton = document.querySelector(".hamburger-button");
    const mobileMenu = document.querySelector(".mobile-menu");
    const xBtn = document.querySelector(".mobile-menu i.fa-xmark");

    hamburgerButton.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");        
    })
    xBtn.addEventListener("click", () => {
        mobileMenu.classList.remove("active");        
    })
})