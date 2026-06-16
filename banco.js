var db = new PouchDB("loja");

function iniciarDados() {
  db.get("usuario_admin").catch(function() {
    db.put({
      _id: "usuario_admin",
      nome: "Administrador",
      email: "admin@loja.com",
      senha: "1234",
      tipo: "admin"
    });
  });

  db.get("usuario_cliente").catch(function() {
    db.put({
      _id: "usuario_cliente",
      nome: "Cliente Teste",
      email: "cliente@loja.com",
      senha: "1234",
      tipo: "cliente"
    });
  });

  var produtos = [
    {
      _id: "produto_1",
      nome: "Notebook Dell",
      descricao: "Notebook potente para trabalho e estudo, 8GB RAM, SSD 256GB.",
      preco: 3499.90,
      categoria: "Eletronicos",
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },
    {
      _id: "produto_2",
      nome: "Celular Samsung",
      descricao: "Smartphone com tela de 6.5 polegadas, câmera tripla 48MP.",
      preco: 1899.90,
      categoria: "Eletronicos",
      imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
      _id: "produto_3",
      nome: "Sofá 3 Lugares",
      descricao: "Sofá confortável em tecido suede, cor cinza, ideal para sala.",
      preco: 1299.00,
      categoria: "Moveis",
      imagem: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400"
    },
    {
      _id: "produto_4",
      nome: "Mesa de Escritório",
      descricao: "Mesa em MDF com gaveta e espaço para computador.",
      preco: 599.00,
      categoria: "Moveis",
      imagem: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400"
    },
    {
      _id: "produto_5",
      nome: "Fone Bluetooth",
      descricao: "Fone sem fio com cancelamento de ruído, 20h de bateria.",
      preco: 349.90,
      categoria: "Eletronicos",
      imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      _id: "produto_6",
      nome: "Cadeira Gamer",
      descricao: "Cadeira ergonômica com ajuste de altura e apoio lombar.",
      preco: 899.00,
      categoria: "Moveis",
      imagem: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400"
    }
  ];

  for (var i = 0; i < produtos.length; i++) {
    var p = produtos[i];
    db.get(p._id).catch(function(produto) {
      db.put(produto);
    }.bind(null, p));
  }
}

function buscarTodosProdutos(callback) {
  db.allDocs({ include_docs: true }, function(erro, resultado) {
    if (erro) return;
    var produtos = [];
    for (var i = 0; i < resultado.rows.length; i++) {
      var doc = resultado.rows[i].doc;
      if (doc._id.indexOf("produto_") === 0) {
        produtos.push(doc);
      }
    }
    callback(produtos);
  });
}

function buscarTodosUsuarios(callback) {
  db.allDocs({ include_docs: true }, function(erro, resultado) {
    if (erro) return;
    var usuarios = [];
    for (var i = 0; i < resultado.rows.length; i++) {
      var doc = resultado.rows[i].doc;
      if (doc._id.indexOf("usuario_") === 0) {
        usuarios.push(doc);
      }
    }
    callback(usuarios);
  });
}

function salvarProduto(produto, callback) {
  db.put(produto, function(erro) {
    if (callback) callback(erro);
  });
}

function excluirItem(id, rev, callback) {
  db.remove(id, rev, function(erro) {
    if (callback) callback(erro);
  });
}

function buscarPorId(id, callback) {
  db.get(id, function(erro, doc) {
    callback(erro, doc);
  });
}

iniciarDados();
