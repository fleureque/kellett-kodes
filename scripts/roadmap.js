let checkpoints = []
let checkpoints_showing = []
let mode = "godot"
const roadmap_points = document.querySelector('.roadmap_points');
const roadmap_line = document.querySelector('.roadmap_line');
const roadmap_selector = document.querySelector('.roadmap_selector');
const roadmap = document.querySelector('.roadmap')

const controller = new AbortController();

function resetRoadmap() {
    // Retrieve mode from local storage
    checkpoints = [];
    checkpoints_showing = [];
    roadmap_points.replaceChildren();
    roadmap_line.replaceChildren();
    console.log(checkpoints_showing)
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

    // Set roadmap background
    if (mode == "godot") {
        roadmap.classList.remove("renpy");
        roadmap.classList.add("godot");
    } else if (mode == "renpy") {
        roadmap.classList.remove("godot");
        roadmap.classList.add("renpy");
    }
    // Generate Checkpoints

    for (let i = 0; i < 7; ++i) {
        const checkpoint = document.createElement('div');
        checkpoint.classList.add('roadmap_point');

        
        // Create Button

        const checkpoint_button = document.createElement('button');
        checkpoint_button.classList.add('roadmap_point_button');
        const img = document.createElement('img');
        const week = document.createElement('p');
        if (mode == "godot") {
            img.src = 'assets/roadmap/godotCheckpoint.png';
        } else if (mode == "renpy") {
            img.src = 'assets/roadmap/renpyCheckpoint.png';
        }
        img.alt = `Checkpoint ${i + 1}`;
        week.textContent = i+1;
        checkpoint_button.appendChild(img);
        checkpoint_button.appendChild(week)
        checkpoint.appendChild(checkpoint_button);
        roadmap_points.appendChild(checkpoint);
        
        // Popup

        const popup = document.createElement('div');
        const popup_img = document.createElement('img');
        popup_img.alt = `Description for Checkpoint ${i + 1}`;
        popup.classList.add("roadmap_popup");
        if (i % 2 == 0 || window.innerWidth < 900) {
            popup.classList.add("roadmap_popup_right");
            popup.classList.add("roadmap_popup_right_hidden");
            if (mode == "godot") {
                popup_img.src = 'assets/roadmap/godotRightBox.png';
            } else if (mode == "renpy") {
                popup_img.src = 'assets/roadmap/renpyRightBox.png';
            }
        } else {
            popup.classList.add("roadmap_popup_left");
            popup.classList.add("roadmap_popup_left_hidden");
            if (mode == "godot") {
                popup_img.src = 'assets/roadmap/godotLeftBox.png';
            } else if (mode == "renpy") {
                popup_img.src = 'assets/roadmap/renpyLeftBox.png';
            }
        }
        popup.appendChild(popup_img);
        checkpoint.appendChild(popup);

        // Popup text
        const popup_text = document.createElement('div');
        popup_text.classList.add("roadmap_popup_text");
        
        const popup_title = document.createElement('h1');
        popup_title.textContent = `Week ${i + 1}`;

        if (i % 2 == 0 || window.innerWidth < 900) {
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
    // Modify roadmap line
    const roadmap_line_img = document.createElement('img');
    if (mode == "godot") {
        roadmap_line_img.src = 'assets/roadmap/godotRoadmap.png';
    } else if (mode == "renpy") {
        roadmap_line_img.src = 'assets/roadmap/renpyRoadmap.png';
    }
    roadmap_line_img.alt="roadmap line";
    roadmap_line.appendChild(roadmap_line_img);

    // Set roadmap selector options
    let roadmap_selector_godot = roadmap_selector.querySelector('.roadmap_selector_button_godot')
    let roadmap_selector_renpy = roadmap_selector.querySelector('.roadmap_selector_button_renpy')
    if (mode == "godot") {
        roadmap_selector_godot.querySelector('img').classList.remove("not_selected");
        roadmap_selector_renpy.querySelector('img').classList.add("not_selected");
    } else if (mode == "renpy") {
        roadmap_selector_renpy.querySelector('img').classList.remove("not_selected");
        roadmap_selector_godot.querySelector('img').classList.add("not_selected");
    }

    if (window.innerWidth >= 900) {
        roadmap.classList.add("hiding");
        roadmap.classList.remove("showing");
    }
}


window.addEventListener("load", resetRoadmap);
window.addEventListener("resize", resetRoadmap);

function displayCheckpoint(number) {
    const popup = checkpoints[number].querySelector(".roadmap_popup");
    const button = checkpoints[number].querySelector(".roadmap_point_button");
    console.log(checkpoints_showing[number])
    if (!checkpoints_showing[number]) {
        if (number % 2 == 0 || window.innerWidth < 900) {
            popup.classList.remove("roadmap_popup_right_hidden");
            popup.classList.add("roadmap_popup_right_shown")
        } else {
            popup.classList.remove("roadmap_popup_left_hidden");
            popup.classList.add("roadmap_popup_left_shown")
        }
        button.classList.add("showing")
        button.classList.remove("hiding");
        checkpoints_showing[number] = true
    } else {
        if (number % 2 == 0 || window.innerWidth < 900) {
            popup.classList.remove("roadmap_popup_right_shown");
            popup.classList.add("roadmap_popup_right_hidden")
        } else {
            popup.classList.remove("roadmap_popup_left_shown");
            popup.classList.add("roadmap_popup_left_hidden")
        }
        button.classList.add("hiding");
        button.classList.remove("showing");
        checkpoints_showing[number] = false
    }
    
    if (window.innerWidth < 900) {
        if (checkpoints_showing.every(v => v === false)) {
                console.log("hi")
                roadmap.classList.add("hiding");
                roadmap.classList.remove("showing");
            } else {
                roadmap.classList.add("showing");
                roadmap.classList.remove("hiding");
            }
    }
    
    console.log(checkpoints_showing)
}

function changeToGodotMode() {
    try {
        localStorage.setItem("roadmapMode", "godot");
    } catch (error) {
        console.warn("localStorage is unavailable: ", error);
    }
    mode = "godot";
    resetRoadmap();
}

function changeToRenpyMode() {
    try {
        localStorage.setItem("roadmapMode", "renpy");
    } catch (error) {
        console.warn("localStorage is unavailable: ", error);
    }
    mode = "renpy";
    resetRoadmap();
}