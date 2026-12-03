function openRoadmap() {
    window.location.href = 'roadmap.html';
}

function openHome() {
    window.location.href = 'index.html';
}

function openResources() {
    window.location.href = 'resources.html'
}

window.addEventListener("load", (event) => {
    requestAnimationFrame(() => {
    requestAnimationFrame(() => {
        document.querySelectorAll(".navbar_label_title").forEach((el) => {
        el.classList.add("ready");
        });
    });
    });
})