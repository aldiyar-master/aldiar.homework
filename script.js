function changeTheme() {
    document.body.classList.toggle("dark");
}
function blockinvis() {
    const targetElement = document.getElementById('block-invis')
    targetElement.classList.toggle("block");
}
let num = 0;
function clickblock() {
    num = num + 1;
    document.getElementById("count").textContent = num;
}
function changeImage() {
    let img = document.getElementById("myImage");
    if (img.src.includes("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr9f2zNpc3jO-Bjh6RE3aWO99cRLIdS5GKx5IIJmgBPQ&s=10")) {
        img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGVD-v2yrn8dFTw1Y1B7vgFOE7lqvwl6uNJdfXVHe-dg&s=10";
    } else {
        img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOKKL2jZIs9W09hZmDaugc5QbaYHRKg-W-1SUCIwLTog&s=10";
    }
}