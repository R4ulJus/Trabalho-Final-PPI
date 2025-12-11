import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";

const host = "0.0.0.0";
const porta = 3000;
var listaTimes = [];
var listaJogadores = [];
const server = express();

server.use(express.urlencoded({extended: true}));
server.use(cookieParser());

server.use(session({
  secret:"0000",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 15
  }
}))
 
server.get("/",  verUsuario, (req, res) => {

 let acesso = req.cookies?.acesso;

    const data = new Date();
    res.cookie("acesso",data.toLocaleDateString());

    res.setHeader("Content-Type", "text/html");
    res.write(`
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Menu do Sistema</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body>

  <!-- Navbar -->
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#">Menu</a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
              data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="navbarNav" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link active" href="/">Início</a></li>
          <li class="nav-item"><a class="nav-link" href="/AdicionarTime">Cadastro de Equipes</a></li>
          <li class="nav-item"><a class="nav-link" href="/cadastroJogador">Cadastro de Jogadores</a></li>
          <li class="nav-item"><a class="nav-link" href="/logout">Sair</a></li>
        </ul>
      </div>
    </div>
  </nav>

  <!-- Último acesso -->
  <div class="container mt-4">
    <p class="fw-bold">Último acesso: ${acesso || "Primeiro Acesso"}</p>
  </div>

  <!-- Conteúdo simples do menu -->
  <section class="py-5 text-center">
    <div class="container">
      <h1 class="fw-bold mb-4">Bem-vindo ao Sistema de Campeonato de LoL</h1>
      <p class="lead">Escolha uma das opções acima para continuar.</p>
    </div>
  </section>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`);
    res.end();
});

server.get("/AdicionarTime", verUsuario, (req, res) => {
    res.send(`
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Cadastro de Equipe</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
</head>
<body>

<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container">
    <a class="navbar-brand fw-bold" href="/">Cadastro de Equipes</a>
  </div>
</nav>

<section class="py-5">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-6">
        <div class="card shadow-sm">
          <div class="card-body">
            <h2 class="text-center mb-4">Cadastro de Equipe</h2>

            <form action="/AdicionarTime" method="POST">
              <div class="mb-3">
                <label class="form-label">Nome da Equipe</label>
                <input type="text" class="form-control" name="Equipe">
              </div>

              <div class="mb-3">
                <label class="form-label">Nome do Capitão</label>
                <input type="text" class="form-control" name="capitao">
              </div>

              <div class="mb-3">
                <label class="form-label">Telefone / WhatsApp</label>
                <input type="text" class="form-control" name="telefone">
              </div>

              <div class="d-grid">
                <button type="submit" class="btn btn-primary btn-lg">Cadastrar</button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  </div>
</section>

</body>
</html>
    `);
});




