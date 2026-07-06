/* ===================================
   REGISTRO DEPORTIVO ESCOLAR
   Archivo: script.js
   Descripción: Lógica de validación, interactividad y efectos
   =================================== */

// ===================================
// UTILIDADES GENERALES
// ===================================

/**
 * Función para mostrar/ocultar contraseña en login
 */
function togglePasswordLogin() {
    const passwordInput = document.getElementById('loginPassword');
    const button = event.target;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        button.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        button.textContent = '👁️';
    }
}

/**
 * Función para mostrar/ocultar contraseña en registro
 */
function togglePasswordRegistro() {
    const passwordInput = document.getElementById('registroPassword');
    const button = event.target;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        button.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        button.textContent = '👁️';
    }
}

/**
 * Función para mostrar/ocultar confirmación de contraseña
 */
function togglePasswordConfirm() {
    const confirmInput = document.getElementById('registroConfirm');
    const button = event.target;
    
    if (confirmInput.type === 'password') {
        confirmInput.type = 'text';
        button.textContent = '🙈';
    } else {
        confirmInput.type = 'password';
        button.textContent = '👁️';
    }
}

/**
 * Función para mostrar mensajes de error
 */
function mostrarError(elementId, mensaje) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = mensaje;
        errorElement.classList.add('show');
    }
}

/**
 * Función para limpiar mensajes de error
 */
function limpiarError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

/**
 * Función para validar email
 */
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Función para validar contraseña fuerte
 */
function validarContraseña(password) {
    // Mínimo 8 caracteres, al menos una mayúscula, una minúscula y un número
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
}

/**
 * Función para calcular la fortaleza de la contraseña
 */
function calcularFortalezaContraseña(password) {
    let fortaleza = 0;
    
    if (password.length >= 8) fortaleza += 25;
    if (password.length >= 12) fortaleza += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) fortaleza += 25;
    if (/\d/.test(password)) fortaleza += 15;
    if (/[!@#$%^&*]/.test(password)) fortaleza += 10;
    
    return Math.min(fortaleza, 100);
}

/**
 * Función para actualizar la barra de fortaleza de contraseña
 */
function actualizarFortalezaContraseña(password) {
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthBar || !strengthText) return;
    
    const fortaleza = calcularFortalezaContraseña(password);
    const barElement = strengthBar.querySelector('::after') || strengthBar;
    
    let color = '#ef4444'; // Rojo
    let texto = 'Débil';
    
    if (fortaleza >= 75) {
        color = '#10b981'; // Verde
        texto = 'Fuerte';
    } else if (fortaleza >= 50) {
        color = '#f59e0b'; // Amarillo
        texto = 'Media';
    }
    
    strengthBar.style.background = `linear-gradient(to right, ${color} 0%, ${color} ${fortaleza}%, #e5e7eb ${fortaleza}%, #e5e7eb 100%)`;
    strengthText.textContent = texto;
    strengthText.style.color = color;
}

