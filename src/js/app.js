document.addEventListener('DOMContentLoaded', () => {
    crearGaleria();
    fijarBarra();
    resaltaSeccion();
    scrollSection();
});

function fijarBarra(){
    const header = document.querySelector(".header");
    const sobreFestival = document.querySelector(".sobre-festival");

    document.addEventListener('scroll', () => {
        if(sobreFestival.getBoundingClientRect().bottom < 1){
            header.classList.add("fixed");
        }else{
            header.classList.remove("fixed");
        }
    })
}
function crearGaleria(){
    const lengthGallery = 16;
    const gallery = document.querySelector(".galeria-imagenes");

    for(var i = 1; i <= lengthGallery; i++){
        const imagen = document.createElement('PICTURE');
        imagen.innerHTML = `
        <source srcset=\"build/img/gallery/thumb/${i}.avif\" type=\"image/avif\"/>
        <source srcset=\"build/img/gallery/thumb/${i}.webp\" type=\"image/webp\"/>
        <img loading="lazy" width="200" height="300" src="src/img/gallery/thumb/${i}.jpg" alt="Imagen de Galería"></img>`;
        imagen.setAttribute("onclick", "mostrarModal("+i+")");

        gallery.appendChild(imagen);
    }
}

function mostrarModal(i){
    modal = document.createElement('DIV');
    modal.classList.add("modal");
    modal.onclick = quitarModal;

    const body = document.querySelector("body");
    const imagen = document.createElement('PICTURE');
    imagen.innerHTML = `
        <source srcset=\"build/img/gallery/full/${i}.avif\" type=\"image/avif\"/>
        <source srcset=\"build/img/gallery/full/${i}.webp\" type=\"image/webp\"/>
        <img loading="lazy" src="src/img/gallery/full/${i}.jpg" alt="Imagen de Galería"></img>`;
    imagen.alt = "Imagen de Galeria";

    const bntCerrar = document.createElement('BUTTON');
    bntCerrar.classList.add("btn-cerrar");
    bntCerrar.textContent  = "X";
    bntCerrar.onclick = quitarModal;

    body.classList.add("noover");
    body.appendChild(modal);
    modal.appendChild(imagen);
    modal.appendChild(bntCerrar);
}

function quitarModal(){
    var modal_2 = document.querySelector(".modal");
    modal_2.classList.add("fade-out");
    setTimeout( () => {
        modal_2?.remove();
        body = document.querySelector("body");
        body.classList.remove("noover");
    },500);
}

function resaltaSeccion(){
    document.addEventListener('scroll', () => {
        const sections = document.querySelectorAll("section");
        const linksNavegacion = document.querySelectorAll(".navegacion-principal a");

        let  actual = '';
        sections.forEach( section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if(window.scrollY >= (sectionTop - sectionHeight) / 3){
                actual = section.id;
            }
            
            linksNavegacion.forEach( link => {
                link.classList.remove("active");
                    if(link.getAttribute("href") === "#"+actual) {
                        link.classList.add("active");
                    }
                })
            })
    })
}

function scrollSection(){
    var section = document.querySelectorAll('.navegacion-principal a');
    section.forEach( s => {
        s.addEventListener('click', event =>{
            event.preventDefault();
            var sec = s.getAttribute("href");
            const scrollSection = document.querySelector(sec);
            
            scrollSection.scrollIntoView({behavior:"smooth"});
        })
    })
}