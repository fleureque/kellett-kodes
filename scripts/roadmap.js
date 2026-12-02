let checkpoints = []
let checkpoints_showing = []

window.addEventListener("load", (event) => {
    const roadmap_points = document.querySelector('.roadmap_points')
    for (let i = 0; i < 7; ++i) {
        const checkpoint = document.createElement('div');
        checkpoint.classList.add('roadmap_point');
        const checkpoint_button = document.createElement('button');
        checkpoint_button.classList.add('roadmap_point_button');
        const img = document.createElement('img');
        img.src = 'assets/roadmap/godotCheckpoint.png';
        img.alt = 'Checkpoint ${i}';
        checkpoint_button.appendChild(img);
        checkpoint.appendChild(checkpoint_button);
        roadmap_points.appendChild(checkpoint);
        
        checkpoint_button.addEventListener('click', () => {
            displayCheckpoint(i);
        });
        checkpoints.push(checkpoint);
        checkpoints_showing.push(false);
    }
});

function displayCheckpoint(number) {
    console.log("hi")
    if (!checkpoints_showing[number]) {
        const popup = document.createElement('div');
        const popup_img = document.createElement('img');
        popup_img.alt = 'Description for Checkpoint ${number}';
        popup.classList.add("roadmap_popup");
        if (number % 2 == 0) {
            popup.classList.add("roadmap_popup_right");
            popup_img.src = 'assets/roadmap/godotRightBox.png';
        } else {
            popup.classList.add("roadmap_popup_left");
            popup_img.src = 'assets/roadmap/godotLeftBox.png';
        }
        popup.appendChild(popup_img);
        checkpoints[number].appendChild(popup);
        checkpoints_showing[number] = true;
    } else {
        checkpoints[number].querySelector(".roadmap_popup").remove();
        checkpoints_showing[number] = false;
    }
    
}