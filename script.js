document.addEventListener('DOMContentLoaded', function() {
    const svgContainer = document.getElementById('svg-container');
    const colorBoard = document.getElementById('color-board');

    // Referencias a los 5 botones de control
    const cuelloSuperiorBtn = document.getElementById('cuello-superior-btn');
    const cuelloInferiorBtn = document.getElementById('cuello-inferior-btn');
    const puñoSuperiorBtn = document.getElementById('puño-superior-btn');
    const puñoInferiorBtn = document.getElementById('puño-inferior-btn');
    const troncoBtn = document.getElementById('tronco-btn');

    let svgElement = null;
    let originalSvgContent = null;
    
    // IDs del SVG EXACTAMENTE como están en el archivo (basado en lo que proporcionaste)
    const sectionIds = {
        cuelloSuperior: ['cuellosuperiorderecho', 'cuellosuperiorizquierdo'],
        cuelloInferior: ['cuelloinferiorizquierdo', 'cuelloinferiorderecho'],  // NOTA: orden diferente
        puñoSuperior: ['puñosuperiorizquierdo', 'puñosuperiorderecho'],
        puñoInferior: ['puñoinferiorizquierdo', 'puñoinferiorderecho'],
        tronco: ['tronco']
    };
    
    // DEBUG: Mostrar todos los IDs
    console.log("IDs configurados en sectionIds:", sectionIds);
    
    // Todos los IDs en un solo array para fácil acceso
    const allIds = [
        ...sectionIds.cuelloSuperior,
        ...sectionIds.cuelloInferior,
        ...sectionIds.puñoSuperior,
        ...sectionIds.puñoInferior,
        ...sectionIds.tronco
    ];
    
    console.log("Todos los IDs configurados:", allIds);
    
    // Colores predefinidos del tablero
    const colors = [
        { "nombre": "GRIS MELANGE", "hexadecimal": "#cccccc" },
        { "nombre": "FUCSIA", "hexadecimal": "#ff0165" },
        { "nombre": "VERDE MILITAR", "hexadecimal": "#69775e" },
        { "nombre": "CELESTE CIELO", "hexadecimal": "#c1ffff" },
        { "nombre": "AZUL MARINO", "hexadecimal": "#000066" },
        { "nombre": "BEIGE", "hexadecimal": "#ecdfcf" },
        { "nombre": "BLANCO", "hexadecimal": "#ffffff" },
        { "nombre": "CRUDO", "hexadecimal": "#e7e7e7" },
        { "nombre": "VERDE INGLÉS", "hexadecimal": "#2d5849" },
        { "nombre": "NARANJA", "hexadecimal": "#ff6600" },
        { "nombre": "NEGRO", "hexadecimal": "#000000" },
        { "nombre": "LADRILLO", "hexadecimal": "#cc6732" },
        { "nombre": "GRIS TOPO", "hexadecimal": "#4d4d4d" },
        { "nombre": "PETRÓLEO", "hexadecimal": "#007078" },
        { "nombre": "AZUL FRANCIA", "hexadecimal": "#3461b4" },
        { "nombre": "ROSA BEBÉ", "hexadecimal": "#ffa6d2" },
        { "nombre": "BORDÓ", "hexadecimal": "#800000" },
        { "nombre": "CREMA", "hexadecimal": "#ffe4c9" },
        { "nombre": "CHOCOLATE", "hexadecimal": "#663100" },
        { "nombre": "VERDE LORO", "hexadecimal": "#9acc32" }
    ];
    
    // Botón activo actual (por defecto cuello superior)
    let activeControlBtn = cuelloSuperiorBtn;
    let activeControlName = "Cuellos Superiores";
    
    // Colores actuales para cada sección
    const currentColors = {
        cuelloSuperior: "#0f630a",
        cuelloInferior: "#0066cc",
        puñoSuperior: "#cc3300",
        puñoInferior: "#663399",
        tronco: "#000000"
    };
    
    // Para rastrear las definiciones SVG originales
    let svgDefs = null;
    let originalImages = {};
    let maskCounter = 0;

    // Inicializar tablero de colores
    function initializeColorBoard() {
        colorBoard.innerHTML = '';
        
        colors.forEach(colorData => {
            const colorItem = document.createElement('div');
            colorItem.className = 'color-item';
            
            const colorPreview = document.createElement('div');
            colorPreview.className = 'color-preview';
            colorPreview.style.backgroundColor = colorData.hexadecimal;
            
            const colorName = document.createElement('span');
            colorName.className = 'color-name';
            colorName.textContent = colorData.nombre;
            
            colorItem.appendChild(colorPreview);
            colorItem.appendChild(colorName);
            
            colorItem.addEventListener('click', () => {
                console.log(`Color seleccionado: ${colorData.nombre} (${colorData.hexadecimal})`);
                console.log(`Sección activa: ${activeControlName}`);
                
                // Remover selección de todos los items
                document.querySelectorAll('.color-item').forEach(item => {
                    item.classList.remove('selected');
                });
                
                // Añadir selección al item clickeado
                colorItem.classList.add('selected');
                
                // Obtener el color seleccionado
                const selectedColor = colorData.hexadecimal;
                
                // Actualizar el color de la sección activa
                updateSectionColor(activeControlName, selectedColor);
                
                // Aplicar el color a los elementos correspondientes
                applyColorToActiveSection(selectedColor);
            });
            
            colorBoard.appendChild(colorItem);
        });
    }

    // Cargar SVG por defecto
    loadDefaultSVG();
    
    // Inicializar tablero de colores
    initializeColorBoard();
    
    // Inicializar colores de los botones
    cuelloSuperiorBtn.style.backgroundColor = currentColors.cuelloSuperior;
    cuelloInferiorBtn.style.backgroundColor = currentColors.cuelloInferior;
    puñoSuperiorBtn.style.backgroundColor = currentColors.puñoSuperior;
    puñoInferiorBtn.style.backgroundColor = currentColors.puñoInferior;
    troncoBtn.style.backgroundColor = currentColors.tronco;

    // Función para actualizar el color de una sección
    function updateSectionColor(sectionName, color) {
        console.log(`Actualizando color de ${sectionName} a ${color}`);
        
        switch(sectionName) {
            case "Cuellos Superiores":
                currentColors.cuelloSuperior = color;
                cuelloSuperiorBtn.style.backgroundColor = color;
                break;
            case "Cuellos Inferiores":
                currentColors.cuelloInferior = color;
                cuelloInferiorBtn.style.backgroundColor = color;
                break;
            case "Puños Superiores":
                currentColors.puñoSuperior = color;
                puñoSuperiorBtn.style.backgroundColor = color;
                break;
            case "Puños Inferiores":
                currentColors.puñoInferior = color;
                puñoInferiorBtn.style.backgroundColor = color;
                break;
            case "Tronco":
                currentColors.tronco = color;
                troncoBtn.style.backgroundColor = color;
                break;
        }
    }

    // Función para cambiar el botón activo
    function setActiveButton(button, sectionName) {
        console.log(`Cambiando a sección: ${sectionName}`);
        
        // Remover clase activa de todos los botones
        [cuelloSuperiorBtn, cuelloInferiorBtn, puñoSuperiorBtn, puñoInferiorBtn, troncoBtn].forEach(btn => {
            btn.classList.remove('selected-control');
        });
        
        // Agregar clase activa al botón clickeado
        button.classList.add('selected-control');
        
        // Actualizar botón activo
        activeControlBtn = button;
        activeControlName = sectionName;
    }

    // Event listeners para los botones de control
    cuelloSuperiorBtn.addEventListener('click', function() {
        setActiveButton(cuelloSuperiorBtn, "Cuellos Superiores");
    });

    cuelloInferiorBtn.addEventListener('click', function() {
        setActiveButton(cuelloInferiorBtn, "Cuellos Inferiores");
    });

    puñoSuperiorBtn.addEventListener('click', function() {
        setActiveButton(puñoSuperiorBtn, "Puños Superiores");
    });

    puñoInferiorBtn.addEventListener('click', function() {
        setActiveButton(puñoInferiorBtn, "Puños Inferiores");
    });

    troncoBtn.addEventListener('click', function() {
        setActiveButton(troncoBtn, "Tronco");
    });

    // Cargar SVG desde contenido
    function loadSvgFromContent(svgContent) {
        try {
            // Guardar el contenido original para restablecer
            originalSvgContent = svgContent;
            
            // Limpiar el contenedor
            svgContainer.innerHTML = '';
            
            // Insertar el SVG en el contenedor
            svgContainer.innerHTML = svgContent;
            svgElement = svgContainer.querySelector('svg');
            
            console.log("SVG cargado, elemento encontrado:", svgElement ? "Sí" : "No");
            
            // Asegurarse de que el SVG sea responsive
            if (svgElement) {
                svgElement.classList.add('svg-preview');
                
                // Encontrar o crear las definiciones SVG
                svgDefs = svgElement.querySelector('defs');
                if (!svgDefs) {
                    svgDefs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
                    svgElement.insertBefore(svgDefs, svgElement.firstChild);
                }
                
                console.log("Buscando IDs en el SVG...");
                
                // DEBUG: Verificar qué IDs existen realmente en el SVG
                allIds.forEach(id => {
                    const element = document.getElementById(id);
                    console.log(`ID: "${id}" encontrado:`, element ? "Sí" : "No");
                    if (element) {
                        console.log(`  Tipo de elemento: ${element.tagName}`);
                    }
                });
                
                // Verificar TODOS los elementos con ID en el SVG
                const allElementsWithId = svgElement.querySelectorAll('[id]');
                console.log("Todos los elementos con ID en el SVG:");
                allElementsWithId.forEach(el => {
                    console.log(`  - ${el.id}: ${el.tagName}`);
                });
                
                // Guardar referencias a las imágenes originales
                allIds.forEach(id => {
                    const imgElement = document.getElementById(id);
                    if (imgElement) {
                        console.log(`Procesando elemento ${id}...`);
                        originalImages[id] = {
                            href: imgElement.getAttribute('xlink:href') || imgElement.getAttribute('href'),
                            width: imgElement.getAttribute('width'),
                            height: imgElement.getAttribute('height'),
                            preserveAspectRatio: imgElement.getAttribute('preserveAspectRatio'),
                            clipPath: imgElement.getAttribute('clip-path'),
                            element: imgElement,
                            tagName: imgElement.tagName
                        };
                        console.log(`  Guardado: ${id} (${imgElement.tagName})`);
                    } else {
                        console.log(`  ADVERTENCIA: Elemento ${id} no encontrado en el SVG`);
                    }
                });
                
                console.log("Original images guardadas:", Object.keys(originalImages));
                
                // Aplicar colores iniciales a todas las secciones
                console.log("Aplicando colores iniciales...");
                applyColorToSection('cuelloSuperior', currentColors.cuelloSuperior);
                applyColorToSection('cuelloInferior', currentColors.cuelloInferior);
                applyColorToSection('puñoSuperior', currentColors.puñoSuperior);
                applyColorToSection('puñoInferior', currentColors.puñoInferior);
                applyColorToSection('tronco', currentColors.tronco);
                
                console.log("Carga de SVG completada");
            }
        } catch (error) {
            console.error('Error al procesar el SVG:', error);
        }
    }
    
    // Función para aplicar color a una sección específica
    function applyColorToSection(sectionKey, color) {
        console.log(`Aplicando color ${color} a sección ${sectionKey}`);
        
        const elementIds = sectionIds[sectionKey];
        if (!elementIds) {
            console.log(`  ERROR: sectionKey "${sectionKey}" no encontrado en sectionIds`);
            return;
        }
        
        console.log(`  IDs para esta sección:`, elementIds);
        
        let appliedCount = 0;
        elementIds.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                console.log(`  Aplicando a ${id}...`);
                applyColorMatrixFilter(element, color, id);
                appliedCount++;
            } else {
                console.log(`  ADVERTENCIA: Elemento ${id} no encontrado`);
            }
        });
        
        console.log(`  Total aplicado: ${appliedCount}/${elementIds.length} elementos`);
    }
    
    // Función para aplicar color a la sección activa
    function applyColorToActiveSection(color) {
        console.log(`=== APLICANDO COLOR A SECCIÓN ACTIVA ===`);
        console.log(`Sección activa: ${activeControlName}`);
        console.log(`Color: ${color}`);
        
        // Determinar qué sección está activa
        let sectionKey = '';
        switch(activeControlName) {
            case "Cuellos Superiores":
                sectionKey = 'cuelloSuperior';
                break;
            case "Cuellos Inferiores":
                sectionKey = 'cuelloInferior';
                break;
            case "Puños Superiores":
                sectionKey = 'puñoSuperior';
                break;
            case "Puños Inferiores":
                sectionKey = 'puñoInferior';
                break;
            case "Tronco":
                sectionKey = 'tronco';
                break;
        }
        
        console.log(`Section key: ${sectionKey}`);
        
        if (sectionKey) {
            applyColorToSection(sectionKey, color);
        } else {
            console.log("ERROR: No se pudo determinar la sección key");
        }
    }
    
    // Aplicar filtro de matriz de color para cambiar el tono
    function applyColorMatrixFilter(element, color, elementId) {
        console.log(`  Creando filtro para ${elementId} con color ${color}`);
        
        // Convertir hex a RGB
        const rgb = hexToRgb(color);
        if (!rgb) {
            console.log(`  ERROR: No se pudo convertir el color ${color} a RGB`);
            return;
        }
        
        // Crear un filtro de matriz de color personalizado
        const filterId = `colorfilter-${elementId}-${Date.now()}`;
        
        console.log(`  Filter ID: ${filterId}`);
        
        // Remover filtros anteriores para este elemento
        const oldFilters = svgDefs.querySelectorAll(`[id^="colorfilter-${elementId}-"]`);
        console.log(`  Filtros anteriores encontrados: ${oldFilters.length}`);
        
        oldFilters.forEach(filter => {
            if (filter.parentNode === svgDefs) {
                svgDefs.removeChild(filter);
                console.log(`    Filtro ${filter.id} removido`);
            }
        });
        
        // Normalizar valores RGB
        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;
        
        // Crear matriz que preserve la luminancia pero aplique el nuevo color
        const matrix = [
            r, 0, 0, 0, 0,
            0, g, 0, 0, 0,
            0, 0, b, 0, 0,
            0, 0, 0, 1, 0
        ].join(' ');
        
        console.log(`  Matriz de color aplicada: ${matrix}`);
        
        const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
        filter.setAttribute('id', filterId);
        filter.setAttribute('color-interpolation-filters', 'sRGB');
        
        const feColorMatrix = document.createElementNS('http://www.w3.org/2000/svg', 'feColorMatrix');
        feColorMatrix.setAttribute('type', 'matrix');
        feColorMatrix.setAttribute('values', matrix);
        
        filter.appendChild(feColorMatrix);
        svgDefs.appendChild(filter);
        
        // Aplicar el filtro al elemento
        element.setAttribute('filter', `url(#${filterId})`);
        
        // Guardar referencia al filtro
        element.dataset.colorFilter = filterId;
        
        console.log(`  Filtro aplicado exitosamente a ${elementId}`);
        
        // Verificar que el filtro se aplicó
        const appliedFilter = element.getAttribute('filter');
        console.log(`  Atributo filter después de aplicar: ${appliedFilter}`);
    }
    
    // Función para convertir hex a RGB
    function hexToRgb(hex) {
        // Eliminar el # si existe
        hex = hex.replace('#', '');
        
        // Convertir 3-digit hex a 6-digit
        if (hex.length === 3) {
            hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
        }
        
        // Parsear valores
        const result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        if (!result) {
            console.log(`ERROR en hexToRgb: formato hex inválido: ${hex}`);
            return null;
        }
        
        return {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        };
    }
    
    // Función para cargar SVG por defecto
    function loadDefaultSVG() {
        console.log("Cargando SVG por defecto...");
        
        fetch('franela33.svg')
            .then(response => {
                console.log("Respuesta de fetch:", response.status, response.statusText);
                if (!response.ok) {
                    throw new Error(`Network response was not ok: ${response.status} ${response.statusText}`);
                }
                return response.text();
            })
            .then(svgContent => {
                console.log("SVG cargado, longitud:", svgContent.length);
                loadSvgFromContent(svgContent);
            })
            .catch(error => {
                console.error('Error al cargar el SVG por defecto:', error);
                svgContainer.innerHTML = `<div class="loading"><p>Error al cargar el SVG. Asegúrate de que el archivo 'franela33.svg' existe.</p></div>`;
            });
    }
});