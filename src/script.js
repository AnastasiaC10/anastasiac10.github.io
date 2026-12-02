//make sure that any animations can be disable for reduced motion!

function changeIcon() {
    icon = document.getElementById("navIcon");
    
    if (icon.innerText == ":)") {
        icon.innerText = ":D";
    } else {
        icon.innerText = ":)";
    }
}