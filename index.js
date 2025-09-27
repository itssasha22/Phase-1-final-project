const menubtn = document.getElementById("menu-btn");
const navlinks = document.getElementById("nav-links");
const menuBtnIcon = menubtn.querySelector("i");

menubtn.addEventListener("click", () => {
    navlinks.classList.toggle("open");

    const isOpen = navlinks.classList.contains("open");
    menuBtnIcon.setAttribute(
        "class",isOpen ? "ri-close-line" : "ri-menu-3-line"
    );
});

navlinks.addEventListener("click", () => {
 navlinks.classList.remove("open");
 menuBtnIcon.setAttribute("class","ri-menu-3-line");
});

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

scrollRevealOption().reveal(".header_container h1",{
    ...scrollRevealOption,
});
scrollRevealOption().reveal(".header_content .section_description", {
    ...scrollRevealOption,
    delay:500,
});
scrollRevealOption().reveal(".header_btns", {
    ...scrollRevealOption,
    delay:1000,
});
scrollRevealOption().reveal(".hotel_card", {
    ...scrollRevealOption,
    delay:500,
});