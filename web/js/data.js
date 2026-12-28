/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */


// ============================================
// DATOS DE PRODUCTOS
// ============================================

const GOLD_SURCHARGE = 120;

const PRODUCTS = [
    {
        id: 1,
        name: 'Anillo Solitario Eternity',
        category: 'Anillos',
        basePrice: 180,
        description: 'Diseño atemporal con engaste clásico, perfecto para momentos únicos. Acabado espejo de alta precisión.',
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&auto=format',
        canEngrave: true,
        needsFabrication: true,
        materials: ['Plata 925', 'Oro 18K'],
        sizes: ['Talla 5 (15.7 mm)', 'Talla 6 (16.5 mm)', 'Talla 7 (17.3 mm)', 'Talla 8 (18.2 mm)', 'Talla 9 (19.0 mm)', 'Talla 10 (19.8 mm)']
    },
    {
        id: 2,
        name: 'Anillo Bandas Entrelazadas',
        category: 'Anillos',
        basePrice: 210,
        description: 'Tres bandas entrelazadas que simbolizan pasado, presente y futuro. Textura trenzada artesanal.',
        image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=600&h=600&fit=crop&auto=format',
        canEngrave: true,
        needsFabrication: true,
        materials: ['Plata 925', 'Oro 18K'],
        sizes: ['Talla 5 (15.7 mm)', 'Talla 6 (16.5 mm)', 'Talla 7 (17.3 mm)', 'Talla 8 (18.2 mm)', 'Talla 9 (19.0 mm)', 'Talla 10 (19.8 mm)']
    },
    {
        id: 3,
        name: 'Anillo Diamante Pavé',
        category: 'Anillos',
        basePrice: 320,
        description: 'Zircones pavé engastados a mano a lo largo de la banda. Destellos desde cualquier ángulo.',
        image: 'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=600&h=600&fit=crop&auto=format',
        canEngrave: false,
        needsFabrication: true,
        materials: ['Plata 925', 'Oro 18K'],
        sizes: ['Talla 5 (15.7 mm)', 'Talla 6 (16.5 mm)', 'Talla 7 (17.3 mm)', 'Talla 8 (18.2 mm)', 'Talla 9 (19.0 mm)']
    },
    {
        id: 4,
        name: 'Anillo Signet Grabado',
        category: 'Anillos',
        basePrice: 160,
        description: 'Sello clásico con superficie plana ideal para grabados personalizados de iniciales o fechas.',
        image: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=600&h=600&fit=crop&auto=format',
        canEngrave: true,
        needsFabrication: true,
        materials: ['Plata 925', 'Oro 18K'],
        sizes: ['Talla 6 (16.5 mm)', 'Talla 7 (17.3 mm)', 'Talla 8 (18.2 mm)', 'Talla 9 (19.0 mm)', 'Talla 10 (19.8 mm)', 'Talla 11 (20.6 mm)']
    },
    {
        id: 5,
        name: 'Collar Cadena Veneciana',
        category: 'Collares',
        basePrice: 145,
        description: 'Cadena veneciana de eslabones cuadrados con cierre lobster. Largo 45 cm regulable a 40 cm.',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&auto=format',
        canEngrave: false,
        needsFabrication: false,
        materials: ['Plata 925', 'Oro 18K']
    },
    {
        id: 6,
        name: 'Collar Nombre Personalizado',
        category: 'Collares',
        basePrice: 195,
        description: 'Nombre o palabra en letras cursivas cortadas con láser. Colgante con cadena fina incluida.',
        image: 'https://images.unsplash.com/photo-1675113495242-09e2616a4aa2?w=600&h=600&fit=crop&auto=format',
        canEngrave: true,
        needsFabrication: true,
        materials: ['Plata 925', 'Oro 18K']
    },
    {
        id: 7,
        name: 'Pulsera Esclava Lisa',
        category: 'Pulseras',
        basePrice: 130,
        description: 'Esclava de perfil redondeado con acabado satinado exterior y pulido interior. Cierre de presión.',
        image: 'https://images.unsplash.com/photo-1633810542706-90e5ff7557be?w=600&h=600&fit=crop&auto=format',
        canEngrave: true,
        needsFabrication: false,
        materials: ['Plata 925', 'Oro 18K']
    },
    {
        id: 8,
        name: 'Pulsera Cadena Figaro',
        category: 'Pulseras',
        basePrice: 115,
        description: 'Cadena figaro clásica de 19 cm con dije de corazón integrado. Broche de seguridad reforzado.',
        image: 'https://images.unsplash.com/photo-1673131158656-84601f4d00ea?w=600&h=600&fit=crop&auto=format',
        canEngrave: false,
        needsFabrication: false,
        materials: ['Plata 925', 'Oro 18K']
    },
    {
        id: 9,
        name: 'Set Personalizado Pareja',
        category: 'Personalizados',
        basePrice: 340,
        description: 'Par de anillos o pulseras coordinados con grabado complementario. Presentación en caja de regalo.',
        image: 'https://images.unsplash.com/photo-1679156271420-e6c596e9c10a?w=600&h=600&fit=crop&auto=format',
        canEngrave: true,
        needsFabrication: true,
        materials: ['Plata 925', 'Oro 18K'],
        sizes: ['Talla 6 (16.5 mm)', 'Talla 7 (17.3 mm)', 'Talla 8 (18.2 mm)', 'Talla 9 (19.0 mm)']
    }
];

// ============================================
// PASOS DEL TRACKING
// ============================================

const STATUS_STEPS = [
    { key: 'pago',        label: 'Pago confirmado', sub: 'Orden generada' },
    { key: 'fabricacion', label: 'En fabricación',  sub: 'Taller artesanal' },
    { key: 'empaquetado', label: 'Empaquetando',    sub: 'Preparando envío' },
    { key: 'entregado',   label: 'En camino',       sub: 'Con el courier' }
];

const STATUS_INDEX = {
    fabricacion: 1,
    stock: 2,
    empaquetado: 2,
    entregado: 3
};

// ============================================
// HELPERS
// ============================================

function formatPrice(price) {
    return 'S/ ' + price.toFixed(2);
}

function generateOrderId() {
    return 'VJ-' + Math.random().toString(36).substring(2, 8).toUpperCase();
}

function generateTracking() {
    return 'TRK' + Math.floor(Math.random() * 9000000 + 1000000);
}

function getMaterialClass(mat) {
    return mat === 'Oro 18K' ? 'oro' : 'plata';
}