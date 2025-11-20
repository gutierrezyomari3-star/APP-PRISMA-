let cart = JSON.parse(localStorage.getItem(`cart`)) || [];

// --- LÓGICA DEL CARRUSEL (SLIDER) ---

    // 1. Obtener los elementos del DOM (Asegúrate que los IDs coincidan con tu HTML)
    const track = document.querySelector('.carousel-track');
    const items = document.querySelectorAll('.carousel-item');
    const prevButton = document.getElementById('prev-btn');
    const nextButton = document.getElementById('next-btn');
    
    // Solo ejecutar si existe el carrusel
    if (track && items.length > 0) {
        let currentIndex = 0;
        const totalItems = items.length;
        
        // CORRECCIÓN: Usar getBoundingClientRect para obtener el ancho exacto al inicio
        let itemWidth = items[0].getBoundingClientRect().width; 
        
        // Función principal para mover el carrusel
        function moveToSlide(index) {
            // Manejo de índices (Loop Infinito)
            if (index >= totalItems) {
                currentIndex = 0; // Vuelve al primer slide
            } else if (index < 0) {
                currentIndex = totalItems - 1; // Vuelve al último slide
            } else {
                currentIndex = index;
            }

            // Calcular el desplazamiento
            const offset = -currentIndex * itemWidth;
            track.style.transform = `translateX(${offset}px)`;
        }

        // 2. Eventos para botones manuales
        if (prevButton) {
            prevButton.addEventListener('click', () => {
                moveToSlide(currentIndex - 1);
            });
        }
        
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                moveToSlide(currentIndex + 1);
            });
        }

        // 3. Lógica de Autoplay (Cada 5 segundos)
        const autoPlayInterval = 5000;
        let slideInterval = setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, autoPlayInterval);

        // 4. Detener/Reanudar Autoplay al pasar el mouse
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            heroSection.addEventListener('mouseleave', () => {
                slideInterval = setInterval(() => {
                    moveToSlide(currentIndex + 1);
                }, autoPlayInterval);
            });
        }
        
        // 5. Ajustar el tamaño del carrusel si se cambia el tamaño de la ventana
        window.addEventListener('resize', () => {
            // Recalcula el ancho de un ítem y el desplazamiento
            itemWidth = items[0].getBoundingClientRect().width;
            const newOffset = -currentIndex * itemWidth;
            track.style.transform = `translateX(${newOffset}px)`;
        });

        // Asegurar que el carrusel inicie en la posición 0 al cargar
        moveToSlide(0);
    }
    
    // ... (Tu código existente de carrito continúa aquí) ...}); // Esta es la llave final del DOMContentLoaded

