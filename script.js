//make sure that any animations can be disable for reduced motion!

function changeIcon() {
    icon = document.getElementById("navIcon");
    
    if (icon.innerText == ":)") {
        icon.innerText = ":D";
    } else {
        icon.innerText = ":)";
    }
}

//learn from others section: pop out info
function openModal(talkNum) {
    // Get the modal
    var modal = document.getElementById("talk"+talkNum);

    modal.style.display = "block";
}

function closeModal(talkNum) {
    // Get the modal
    var modal = document.getElementById("talk"+talkNum);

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