// ===================================
// VALIDACIÓN DE FORMULARIO DE LOGIN
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Validación del formulario de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            
            // Limpiar errores previos
            limpiarError('emailError');
            limpiarError('passwordError');
            
            let esValido = true;
            
            // Validar email
            if (!email) {
                mostrarError('emailError', 'El correo es requerido');
                esValido = false;
            } else if (!validarEmail(email)) {
                mostrarError('emailError', 'Ingresa un correo válido');
                esValido = false;
            }
            
            // Validar contraseña
            if (!password) {
                mostrarError('passwordError', 'La contraseña es requerida');
                esValido = false;
            } else if (password.length < 6) {
                mostrarError('passwordError', 'La contraseña debe tener al menos 6 caracteres');
                esValido = false;
            }
            
            // Si todo es válido
            if (esValido) {
                // Mostrar mensaje de éxito
                const successMessage = document.getElementById('successMessage');
                if (successMessage) {
                    successMessage.style.display = 'block';
                    
                    // Simular envío del formulario
                    setTimeout(() => {
                        alert('¡Sesión iniciada correctamente!\\nBienvenido: ' + email);
                        // Aquí iría la redirección o envío real del formulario
                        // window.location.href = 'dashboard.html';
                        loginForm.reset();
                        successMessage.style.display = 'none';
                    }, 1500);
                }
            }
        });
        
        // Validación en tiempo real para email
        const loginEmailInput = document.getElementById('loginEmail');
        if (loginEmailInput) {
            loginEmailInput.addEventListener('blur', function() {
                if (this.value && !validarEmail(this.value)) {
                    mostrarError('emailError', 'Correo inválido');
                } else {
                    limpiarError('emailError');
                }
            });
        }
    }
    
    // ===================================
    // VALIDACIÓN DE FORMULARIO DE REGISTRO
    // ===================================
    
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores
            const nombre = document.getElementById('registroNombre').value.trim();
            const email = document.getElementById('registroEmail').value.trim();
            const password = document.getElementById('registroPassword').value;
            const confirmPassword = document.getElementById('registroConfirm').value;
            const terminos = document.getElementById('terminos').checked;
            
            // Limpiar errores previos
            limpiarError('nombreError');
            limpiarError('emailRegistroError');
            limpiarError('passwordRegistroError');
            limpiarError('confirmError');
            limpiarError('terminosError');
            
            let esValido = true;
            
            // Validar nombre
            if (!nombre) {
                mostrarError('nombreError', 'El nombre es requerido');
                esValido = false;
            } else if (nombre.length < 3) {
                mostrarError('nombreError', 'El nombre debe tener al menos 3 caracteres');
                esValido = false;
            }
            
            // Validar email
            if (!email) {
                mostrarError('emailRegistroError', 'El correo es requerido');
                esValido = false;
            } else if (!validarEmail(email)) {
                mostrarError('emailRegistroError', 'Ingresa un correo válido');
                esValido = false;
            }
            
            // Validar contraseña
            if (!password) {
                mostrarError('passwordRegistroError', 'La contraseña es requerida');
                esValido = false;
            } else if (password.length < 8) {
                mostrarError('passwordRegistroError', 'La contraseña debe tener al menos 8 caracteres');
                esValido = false;
            } else if (!validarContraseña(password)) {
                mostrarError('passwordRegistroError', 'Debe incluir mayúscula, minúscula y número');
                esValido = false;
            }
            
            // Validar confirmación de contraseña
            if (!confirmPassword) {
                mostrarError('confirmError', 'Confirma tu contraseña');
                esValido = false;
            } else if (password !== confirmPassword) {
                mostrarError('confirmError', 'Las contraseñas no coinciden');
                esValido = false;
            }
            
            // Validar términos
            if (!terminos) {
                mostrarError('terminosError', 'Debes aceptar los términos y condiciones');
                esValido = false;
            }
            
            // Si todo es válido
            if (esValido) {
                const successMessage = document.getElementById('successMessageRegistro');
                if (successMessage) {
                    successMessage.style.display = 'block';
                    
                    // Simular envío del formulario
                    setTimeout(() => {
                        alert('¡Cuenta creada correctamente!\\nBienvenido: ' + nombre + '\\nCorreo: ' + email);
                        registroForm.reset();
                        successMessage.style.display = 'none';
                        // Aquí iría la redirección
                        // window.location.href = 'login.html';
                    }, 1500);
                }
            }
        });
        
        // Validación en tiempo real para contraseña
        const passwordInput = document.getElementById('registroPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                actualizarFortalezaContraseña(this.value);
            });
            
            passwordInput.addEventListener('blur', function() {
                if (this.value && !validarContraseña(this.value)) {
                    mostrarError('passwordRegistroError', 'Contraseña débil');
                } else if (this.value) {
                    limpiarError('passwordRegistroError');
                }
            });
        }
        
        // Validación en tiempo real para email
        const emailRegistroInput = document.getElementById('registroEmail');
        if (emailRegistroInput) {
            emailRegistroInput.addEventListener('blur', function() {
                if (this.value && !validarEmail(this.value)) {
                    mostrarError('emailRegistroError', 'Correo inválido');
                } else {
                    limpiarError('emailRegistroError');
                }
            });
        }
        
        // Validación en tiempo real para confirmación de contraseña
        const confirmInput = document.getElementById('registroConfirm');
        if (confirmInput) {
            confirmInput.addEventListener('blur', function() {
                const password = document.getElementById('registroPassword').value;
                if (this.value && this.value !== password) {
                    mostrarError('confirmError', 'Las contraseñas no coinciden');
                } else {
                    limpiarError('confirmError');
                }
            });
        }
    }
    
    // ===================================
    // FILTRADO DE GALERÍA
    // ===================================
    
    const filtroButtons = document.querySelectorAll('.filtro-btn');
    const partidoCards = document.querySelectorAll('.partido-card');
    
    if (filtroButtons.length > 0) {
        filtroButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filtro = this.getAttribute('data-filtro');

                // Actualizar botón activo
                filtroButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Filtrar tarjetas (galería exclusiva de FÚTBOL)
                partidoCards.forEach(card => {
                    const categoria = card.getAttribute('data-categoria');
                    const mostrar = (filtro === 'todos' || filtro === 'futbol') && categoria === 'futbol';

                    if (mostrar) {
                        card.style.display = 'block';
                        // Agregar animación
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ===================================
    // MENÚ HAMBURGUESA (MÓVIL)
    // ===================================
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
    
    // ===================================
    // SCROLL SUAVE PARA ENLACES
    // ===================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ===================================
    // EFECTOS DE SCROLL
    // ===================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos animados
    document.querySelectorAll('.presentacion-card, .tarjeta-info-item, .testimonio-card, .miembro-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // ===================================
    // NAVBAR STICKY CON SOMBRA
    // ===================================
    
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // ===================================
    // CONTADOR ANIMADO
    // ===================================
    
    function animarNumeros() {
        const numeros = document.querySelectorAll('.logro-numero, .stat-numero');
        
        numeros.forEach(numero => {
            const valor = parseInt(numero.textContent);
            const incremento = valor / 50;
            let contador = 0;
            
            const intervalo = setInterval(() => {
                contador += incremento;
                if (contador >= valor) {
                    numero.textContent = valor;
                    clearInterval(intervalo);
                } else {
                    numero.textContent = Math.floor(contador);
                }
            }, 30);
        });
    }
    
    // Ejecutar animación cuando se ve la sección
    const logrosSection = document.querySelector('.logros');
    if (logrosSection) {
        const observerLogros = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animado')) {
                    animarNumeros();
                    entry.target.classList.add('animado');
                }
            });
        }, { threshold: 0.5 });
        
        observerLogros.observe(logrosSection);
    }
    
    // ===================================
    // ALMACENAMIENTO LOCAL
    // ===================================
    
    // Guardar preferencias del usuario
    function guardarPreferencias() {
        const rememberMe = document.getElementById('rememberMe');
        const email = document.getElementById('loginEmail');
        
        if (rememberMe && email) {
            rememberMe.addEventListener('change', function() {
                if (this.checked) {
                    localStorage.setItem('recordarEmail', email.value);
                } else {
                    localStorage.removeItem('recordarEmail');
                }
            });
        }
    }
    
    // Cargar preferencias guardadas
    function cargarPreferencias() {
        const email = localStorage.getItem('recordarEmail');
        if (email) {
            const loginEmail = document.getElementById('loginEmail');
            const rememberMe = document.getElementById('rememberMe');
            if (loginEmail) loginEmail.value = email;
            if (rememberMe) rememberMe.checked = true;
        }
    }
    
    cargarPreferencias();
    guardarPreferencias();
    
    // ===================================
    // VALIDACIÓN DE FORMULARIOS EN TIEMPO REAL
    // ===================================
    
    // Validar nombre en tiempo real
    const nombreInput = document.getElementById('registroNombre');
    if (nombreInput) {
        nombreInput.addEventListener('input', function() {
            if (this.value.length < 3 && this.value.length > 0) {
                mostrarError('nombreError', 'Mínimo 3 caracteres');
            } else {
                limpiarError('nombreError');
            }
        });
    }
    
    console.log('✓ Script cargado correctamente');
});

// ===================================
// FUNCIONES GLOBALES
// ===================================

/**
 * Función para enviar formularios (simulado)
 */
function enviarFormulario(nombreFormulario) {
    console.log('Enviando formulario:', nombreFormulario);
    alert('Formulario enviado: ' + nombreFormulario);
}

/**
 * Función para cerrar sesión
 */
function cerrarSesion() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        localStorage.removeItem('recordarEmail');
        window.location.href = 'index.html';
    }
}

/**
 * Función para ir a una página específica
 */
function irA(pagina) {
    window.location.href = pagina;
}