document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA DEL MODAL DE CARRITO ---
    
    const cartModal = document.getElementById('cart-modal');
    const openCartBtn = document.querySelector('.icon-cart'); // Asume que tu ícono tiene esta clase
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalAmount = document.getElementById('cart-total-amount');

    // Función para DIBUJAR el contenido del carrito
    function renderCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-message">El carrito está vacío.</p>';
        } else {
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.innerHTML = `
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <strong>${item.name}</strong>
                            <span>Cantidad: ${item.quantity}</span>
                        </div>
                    </div>
                    <span>$${itemTotal.toFixed(2)}</span>
                    `;
                cartItemsContainer.appendChild(itemElement);
            });
        }
        
        cartTotalAmount.textContent = `$${total.toFixed(2)}`;
    }

    // Evento para ABRIR el modal del carrito
    if (openCartBtn) {
        openCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            renderCart(); // Renderiza ANTES de mostrarlo
            cartModal.style.display = 'block';
        });
    }

    // Evento para CERRAR el modal del carrito
    if (closeCartBtn) {
        closeCartBtn.onclick = () => {
            cartModal.style.display = 'none';
        };
    }
    
    // Asegúrate de que tu función addToCart LLAME a renderCart() al final.
    // Ejemplo (afuera de DOMContentLoaded):
    /*
    function addToCart(name, price, image) {
        // ... (lógica para añadir/actualizar item en 'cart') ...
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart(); // <-- ¡Asegúrate de que esta línea esté aquí!
    }
    */
    
    // Llama a renderCart() al final del DOMContentLoaded para inicializar el resumen del checkout.
    // ...
    renderCart();
}); // Cierra el DOMContentLoaded


    // --- LÓGICA DE LOGIN Y VALIDACIÓN DE CONTRASEÑA ---
    
    // Obtener elementos del DOM
    const openLoginBtn = document.querySelector('.menu-btn'); // Asume que el botón "Iniciar Sesión" usa esta clase
    const loginModal = document.getElementById('login-modal');
    const closeLoginBtn = document.getElementById('close-login-btn');
    const loginForm = document.getElementById('login-form'); 
    const passwordInput = document.getElementById('password'); 

    // Expresión regular para validar: al menos 8 caracteres, debe contener al menos una letra y un número
    const passwordRegex = /^(?=.[A-Za-z])(?=.\d)[A-Za-z\d]{8,}$/; 

    // 1. Abrir el Modal
    if (openLoginBtn) {
        openLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'block';
        });
    }

    // 2. Cerrar el Modal
    if (closeLoginBtn) {
        closeLoginBtn.onclick = () => {
            loginModal.style.display = 'none';
        };
    }
    
    // Cerrar si se hace click fuera
    window.onclick = (event) => {
        if (event.target == loginModal) {
            loginModal.style.display = 'none';
        }
    };


    // 3. Validar la Contraseña al Enviar el Formulario
    if (loginForm && passwordInput) {
        loginForm.addEventListener('submit', function(e) {
            
            const passwordValue = passwordInput.value;

            // Verificar la longitud y el formato (letras y números)
            if (!passwordRegex.test(passwordValue)) {
                e.preventDefault(); // Detiene el envío
                
                // Muestra el mensaje de error del requerimiento
                alert("🚫 Debe completar bien la contraseña: Mínimo 8 caracteres, incluyendo letras y números.");
                
                // Estilo de error visual con tu color Rosa
                passwordInput.style.border = '2px solid #FF69B4'; 
                passwordInput.focus();
            } else {
                // Si la contraseña es válida:
                passwordInput.style.border = '1px solid #ddd'; // Vuelve al borde normal
                
                // ** AÑADIR LÓGICA DE LOGIN REAL AQUÍ **
                // e.g. loginUser(document.getElementById('email').value, passwordValue);
                
                // Por ahora, detiene el envío y simula un éxito
                e.preventDefault(); 
                alert("✅ Inicio de sesión simulado exitoso. ¡Bienvenido!");
                loginModal.style.display = 'none';
            }
        });
    }
    // ... (El resto de tu código continúa aquí) ...

    // --- LÓGICA DEL MODAL DE DETALLES DEL PRODUCTO ---
    
    // Obtener elementos del modal
    const detailModal = document.getElementById('product-detail-modal');
    const closeDetailBtn = document.getElementById('close-detail-btn');
    const detailImage = document.getElementById('detail-product-image');
    const detailName = document.getElementById('detail-product-name');
    const detailPrice = document.getElementById('detail-product-price');
    const detailDescription = document.getElementById('detail-product-description');
    const addToCartDetailBtn = document.getElementById('add-to-cart-detail-btn');
    const productSizeSelect = document.getElementById('product-size');

    // Función para mostrar el modal y cargar datos
    function showProductDetail(card) {
        // 1. Obtener la información del producto de la tarjeta
        const name = card.querySelector('h3').textContent;
        const priceText = card.querySelector('.offer-price') ? 
                          card.querySelector('.offer-price').textContent : 
                          card.querySelector('p').textContent.split(' ')[0]; // Ajusta esto a tu estructura de precio
        const image = card.querySelector('img').src;
        
        // *IMPORTANTE:* Aquí necesitas obtener la descripción del producto. 
        // Como no tienes un campo de descripción en el HTML de la tarjeta, 
        // usaremos un texto simple. Para un uso real, deberías añadir un atributo 'data-description' a tu tarjeta.
        const description = "Vestido de gala elegante confeccionado con satén de seda, ideal para eventos de noche. Presenta un corte princesa y detalles en encaje en el busto. Disponible en varios colores.";


        // 2. Inyectar la información en el modal
        detailName.textContent = name;
        detailPrice.textContent = priceText;
        detailImage.src = image;
        detailDescription.textContent = description;

        // 3. Abrir el modal
        detailModal.style.display = 'block';

        // 4. Configurar el botón de añadir al carrito dentro del modal
        addToCartDetailBtn.onclick = () => {
            const selectedSize = productSizeSelect.value;
            // Llama a tu función existente de carrito, incluyendo la talla
            // NOTA: Tu función 'addToCart' debe aceptar un parámetro de talla, si no lo hace, ajústala.
            // Por ahora, solo añadiremos el producto sin la talla en el nombre:
            
            addToCart(`${name} (Talla: ${selectedSize}), priceText, image`); 
            
            detailModal.style.display = 'none'; // Cerrar después de añadir
            alert(`${name} (Talla: ${selectedSize}) añadido  al carrito!`);
        };
    }

    // 5. ENLACE DE EVENTOS: Escuchar clics en TODAS las tarjetas de producto
    const productCards = document.querySelectorAll('.card'); 

    productCards.forEach(card => {
        // Añadir el evento al hacer clic en toda la tarjeta, o solo en la imagen si lo prefieres
        card.addEventListener('click', (e) => {
            // Prevenir que el click en el botón "Añadir" abra el modal DOS VECES
            if (!e.target.closest('.btn-add')) {
                e.preventDefault();
                showProductDetail(card);
            }
        });
    });

    // 6. Cierre del modal
    closeDetailBtn.onclick = () => {
        detailModal.style.display = 'none';
    };
    
    // Cerrar si se hace click fuera del modal
    window.onclick = (event) => {
        if (event.target == detailModal) {
            detailModal.style.display = 'none';
        }
    };
    
