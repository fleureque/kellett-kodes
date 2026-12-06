const cookie_window = document.querySelector(".cookies_popup");
const free_cookie_window = document.querySelector(".free_cookies_popup");

let can_show_cookie = true
window.addEventListener("load", () => {
    try {
        if (localStorage.getItem("canShowCookie") === null) {
            can_show_cookie = true
            localStorage.setItem("canShowCookie", "true")
        } else {
            if (localStorage.getItem("canShowCookie") === "true") {
                can_show_cookie = true
            } else {
                can_show_cookie = false
            }
        }
    } catch (error) {
        console.warn("localStorage is unavailable: ", error);
        can_show_cookie = true
    }
    if (can_show_cookie === true) {
        cookie_window.classList.remove("hidden");
        cookie_window.classList.add("shown");
    }
});

function acceptCookie() {
    cookie_window.classList.remove("shown");
    cookie_window.classList.add("hidden");
    localStorage.setItem("canShowCookie", "false");
    free_cookie_window.classList.add("shown");
    free_cookie_window.classList.remove("hidden");
}



function declineCookie() {
    cookie_window.classList.remove("shown");
    cookie_window.classList.add("hidden");
    localStorage.setItem("canShowCookie", "false");
    free_cookie_window.classList.add("shown");
    free_cookie_window.classList.remove("hidden");
}