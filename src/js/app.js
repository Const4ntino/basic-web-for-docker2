document.addEventListener('DOMContentLoaded', function () {
    fijarHeader()
    galeria()
    resaltarEnlace()
    scrollNav()
})

function fijarHeader() {
    const header = document.querySelector('.header')
    const sobreFestival = document.querySelector('.sobre-festival')

    window.addEventListener('scroll', function () {
        if (sobreFestival.getBoundingClientRect().bottom < 1) {
            header.classList.add('fixed')
        } else {
            header.classList.remove('fixed')
        }
    })
}

function galeria() {
    const CANTIDAD_IMAGENES = 16
    const galeria = document.querySelector('.galeria-imagenes')

    for (let i = 1; i <= CANTIDAD_IMAGENES; i++) {
        const imagen = document.createElement('IMG')
        imagen.src = `src/img/gallery/full/${i}.jpg`
        imagen.alt = 'Imagen de galería'

        // se usa este tipo de sintaxis porque la función lleva parámetros
        imagen.onclick = function () {
            mostrarModal(i)
        }

        galeria.appendChild(imagen)
    }
}

function mostrarModal(i) {
    const modal = document.createElement('DIV')
    modal.classList.add('modal')
    const imagen = document.createElement('IMG')
    imagen.src = `src/img/gallery/full/${i}.jpg`
    imagen.alt = 'Imagen de galería'
    const boton = document.createElement('BUTTON')
    boton.textContent = 'Cerrar'
    boton.classList.add('btn-cerrar')

    modal.appendChild(imagen)
    modal.appendChild(boton)

    modal.onclick = cerrarModal
    boton.onclick = cerrarModal

    const body = document.querySelector('body')
    body.classList.add('overflow-hidden')
    body.appendChild(modal)
}

function cerrarModal() {
    const modal = document.querySelector('.modal')
    modal.classList.add('fade-out')

    modal.addEventListener('animationend', () => {
        modal?.remove()
        const body = document.querySelector('body')
        body.classList.remove('overflow-hidden')
    })
}

function resaltarEnlace() {
    document.addEventListener('scroll', function () {
        const sections = document.querySelectorAll('section')
        const navLinks = document.querySelectorAll('.navegacion-principal a')

        let actual = ''
        sections.forEach(section => {
            const sectionTop = section.offsetTop // distancia en px al inicio del body
            const sectionHeight = section.clientHeight // altura del elemento
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                actual = section.id
            }
        })

        navLinks.forEach(link => {
            link.classList.remove('active')
            if (link.getAttribute('href') === '#' + actual) {
                link.classList.add('active')
            }
        })
    })
}

function scrollNav() {
    const navLinks = document.querySelectorAll('.navegacion-principal a')
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault()
            const idSection = link.getAttribute('href')
            const section = document.querySelector(idSection)

            section.scrollIntoView({behavior: 'smooth'})
        })
    })
}