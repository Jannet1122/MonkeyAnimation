
const btn = document.getElementById("start");
const monkey = document.getElementById("monkey");

btn.onclick = function(){
    monkey.style.display="Block"
    monkey.classList.add("animate");
}