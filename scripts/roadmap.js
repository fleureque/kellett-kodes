let checkpoints = []
let checkpoints_showing = []
let mode = "godot"

window.addEventListener("load", (event) => {
    const roadmap_points = document.querySelector('.roadmap_points');

    // Retrieve mode from local storage
    try {
        if (localStorage.getItem("roadmapMode") === null) {
            mode = "godot"
            localStorage.setItem("roadmapMode", "godot");
        } else {
            mode = localStorage.getItem("roadmapMode")
        }
    } catch (error) {
        console.warn("localStorage is unavailable: ", error);
        mode = "godot"
    }

    for (let i = 0; i < 7; ++i) {
        const checkpoint = document.createElement('div');
        checkpoint.classList.add('roadmap_point');
        const checkpoint_button = document.createElement('button');
        checkpoint_button.classList.add('roadmap_point_button');
        const img = document.createElement('img');
        img.src = 'assets/roadmap/godotCheckpoint.png';
        img.alt = `Checkpoint ${i + 1}`;
        checkpoint_button.appendChild(img);
        checkpoint.appendChild(checkpoint_button);
        roadmap_points.appendChild(checkpoint);
        
        // Popup

        const popup = document.createElement('div');
        const popup_img = document.createElement('img');
        popup_img.alt = `Description for Checkpoint ${i + 1}`;
        popup.classList.add("roadmap_popup");
        if (i % 2 == 0) {
            popup.classList.add("roadmap_popup_right");
            popup.classList.add("roadmap_popup_right_hidden");
            popup_img.src = 'assets/roadmap/godotRightBox.png';
        } else {
            popup.classList.add("roadmap_popup_left");
            popup.classList.add("roadmap_popup_left_hidden");
            popup_img.src = 'assets/roadmap/godotLeftBox.png';
        }
        popup.appendChild(popup_img);
        checkpoint.appendChild(popup);

        // Popup text
        const popup_text = document.createElement('div');
        popup_text.classList.add("roadmap_popup_text");
        
        const popup_title = document.createElement('h1');
        popup_title.textContent = `Week ${i + 1}`;

        if (i % 2 == 0) {
            popup_text.classList.add("roadmap_popup_text_right");
        } else {
            popup_text.classList.add("roadmap_popup_text_left");
        }

        popup_text.appendChild(popup_title);
        popup.appendChild(popup_text);


        checkpoint_button.addEventListener('click', () => {
            displayCheckpoint(i);
        });
        checkpoints.push(checkpoint);
        checkpoints_showing.push(false);
    }
});

function displayCheckpoint(number) {
    const popup = checkpoints[number].querySelector(".roadmap_popup")
    if (!checkpoints_showing[number]) {
        if (number % 2 == 0) {
            popup.classList.remove("roadmap_popup_right_hidden");
            popup.classList.add("roadmap_popup_right_shown")
        } else {
            popup.classList.remove("roadmap_popup_left_hidden");
            popup.classList.add("roadmap_popup_left_shown")
        }
        checkpoints_showing[number] = true
    } else {
        if (number % 2 == 0) {
            popup.classList.remove("roadmap_popup_right_shown");
            popup.classList.add("roadmap_popup_right_hidden")
        } else {
            popup.classList.remove("roadmap_popup_left_shown");
            popup.classList.add("roadmap_popup_left_hidden")
        }
        checkpoints_showing[number] = false
    }
}

function changeToGodotMode() {
    try {
        localStorage.setItem("roadmapMode", "godot");
    } catch (error) {
        console.warn("localStorage is unavailable: ", error);
    }
    mode = "godot"
    
}

function changeToRenpyMode() {
    try {
        localStorage.setItem("roadmapMode", "renpy");
    } catch (error) {
        console.warn("localStorage is unavailable: ", error);
    }
    mode = "renpy"
}