// --- LÓGICA DEL CHECKOUT Y RESUMEN ---
    
    // Asumimos que tienes la variable 'cart' cargada desde localStorage.
    const checkoutItemsContainer = document.getElementById('checkout-items');
    const subtotalAmountSpan = document.getElementById('subtotal-amount');
    const finalTotalAmountSpan = document.getElementById('final-total-amount');
    const shippingCostSpan = document.getElementById('shipping-cost');
    const shippingCost = 10.00; // Costo fijo de envío

    if (checkoutItemsContainer) {
        function renderCheckoutSummary() {
            checkoutItemsContainer.innerHTML = '';
            let subtotal = 0;

            if (cart.length === 0) {
                checkoutItemsContainer.innerHTML = '<p class="empty-message">Tu carrito está vacío.</p>';
            } else {
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    subtotal += itemTotal;
                    
                    const itemElement = document.createElement('div');
                    itemElement.classList.add('summary-item');
                    itemElement.innerHTML = `
                        <span>${item.name} (x${item.quantity})</span>
                        <span>$${itemTotal.toFixed(2)}</span>
                    `;
                    checkoutItemsContainer.appendChild(itemElement);
                });
            }

            const total = subtotal + shippingCost;
            
            // Actualizar totales en el resumen
            subtotalAmountSpan.textContent = `$${subtotal.toFixed(2)}`;
            shippingCostSpan.textContent = `$${shippingCost.toFixed(2)}`;
           lTotalAmountSpan.textContent = `$${total.toFixed(2)}`;
        }

        // Debes llamar a esta función cuando el carrito cambie O al cargar la página de checkout.
        // Si estás en index.html, llámala al final del DOMContentLoaded:
        // renderCheckoutSummary(); // <-- ¡Asegurate de que esta linea No este comentada!
    }
    // ... 

    // Nota: El código de validación de tarjeta de crédito ya te lo proporcioné en la respuesta anterior. fina


    // 1. Inicializar el carrito y elementos del DOM
    const cartIcon = document.querySelector('.user-icons a .fa-shopping-bag');
    const totalItemsBadge = document.createElement('span');
    totalItemsBadge.classList.add('cart-count');
    
    if (cartIcon) {
        cartIcon.parentElement.appendChild(totalItemsBadge);
    }

    const cartContainer = document.getElementById('cart-items-container');
    const subtotalDisplay = document.getElementById('cart-subtotal');
    const finalTotalDisplay = document.getElementById('cart-final-total');
    const checkoutButton = document.getElementById('checkout-button');

    // Función de formato de moneda (VERSIÓN ROBUSTA)
    function formatCurrency(amount) {
    // Asegura que el monto sea un número válido (o 0)
    const numericAmount = parseFloat(amount) || 0; 
    
    // Formatea el número a una cadena con 2 decimales y separadores de miles
    // Esta parte hace el trabajo duro y lo guarda en una variable simple
    const formattedNumber = numericAmount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    
    // Usa concatenación simple para el retorno
    return "C$ " + formattedNumber; // <--- Solución simple y robusta
}

    // --- LÓGICA DE GESTIÓN DEL CARRITO ---

    function saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
        updateCartCount();
        // Solo renderiza si el modal está abierto (o para asegurar que los totales se actualicen)
        const cartModal = document.getElementById('cart-modal');
        if (cartModal && cartModal.style.display === 'block') {
             renderCart(); 
        }
    }

    // Actualizar el contador de ítems en el icono
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        totalItemsBadge.textContent = totalItems > 0 ? totalItems : '';
        totalItemsBadge.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }

    // Añadir producto al carrito
    function addToCart(name, price, image) {
        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1,
                image: image 
            });
        }
        
        saveCart();
        alert(name + ' ha sido añadido al carrito.'); 
    }

    // Eliminar un ítem del carrito
    window.removeItem = function(itemName) {
        cart = cart.filter(item => item.name !== itemName);
        saveCart();
    };

    // Actualizar cantidad de un ítem (aumentar o disminuir)
    window.updateQuantity = function(itemName, change) {
        const item = cart.find(i => i.name === itemName);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                // Si la cantidad es 0 o menos, eliminar el ítem
                removeItem(itemName);
            } else {
                saveCart();
            }
        }
    };

    // --- LÓGICA DE VISUALIZACIÓN (RENDERIZADO) ---
    
    window.renderCart = function() { // Se hace global para que el HTML lo pueda llamar
        if (!cartContainer) return;
        
        cartContainer.innerHTML = '';
        let subtotal = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p class="empty-cart-message">Tu carrito está vacío.</p>';
            checkoutButton.disabled = true;
            subtotalDisplay.textContent = formatCurrency(0);
            finalTotalDisplay.textContent = formatCurrency(0);
            return;
        }

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            
            // Reemplazar comillas simples para evitar errores en onclick
            const safeItemName = item.name.replace(/'/g, "\\'"); 
            
            // Creación del HTML para cada producto
            itemElement.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${formatCurrency(item.price)} x ${item.quantity} = <strong>${formatCurrency(itemTotal)}</strong></p>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${safeItemName}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${safeItemName}', 1)">+</button>
                    </div>
                    <a href="#" class="remove-item" onclick="removeItem('${safeItemName}')">Eliminar</a>
                </div>
            `;
            cartContainer.appendChild(itemElement);
        });

        // Actualizar totales y botón de pagar
        const finalTotal = subtotal; 
        subtotalDisplay.textContent = formatCurrency(subtotal);
        finalTotalDisplay.textContent = formatCurrency(finalTotal);
        checkoutButton.disabled = false;
        
        // Simulación del botón de pagar
        checkoutButton.onclick = () => {
             // CORRECCIÓN FINAL: Usando concatenación simple en la alerta
             const totalPago = formatCurrency(finalTotal);
             alert("Procesando pago de " + totalPago + "... ¡Gracias por tu compra!");
             
             cart = []; // Vaciar carrito después del "pago"
             saveCart(); 
             // Cerrar el modal después del pago
             const cartModal = document.getElementById('cart-modal');
             if (cartModal) cartModal.style.display = "none";
        };
    }

    // --- ENLACE DE EVENTOS AL DOM ---

    // Escuchar clics en todos los botones de "Añadir al carrito"
    const addButtons = document.querySelectorAll('.btn-add');
    
    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); 
            const card = e.target.closest('.card');
            
            const productName = card.querySelector('h3').textContent.split('(')[0].trim();
            
            // Usa el atributo 'src' de la imagen si está disponible, o una ruta predeterminada
            let productImage = card.querySelector('img') ? card.querySelector('img').src : 'imagen/default.png';

            let productPriceText;
            
            // Lógica para obtener el precio, manejando precio normal y de oferta
            if (card.classList.contains('card-offer')) {
                productPriceText = card.querySelector('.offer-price').textContent;
            } else {
                // Buscar precio en p dentro de .card-product
                const priceElement = card.querySelector('.card-product p');
                productPriceText = priceElement ? priceElement.textContent : 'C$ 0.00';
            }
            
            // Limpiar y convertir el precio a número
            const priceString = productPriceText.replace('Precio:', '').replace('C$', '').trim();
            // Limpia comas o puntos usados como separadores de miles
            const productPrice = parseFloat(priceString.replace(/,/g, '')); 

            // Manejar si el precio no se pudo parsear
            if (isNaN(productPrice) || productPrice <= 0) {
                 console.error('Error al obtener el precio del producto:', productName, productPriceText);
                 alert('No se pudo añadir el producto al carrito. Precio inválido.');
                 return;
            }

            addToCart(productName, productPrice, productImage);
        });
    });

    // Inicializar el contador al cargar la página
    updateCartCount(); 


