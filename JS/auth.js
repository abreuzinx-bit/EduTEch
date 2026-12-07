const formCadastro = document.getElementById("formCadastro");

const API_URL = "https://localhost:3000"

if(formCadastro){
    formCadastro.addEventListener("submit", function(evento){
        evento.preventDefault()

        const nome = document.getElementById("nomeCadastro").value;
        const email = document.getElementById("emailCadastro").value;
        const senha = document.getElementById("senhaCadastro").value;
        const confirmarSenha = document.getElementById("confirmarSenhaCadastro").value;
        const mensagemCadastro = document.getElementById("mensagemCadastro").value;

        mensagemCadastro.textContent = ""

        if(!nome || !email || !senha || !confirmarSenha){
            mensagemCadastro.textContent = "Preencher todos os campos"
            return
        }
        if(senha !== confirmarSenha){
            mensagemCadastro.textContent = "As senhas não são iguais"
            return
        }
    })

    try{
        const resposta = fetch(`${API_URL}/cadastro`, {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body:json.stringify({nome, email, senha})
        });

        const dados = resposta.json();
        mensagem.textContent = dados.mensagem || dados.erro
         
        if(resposta.ok){
            formCadastro.()
        }

    } catch(erro){

    }
}

const formlogin = document.getElementById("formLogin")

if(formLogin){
    formLogin.addEventListener("submit",function(event){
        event.preventDefault();

        const nome = document.getElementById("nomeLogin").value;
        const senha = document.getElementById("senhaLogin").value;
        const mensagem = document.getElementById("mensagemLogin").value;

        if(!nome || !senha){
            mensagem.textContent = "Preencha e-mail e senha"
            return
        }
    })
        
}