server.post("/AdicionarTime",  verUsuario, (req, res) => {

const Equipe = req.body.Equipe;
const capitao = req.body.capitao;
const telefone = req.body.telefone;


if (Equipe && capitao && telefone) {
    listaTimes.push({ Equipe, capitao, telefone });
}

      let cadastro = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Cadastro de Equipe</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
</head>
<body>

<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container">
    <a class="navbar-brand fw-bold" href="/">Cadastro de Equipes</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div id="navbarNav" class="collapse navbar-collapse">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="/">Início</a></li>
        <li class="nav-item"><a class="nav-link active" href="#">Cadastro de Equipe</a></li>
        <li class="nav-item"><a class="nav-link" href="/cadastroJogador">Cadastro de Jogadores</a></li>
        <li class="nav-item"><a class="nav-link" href="/logout">Sair</a></li>
      </ul>
    </div>
  </div>
</nav>

<section class="py-5">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-6">
        <div class="card shadow-sm">
          <div class="card-body">
            <h2 class="text-center mb-4">Cadastro de Equipe</h2>

            <form action="/listaTimes" method="POST">

              <div class="mb-3">
                <label class="form-label">Nome da Equipe</label>
                <input type="text" class="form-control" name="Equipe" placeholder="Ex: Raptors Gaming" value="${Equipe ?? ""}">
              </div>
`;

if (!Equipe) {
  cadastro += `
              <div>
                <p class="text-danger">Por favor informe o nome da Equipe</p>
              </div>
  `;
}

cadastro += `
              <div class="mb-3">
                <label class="form-label">Nome do Capitão</label>
                <input type="text" class="form-control" name="capitao" placeholder="Ex: João Silva" value="${capitao ?? ""}">
              </div>
`;

if (!capitao) {
  cadastro += `
              <div>
                <p class="text-danger">Por favor informe o nome do capitão</p>
              </div>
  `;
}

cadastro += `
              <div class="mb-3">
                <label class="form-label">Telefone / WhatsApp</label>
                <input type="text" class="form-control" name="telefone"  placeholder="(00) 00000-0000" value="${telefone ?? ""}">
              </div>
`;

if (!telefone) {
  cadastro += `
              <div>
                <p class="text-danger">Por favor informe o telefone</p>
              </div>
  `;
}

cadastro += `
              <div class="d-grid">
                <button type="submit" class="btn btn-primary btn-lg">Cadastrar</button>
              </div>

            </form>

          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

</body>
</html>
                  `;

                res.send(cadastro);
});


server.get("/listaTimes",  verUsuario, (req, res) =>{
    let conteudo = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Lista de Fornecedores</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
</head>

<body>

    <div class="container mt-5">
        <h1>
            Fornecedores
        </h1>

        <div class="table-responsive border rounded shadow">
            <table class="table table-dark table-striped table-bordered table-hover text-center">
                <thead>
                        <tr>
                        <th>Equipe</th>
                        <th>Capitao</th>
                        <th>Telefone</th>
                        </tr>
                </thead>
                <tbody>
    `;

    for (let i = 0; i < listaTimes.length; i++) {
        conteudo += `
                    <tr>
                    <td>${listaTimes[i].Equipe}</td>
                    <td>${listaTimes[i].capitao}</td>
                    <td>${listaTimes[i].telefone}</td>
                    </tr>
        `;
    }

    conteudo += `
                </tbody>
            </table>
        </div>

        <div class="text-center mt-4">
            <a class="btn btn-danger btn-lg shadow" href="/">Voltar</a>
        </div>

    </div>

<script src="https://cdn.jsdelivr.net/npm/jquery@3.5.1/dist/jquery.slim.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>

</body>
</html>
    `;

    res.send(conteudo);
});

server.get("/cadastroJogador", verUsuario, (req, res) => {

    let opcoesTimes = "";

    for (let i = 0; i < listaTimes.length; i++) {

        const time = listaTimes[i].Equipe;
        const total = listaJogadores.filter(j => j.equipe === time).length;
        const disabled = total >= 5 ? "disabled" : "";

        opcoesTimes += `
            <option value="${time}" ${disabled}>
                ${time} (${total}/5)
            </option>
        `;
    }

    res.send(`
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Cadastro de Jogador</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
</head>
<body>

<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container">
    <a class="navbar-brand fw-bold" href="/">Cadastro de Jogadores</a>
  </div>
</nav>

<section class="py-4">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-6">
        <div class="card shadow-sm">
          <div class="card-body">
            <h2 class="text-center mb-4">Cadastro de Jogador</h2>

            <form action="/adicionarJogador" method="POST">

              <div class="mb-3">
                <label class="form-label">Nome do Jogador</label>
                <input type="text" class="form-control" name="nomeJogador" required>
              </div>

              <div class="mb-3">
                <label class="form-label">Nickname</label>
                <input type="text" class="form-control" name="nick" required>
              </div>

              <div class="mb-3">
                <label class="form-label">Função</label>
                <select class="form-control" name="funcao" required>
                    <option value="">Selecione...</option>
                    <option>Top</option>
                    <option>Jungle</option>
                    <option>Mid</option>
                    <option>Atirador</option>
                    <option>Suporte</option>
                </select>
              </div>

              <div class="mb-3">
                <label class="form-label">Elo</label>
                <select class="form-control" name="elo" required>
                    <option value="">Selecione...</option>
                    <option>Ferro</option>
                    <option>Bronze</option>
                    <option>Prata</option>
                    <option>Ouro</option>
                    <option>Platina</option>
                    <option>Diamante</option>
                    <option>Mestre</option>
                    <option>Grão-Mestre</option>
                    <option>Desafiante</option>
                </select>
              </div>

              <div class="mb-3">
                <label class="form-label">Gênero</label>
                <select class="form-control" name="genero" required>
                    <option value="">Selecione...</option>
                    <option>Masculino</option>
                    <option>Feminino</option>
                    <option>Outro</option>
                </select>
              </div>

              <div class="mb-3">
                <label class="form-label">Equipe</label>
                <select class="form-control" name="Equipe" required>
                    <option value="">Selecione...</option>
                    ${opcoesTimes}
                </select>
              </div>

              <div class="d-grid">
                <button type="submit" class="btn btn-primary btn-lg">Cadastrar Jogador</button>
              </div>

            </form>

          </div>
        </div>
      </div>
    </div>
  </div>
</section>

</body>
</html>`);
});

