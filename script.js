let cliente = {
  nombre: "",
  telefono: ""
};

let carrito = [];

window.onload = function () {
  cliente.nombre = prompt("Bienvenido/a a Bela Crochet 🌸 ¿Cuál es tu nombre?");
  cliente.telefono = prompt("¿Cuál es tu número de teléfono?");
  mostrarProductos();
};

const productos = [
 {
    nombre: "Amigurumis o miñecos tejidos",
    tipoLana: "Lana acrílica",
    tamaño:"15 cm",
    precio: 15,
    imagen: "images/amigurumi.jpg" // usa una imagen de ejemplo o cámbiala luego
  },
  {
    nombre: "abrigo de grannys",
    tipoLana: "Lana de algodon y acrílica",
    precio: 40,
    imagen: "images/abrigo.jpg"
  },
  {
    nombre: "Monedero",
    tipoLana: "Hilo algodón",
    precio: 5,
    imagen: "images/monedero.jpg"
  },
  {
  nombre: "Llavero de personaje",
  tipoLana: "Acrílica",
  tamaño: "8 cm",
  precio: 9,
  imagen: "images/llavero-personaje.jpg"
},
{
  nombre: "Llavero sencillo",
  tipoLana: "Acrilica",
  precio: 4,
  imagen: "images/llavero-sencillo.jpg"
}
];

function mostrarProductos() {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";

  productos.forEach(producto => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <p>Tipo de lana: ${producto.tipoLana}</p>
      <button onclick="comprarProducto('${producto.nombre}', ${producto.precio})">Comprar</button>
      <button onclick="personalizarProducto('${producto.nombre}', ${producto.precio})">Personalizar</button>
    `;
    contenedor.appendChild(div);
  });
}

function comprarProducto(nombre, precio) {
  carrito.push({ nombre, precio });
  alert(`✅ Se agregó "${nombre}" al carrito.`);
}

function verCarrito() {
  if (carrito.length === 0) {
    alert("El carrito está vacío 🛒");
    return;
  }

  let mensaje = `🧶 Pedido de ${cliente.nombre}\n📞 Teléfono: ${cliente.telefono}\n\nProductos:\n`;
  let total = 0;

  carrito.forEach((item, i) => {
    mensaje += `• ${i + 1}. ${item.nombre} - $${item.precio}\n`;
    total += item.precio;
  });

  mensaje += `\n💰 Total: $${total.toFixed(2)}\n`;
  const formaPago = prompt("¿Cómo deseas pagar? (efectivo / transferencia / otro)");
  mensaje += `💳 Forma de pago: ${formaPago}`;

  alert(mensaje);
}

function personalizarProducto(nombre, precio) {
  const prenda = prompt(`¿Deseas personalizar el ${nombre} a tu gusto?`);
  const tipoLana = prompt("¿Qué tipo de lana prefieres?");
  const color = prompt("¿Qué color deseas?");
  const tamaño = prompt("¿Qué tamaño deseas?");

  const mensaje = `¡Hola! Quiero personalizar el producto "${nombre}"\nPrenda: ${prenda}\nTipo de lana: ${tipoLana}\nColor: ${color}\nTamaño: ${tamaño}\nPrecio base: $${precio}\nCliente: ${cliente.nombre}\nTeléfono: ${cliente.telefono}`;

  const url = `https://wa.me/593985228657?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}
