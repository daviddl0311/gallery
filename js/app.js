// Imagenes
let items = document.querySelectorAll(".item-img");
// Nombre de las Imagenes 
let itemsText = document.querySelectorAll(".item-text");

// Gallery de Imagenes
const showGallery = document.querySelector(".show-gallery");
const showImg = document.querySelector("#img");
// Nombre y descripcion de las Imagenes
const title = document.querySelector("#title-img");
const text = document.querySelector("#text-img");
// Index de las Imagenes
const large = document.querySelector("#largo");

// Buttons
const xMark = document.querySelector("#x-mark");
const btnLeft = document.querySelector("#antes")
const btnRight = document.querySelector("#despues")
let index = 0;

items.forEach((ele, id) => {
    ele.addEventListener("click", () => {
        index = id;
        showGallery.style.zIndex = 1;

        showImg.className = "center-align scale-in-center";
        title.className = "center-align scale-in-center";
        text.className = "center-align scale-in-center";
        large.className = "center-align scale-in-center";

        showImg.src = ele.src;
        title.textContent = itemsText[id].textContent;
        text.textContent = ele.getAttribute("alt");
        large.textContent = `${id+1} de ${items.length}`
    })
})

xMark.addEventListener("click", () => {
    showImg.classList.remove("scale-in-center");
    title.classList.remove("scale-in-center");
    text.classList.remove("scale-in-center");
    large.classList.remove("scale-in-center");

    showGallery.style.zIndex = -1;
}) 

btnLeft.addEventListener("click", () => {
    index = (index - 1 + items.length) % items.length;
    showImg.src = items[index].src;

    title.textContent = itemsText[index].textContent;
    text.textContent = items[index].getAttribute("alt")
    large.textContent = `${index+1} de ${items.length}`
})
btnRight.addEventListener("click", () => {
    index = (index + 1) % items.length;
    showImg.src = items[index].src;

    title.textContent = itemsText[index].textContent;
    text.textContent = items[index].getAttribute("alt")
    large.textContent = `${index+1} de ${items.length}`
})