server.post("/adicionarJogador", verUsuario, (req, res) => {

    const nomeJogador = req.body.nomeJogador;
    const nick = req.body.nick;
    const funcao = req.body.funcao; 
    const elo = req.body.elo; 
    const genero = req.body.genero;  
    const Equipe = req.body.Equipe;

    if (!nomeJogador || !nick || !funcao || !elo || !genero || !Equipe) {
        return res.send(`
            <h1 style="color:red; text-align:center;">❌ Todos os campos são obrigatórios!</h1>
            <div style="text-align:center;">
                <a href="/cadastroJogador" class="btn btn-primary">Voltar</a>
            </div>
        `);
    }


    const total = listaJogadores.filter(i => i.equipe === Equipe).length;

    if (total >= 5) {
        return res.send(`
            <h1 style="color:red; text-align:center;">❌ O time ${Equipe} já possui 5 jogadores cadastrados!</h1>
            <div style="text-align:center;">
                <a href="/cadastroJogador" class="btn btn-primary">Voltar</a>
            </div>
        `);
    }

    // cadastra
    listaJogadores.push({ nomeJogador, nick, funcao, elo, genero, equipe: Equipe });

    res.redirect("/listaJogadores");
});

server.get("/listaJogadores", verUsuario, (req, res) => {

    let tabela = "";

    for (let i = 0; i < listaJogadores.length; i++) {
        tabela += `
            <tr>
                <td>${listaJogadores[i].nomeJogador}</td>
                <td>${listaJogadores[i].nick}</td>
                <td>${listaJogadores[i].funcao}</td>
                <td>${listaJogadores[i].elo}</td>
                <td>${listaJogadores[i].genero}</td>
                <td>${listaJogadores[i].equipe}</td>
            </tr>
        `;
    }

    res.send(`
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Lista de Jogadores</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
</head>
<body>

<div class="container mt-5">

    <h1 class="mb-4">Jogadores Cadastrados</h1>

    <table class="table table-dark table-striped table-bordered text-center">
        <thead>
            <tr>
                <th>Nome</th>
                <th>Nick</th>
                <th>Função</th>
                <th>Elo</th>
                <th>Gênero</th>
                <th>Equipe</th>
            </tr>
        </thead>
        <tbody>
          ${tabela}
        </tbody>
    </table>

    <div class="text-center">
        <a href="/" class="btn btn-danger btn-lg">Voltar</a>
    </div>

</div>

</body>
</html>
    `);
});

server.get("/Login", (req, res) =>{
  res.send(`
        <!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Menu</title>
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body>

        <form action='/Login' method='POST' class="w-50 mx-auto">
      <div class="mb-3">
        <label for="usuario" class="form-label">Usuario</label>
        <input type="text" class="form-control" id="Usuario" name="usuario">
        
      <div class="mb-3">
        <label for="Senha" class="form-label">Senha</label>
        <input type="password" class="form-control" id="senha" name="senha">
      </div>
      <button type="submit" class="btn btn-primary">Login</button>
    </form>

   <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
    `)
})

function verUsuario(req, res, proximo) {
  if (req.session?.dadosLogin?.Logado) {
    proximo();
  } else {
    res.redirect("/Login");
  }
}

server.post("/Login", (req,res) => {
      const {usuario, senha} = req.body;

      if (usuario === "admin" && senha === "admin"){
        req.session.dadosLogin = {
          Logado:true,
          NomeUsuario:"admin"
        };
        res.redirect("/");
      }else{
        res.write(`
        <!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Menu</title>
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body>

        <form action='/' method='POST' class="w-50 mx-auto">
      <div class="mb-3">
        <label for="usuario" class="form-label">Usuario</label>
        <input type="text" class="form-control" id="Usuario">
        
      <div class="mb-3">
        <label for="Senha" class="form-label">Senha</label>
        <input type="password" class="form-control" id="senha">
      </div>
      <button type="submit" class="btn btn-primary">Login</button>
    </form>

   <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
          `);
      }
    })

server.get("/logout", (req, res) => {
    // Desloga o usuário
    req.session.dadosLogin = {
        Logado: false
    };

    // limpa o cookie de acesso (opcional)
    res.clearCookie("acesso");

    res.redirect("/Login");
});

server.listen(porta, host, () =>{
    console.log(`Servidor rodando em http://${host}:${porta}`)
    });