const propiedades = [
    {
        id: 1,
        titulo: "Casa en Esquina - Cerrito y Charruas",
        precio: "$11.000",
        imagen: "img/Alquiler4.png",
        caracteristicas: ["Living comedor", "2 dormitorios", "Cocina", "Baño"],
        descripcion: "Excelente oportunidad de alquiler, ideal para quienes buscan comodidad y una buena ubicación a un precio accesible."
    },
    {
        id: 2,
        titulo: "5 Apartamentos a Estrenar - Larrañaga y Verocay",
        precio: "$15.000",
        imagen: "img/Alquiler1.png",
        caracteristicas: ["Living comedor", "Cocina integrada con placares", "1 dormitorio", "Baño completo", "Patio de uso exclusivo", "Conexiones para lavarropas y calefón"],
        descripcion: "¡Estrená tu próximo hogar! Alquilamos modernos apartamentos a estrenar. ¡SIN GASTOS COMUNES!"
    },
    {
        id: 3,
        titulo: "Apartamento Pleno Centro - Edificio Máscolo",
        precio: "$22.000 + GC",
        imagen: "img/Alquiler2.png",
        caracteristicas: ["Amplio living", "Comedor independiente", "3 dormitorios", "Cocina", "2 baños", "Amplio balcón"],
        descripcion: "¡Excelente oportunidad para vivir en pleno centro de la ciudad! Ubicación privilegiada con fácil acceso a comercios y servicios."
    },
    {
        id: 4,
        titulo: "Próximamente - Rep. de Bolivia y Joaquín Suárez",
        precio: "$12.500 / $14.500",
        imagen: "img/Alquiler3.png",
        caracteristicas: ["Apartamentos de 1 y 2 dormitorios", "Unidades en planta baja y planta alta", "Patio", "Balcón", "Entrada compartida para vehículos", "Construcción a estrenar"],
        descripcion: "En Guillen Zanoniani Inmobiliaria te presentamos estos modernos apartamentos de 1 y 2 dormitorios, próximos a finalizar su construcción."
    },
    {
        id: 5,
        titulo: "Apartamento - Av. San Martín y Vizconde de Mauá",
        precio: "$13.000 + GC $2.600",
        imagen: "img/Alquiler5.png",
        caracteristicas: ["Living comedor", "3 dormitorios", "Cocina", "Baño", "Lavadero"],
        descripcion: "Hermoso apartamento con ambientes cómodos, buena iluminación natural y una excelente vista. Ideal para toda la familia."
    }
];

document.addEventListener("DOMContentLoaded", () => {
    
    const contenedor = document.getElementById("contenedor-propiedades");
    propiedades.forEach(prop => {
        const cardHTML = `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 shadow-sm">
                    <img src="${prop.imagen}" class="card-img-top" alt="${prop.titulo}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold text-dark fs-6 mb-3">${prop.titulo}</h5>
                        <div class="mt-auto d-flex justify-content-between align-items-center">
                            <span class="price-tag">${prop.precio}</span>
                            <button class="btn btn-outline-primary btn-sm rounded-pill px-3" onclick="verDetalles(${prop.id})">
                                Ver detalles <i class="fa-solid fa-arrow-right ms-1"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        contenedor.innerHTML += cardHTML;
    });

    const garantiasImgs = [
        "img/Garantias1.png",
        "img/Garantias2.png",
        "img/Garantias3.png",
        "img/Garantias4.png",
    ];
    
    const track = document.getElementById("carousel-track");
    const indicatorsContainer = document.getElementById("carousel-indicators");
    let currentIndex = 0;
    let autoPlayInterval;
    const INTERVAL_TIME = 10000; 

    garantiasImgs.forEach((imgSrc, index) => {
        const slide = document.createElement("div");
        slide.classList.add("carousel-slide");
        if (index === 0) slide.classList.add("active"); 
        
        slide.innerHTML = `<img src="${imgSrc}" alt="Garantía ${index + 1}">`;
        track.appendChild(slide);

        const dot = document.createElement("div");
        dot.classList.add("indicator-dot");
        if (index === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goToSlide(index));
        indicatorsContainer.appendChild(dot);
    });

    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".indicator-dot");

    function goToSlide(index) {
        if (index < 0) index = garantiasImgs.length - 1;
        if (index >= garantiasImgs.length) index = 0;
        
        currentIndex = index;

        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    document.getElementById("nextBtn").addEventListener("click", () => {
        goToSlide(currentIndex + 1);
        resetAutoPlay();
    });

    document.getElementById("prevBtn").addEventListener("click", () => {
        goToSlide(currentIndex - 1);
        resetAutoPlay();
    });

    let startX = 0;
    let isDragging = false;
    const carouselContainer = document.querySelector(".custom-carousel-container");

    carouselContainer.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    carouselContainer.addEventListener("touchmove", (e) => {
        if (!isDragging) return;
        const currentX = e.touches[0].clientX;
        const diff = startX - currentX;

        if (Math.abs(diff) > 50) { 
            if (diff > 0) {
                goToSlide(currentIndex + 1); 
            } else {
                goToSlide(currentIndex - 1); 
            }
            isDragging = false; 
            resetAutoPlay();
        }
    });

    carouselContainer.addEventListener("touchend", () => {
        isDragging = false;
    });

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, INTERVAL_TIME);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    startAutoPlay();

    carouselContainer.addEventListener("mouseenter", () => clearInterval(autoPlayInterval));
    carouselContainer.addEventListener("mouseleave", startAutoPlay);


    const form = document.getElementById("form-contacto");
    const loader = document.getElementById("loader");
    const mensajeExito = document.getElementById("mensaje-exito");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        form.classList.add("d-none");
        loader.classList.remove("d-none");

        setTimeout(() => {
            loader.classList.add("d-none");
            mensajeExito.classList.remove("d-none");
            form.reset();
        }, 2000);
    });
});

function verDetalles(id) {
    const prop = propiedades.find(p => p.id === id);
    if (!prop) return;

    document.getElementById("form-contacto").classList.remove("d-none");
    document.getElementById("loader").classList.add("d-none");
    document.getElementById("mensaje-exito").classList.add("d-none");
    document.getElementById("form-contacto").reset();
    document.getElementById("modalTitle").innerText = "Detalles de la Propiedad";

    const detallesContainer = document.getElementById("detalles-propiedad");
    let listaCaracteristicas = "";
    prop.caracteristicas.forEach(c => {
        listaCaracteristicas += `<li><i class="fa-solid fa-check text-success me-2"></i>${c}</li>`;
    });

    detallesContainer.innerHTML = `
        <img src="${prop.imagen}" class="img-fluid rounded mb-3 w-100" style="max-height: 250px; object-fit: cover;" alt="${prop.titulo}">
        <h4 class="fw-bold text-primary-blue mb-2">${prop.titulo}</h4>
        <h3 class="text-secondary fw-bold mb-3">${prop.precio}</h3>
        <p class="text-muted small mb-4">${prop.descripcion}</p>
        <h6 class="fw-bold mb-3">Características:</h6>
        <ul class="list-unstyled mb-0">${listaCaracteristicas}</ul>
    `;

    const modalElement = document.getElementById("modalPropiedad");
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
}
