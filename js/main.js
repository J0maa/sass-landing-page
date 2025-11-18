document.addEventListener("DOMContentLoaded", () => {
    const faqContainer = document.querySelector(".faq-content");
    const groups = faqContainer.querySelectorAll(".faq-group");

    // ضبط max-height على التحميل
    groups.forEach(g => {
        const body = g.querySelector(".faq-group-body");
        const icon = g.querySelector("i");

        if (body.classList.contains("open")) {   // <-- هنا نبحث في body
            body.style.maxHeight = body.scrollHeight + "px";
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
        if (!groupHeader) return;

        const group = groupHeader.parentElement;
        const groupBody = group.querySelector(".faq-group-body");
        const icon = groupHeader.querySelector("i");
        const isOpen = groupBody.classList.contains("open");

        if (isOpen) {
            // اقفل العنصر الحالي
            groupBody.classList.remove("open");
            groupBody.style.maxHeight = "0";
            if (icon) {
                icon.classList.remove("fa-minus");
                icon.classList.add("fa-plus");
            }
        } else {
            // افتح العنصر الحالي
            groupBody.classList.add("open");
            groupBody.style.maxHeight = groupBody.scrollHeight + "px";
            if (icon) {
                icon.classList.remove("fa-plus");
                icon.classList.add("fa-minus");
            }

            // اقفل باقي العناصر
            groups.forEach(otherGroup => {
                if (otherGroup !== group) {
                    const otherBody = otherGroup.querySelector(".faq-group-body");
                    const otherIcon = otherGroup.querySelector(".faq-group-header i");
                    otherBody.classList.remove("open");
                    otherBody.style.maxHeight = "0";
                    if (otherIcon) {
                        otherIcon.classList.remove("fa-minus");
                        otherIcon.classList.add("fa-plus");
                    }
                }
            });
        }
    });
});
