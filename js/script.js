//El punto de partida de este programa es el boton "Calcular"
//1. Almacenamos la referencia al boton en una constante
const btnCalcularPrecio = document.getElementById("calcularPrecio");

//Agregamso un "Event Listener" al boton de "Calcular" para controlar lo que sucede cuando el usuario hace clic n el
btnCalcularPrecio.addEventListener("click", function(e){
    //3. Evitamos que el formulario se envie y recargue la pagina
    e.preventDefault(); //El form no se manda

    //4. Capturamos los valores que el usuario introdujo en los campos del formulario
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const iva = document.getElementById("iva").value;

    //5. Establecer el valor del IVA
    let valorIva = 0;

    if(iva == 1){
        valorIva = 0.13; //IVA de 13%

    }else{
        valorIva = 0.0; //Sin IVA
    }

    //6. Calcular precios
    const ivaProducto = valorIva*precio;
    const Nuevoprecio = valorIva+precio;
    //7.Mostrar el resultado al usuario
    document.getElementById("nombreProducto").textContent = nombre;
    document.getElementById("precioOriginal").textContent = precio.toFixed(2);
    document.getElementById("precioFinal").textContent = Nuevoprecio.toFixed(2);

    //8. Hacer visible la seccion de resultados
    document.getElementById("resultados").classList.remove("d-none");
});
