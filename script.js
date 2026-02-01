function clickfunc(){
    window.location.href = "page-yes.html"
}
function increaseSize(){
    const yesButton = document.querySelector(".yes");

    yesButton.style.width = (yesButton.offsetWidth + 70) + "px";
    yesButton.style.height = (yesButton.offsetHeight + 70) + "px";

    const currentfontSize = window.getComputedStyle(yesButton).fontSize;
    const newFontSize = parseInt(currentfontSize) + 20 +'px';
    yesButton.style.fontSize = newFontSize;
}

