/*================
1) PEGAR OS ELEMENTOS NO HTML
================== */
const listaCursos = document.querySelector("#listaCurso");

const buscaCursos = document.querySelector("#buscaCursos"); 

/*================
2) CRIAR UMA VARIAVEL PARA GUARDAR OS CURSOS
================== */

let cursos= [];

/*==================
3) FUNCAO PARA CARREGAR O JSON
==================*/


function carregarCursos(){
    const resposta = fetch("../DATA/cursos.json");

    cursos = resposta.json();

    renderizarCursos(cursos);

}

/*================
4) FUNCAO PARA CRIAR OS CARDS NA TELA (DOM)
================*/

function renderizarCursos(lista) {
    // Limpa o conteudo antes de desenhar de novo
    listaCursos.innerHTML = ""

    // Para cada curso da lista, cria um cad
    lista.forEach((curso)=> {
     //Cria um elemento HTML <div>
     const card= document.createElement("div");

     //Coloca uma classe (Para o CSS estilizar)
     card.classList.add("card-curso");

     //Coloca o conteudo dentro do CARD de Curso
     card.innerHTML = `
      <h3>${curso.titulo}</h3>
      <img src="${curso.img}">
      <p>${curso.descricao}</p>
      <p><strong>CH:${curso.cargaHoraria}h</p>
     `
     //Coloca o card
     listaCursos.appendChild(card);

     //Evento do botao "Ver Detalhes"
     const btn = card.querySelector("#btn-detalhes");
     btn.addEventListener("click",function(){
        alert("Voce escolheu: "+curso.titulo)
      }) 
    })
}

/*================
5) BUSCA: FILTRAR A LISTA QUANDO DIGITAR
================== */
buscaCursos.addEventListener("input", function(){
    //Pega o que a pessao digitou no campo bsuca e guarda na variavel
   const texto = buscaCursos.ariaValueMax.toLowerCase();

   const filtrados = cursos.filter((curso)=>
    curso.titulo.toLowerCase().Includes(texto)
    );

    renderizarCursos(filtrados);
})

/*=================
6) CHAMA A FUNCAO PARA INICIAR TUDO
=================*/

carregarCursos();