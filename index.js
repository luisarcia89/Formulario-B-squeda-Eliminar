
//function Capturar(){
   // var nombre = document.getElementById("nombre").value;
   // var edad = document.getElementById("edad").value;
    
   // console.log(nombre);
   // console.log(edad);
    
//}

var datospersona = []

function Capturar(){
    var nombre = document.getElementById("nombre").value
    var edad = parseInt(document.getElementById("edad").value)
    datospersona.push({nombre: nombre , edad: edad})
    console.log(datospersona)
}

function Buscar(){
   var buscar = document.getElementById("buscar").value
   var posicion = datospersona.findIndex(function(persona){
   return persona.nombre 
})
console.log(posicion)
}

function Eliminar(){
    var buscar = document.getElementById("buscar").value
    var posicion = datospersona.findIndex((item) => item.nombre == buscar)
    datospersona.splice(posicion, 1)
    console.log(datospersona)
}



//La siguiente etapa seria buscar dentro los datospersona


//function Capturar(){
   // var zona = document.getElementById("zona")
   // var zonaseleccionado = rural
   // zona.forEach(Element => {
    //    if(Element.checked == true){
   //         zonaseleccionado = element.value
    //    }

    //}

  //  );
  //  console.log(zonaseleccionado)
//}