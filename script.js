function openRoadmap() {
    window.location.href = 'roadmap.html';
}

function openHome() {
    window.location.href = 'index.html';
}

function openResources() {
    window.location.href = 'resources.html'
}

function openProjects() {
    window.location.href = 'projects.html'
}

window.addEventListener("load", (event) => {
    const labels = document.querySelectorAll(".navbar_label");
    for (const button of labels) {
        window.addEventListener("mousemove", (event) => {
            const title = button.querySelector(".navbar_label_title")
            if (button.matches(':hover')) {
                button.addEventListener("mouseleave", () => {
                    title.classList.add("ready");
                    button.classList.add("ready");
                    console.log(title.classList)
                }, { once: true });
            } else {
                title.classList.add("ready");
                button.classList.add("ready");
            }
        }, { once: true })
        
    }
})