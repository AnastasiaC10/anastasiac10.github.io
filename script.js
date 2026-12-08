//make sure that any animations can be disable for reduced motion!

function changeIcon() {
    icon = document.getElementById("navIcon");
    let pos1 = ":)";
    let pos2 = ":D";
    
    icon.innerText = icon.innerText == pos1 ? pos2 : pos1;
}

//learn from others section: pop out info
function openModal(modalID) {
    // Get the modal
    var modal = document.getElementById(modalID);

    modal.style.display = "block";
}

function closeModal(modalID) {
    // Get the modal
    var modal = document.getElementById(modalID);

    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    const modals = document.getElementsByClassName("modal");

    for (let i=0; i<modals.length; i++) {
        if (event.target == modals[i]) {
            modals[i].style.display = "none";
        }
    }
}