let dados;
let idiomaAtual = "en"; // Default language

const traducoes = {
  en: {
    novo: "New",

    digiteSenha: "Enter Password",
    senha: "Password",
    confirmar: "Confirm",
    cancelar: "Cancel",
    selecioneCor: "Select Color",
    limparTudo: "Clear All",
    limparConfirmacao:
      "Are you sure you want to clear everything? This action cannot be undone.",
    sim: "Yes",
    nao: "No",

    adicionarLink: "Add Link",
    gerenciarLinks: "Manage Links",
    editarLink: "Edit link",
    tituloLink: "Link title",
    urlPlaceholder: "https://example.com",
    adicionarLinkBtn: "+ Add Link",
    concluir: "Done",
    nenhumLink: "No links added",
    erroUrl: "❌ Please enter a URL",
    erroUrlFormato: "❌ URL must start with http:// or https://",
    erroMaxLinks: "❌ Maximum of 10 links reached",

    mudarBackground: "Change Background",
    selecioneImagem: "Select an image file (JPG or PNG)",
    aplicar: "Apply",

    downloadBackup: "Download Backup",
    nomeBackup: "Backup name",
    nomeBackupPlaceholder: "my-mental-map",
    download: "Download",

    restoreBackup: "Restore Backup",
    selecioneArquivo: "Select JSON file",
    restaurar: "Restore",

    sucesso: "Success!",

    exemploJSON: "JSON Example",
    descricaoExemplo:
      "This is an example of the JSON format that the app accepts. You can create your own mental map by writing a JSON file with this structure and restoring it.",
    copiar: "Copy",
    copiado: "Copied!",

    desenharLinhas: "Draw Lines",
    mudarCor: "Change color",
    expandir: "Expand",
    recolher: "Collapse",
  },
  pt: {
    novo: "Novo",

    digiteSenha: "Digite a senha",
    senha: "Senha",
    confirmar: "Confirmar",
    cancelar: "Cancelar",
    selecioneCor: "Selecione uma Cor",
    limparTudo: "Limpar Tudo",
    limparConfirmacao:
      "Tem certeza que deseja limpar tudo? Esta ação não pode ser desfeita.",
    sim: "Sim",
    nao: "Não",

    adicionarLink: "Adicionar Link",
    gerenciarLinks: "Gerenciar Links",
    editarLink: "Editar link",
    tituloLink: "Título do link",
    urlPlaceholder: "https://exemplo.com",
    adicionarLinkBtn: "+ Adicionar Link",
    concluir: "Concluir",
    nenhumLink: "Nenhum link adicionado",
    erroUrl: "❌ Digite uma URL",
    erroUrlFormato: "❌ O link deve começar com http:// ou https://",
    erroMaxLinks: "❌ Máximo de 10 links atingido",

    mudarBackground: "Mudar Background",
    selecioneImagem: "Selecione uma imagem (JPG ou PNG)",
    aplicar: "Aplicar",

    downloadBackup: "Download Backup",
    nomeBackup: "Nome do backup",
    nomeBackupPlaceholder: "meu-mapa-mental",
    download: "Download",

    restoreBackup: "Restaurar Backup",
    selecioneArquivo: "Selecione arquivo JSON",
    restaurar: "Restaurar",

    sucesso: "Sucesso!",

    exemploJSON: "Exemplo JSON",
    descricaoExemplo:
      "Este é um exemplo do formato JSON que o aplicativo aceita. Você pode criar seu próprio mapa mental escrevendo um arquivo JSON com esta estrutura e restaurando-o.",
    copiar: "Copiar",
    copiado: "Copiado!",

    desenharLinhas: "Desenhar Linhas",
    mudarCor: "Mudar cor",
    expandir: "Expandir",
    recolher: "Recolher",
  },
  es: {
    novo: "Nuevo",

    digiteSenha: "Ingrese la contraseña",
    senha: "Contraseña",
    confirmar: "Confirmar",
    cancelar: "Cancelar",
    selecioneCor: "Seleccione un Color",
    limparTudo: "Limpiar Todo",
    limparConfirmacao:
      "¿Está seguro de que desea borrarlo todo? Esta acción no se puede deshacer.",
    sim: "Sí",
    nao: "No",

    adicionarLink: "Añadir Enlace",
    gerenciarLinks: "Gestionar Enlaces",
    editarLink: "Editar enlace",
    tituloLink: "Título del enlace",
    urlPlaceholder: "https://ejemplo.com",
    adicionarLinkBtn: "+ Añadir Enlace",
    concluir: "Finalizar",
    nenhumLink: "No se han añadido enlaces",
    erroUrl: "❌ Ingrese una URL",
    erroUrlFormato: "❌ El enlace debe comenzar con http:// o https://",
    erroMaxLinks: "❌ Máximo de 10 enlaces alcanzado",

    mudarBackground: "Cambiar Fondo",
    selecioneImagem: "Seleccione una imagen (JPG o PNG)",
    aplicar: "Aplicar",

    downloadBackup: "Descargar Backup",
    nomeBackup: "Nombre del backup",
    nomeBackupPlaceholder: "mi-mapa-mental",
    download: "Descargar",

    restoreBackup: "Restaurar Backup",
    selecioneArquivo: "Seleccione archivo JSON",
    restaurar: "Restaurar",

    sucesso: "¡Éxito!",

    exemploJSON: "Ejemplo JSON",
    descricaoExemplo:
      "Este es un ejemplo del formato JSON que acepta la aplicación. Puede crear su propio mapa mental escribiendo un archivo JSON con esta estructura y restaurándolo.",
    copiar: "Copiar",
    copiado: "¡Copiado!",

    desenharLinhas: "Dibujar Líneas",
    mudarCor: "Cambiar color",
    expandir: "Expandir",
    recolher: "Contraer",
  },
};

function t(key) {
  return traducoes[idiomaAtual][key] || key;
}

function toggleIdioma() {
  const idiomas = ["en", "pt", "es"];
  const btnIdioma = document.getElementById("btn-idioma");

  const indexAtual = idiomas.indexOf(idiomaAtual);
  const proximoIndex = (indexAtual + 1) % idiomas.length;
  idiomaAtual = idiomas[proximoIndex];

  btnIdioma.textContent = idiomaAtual.toUpperCase();

  atualizarTextos();
}

function atualizarTextos() {
  const btnDesenho = document.getElementById("btn-desenho");
  if (btnDesenho) btnDesenho.title = t("desenharLinhas");

  const btnBackground = document.querySelector(".btn-background");
  if (btnBackground) btnBackground.title = t("mudarBackground");

  const btnBackup = document.querySelector(".btn-backup");
  if (btnBackup) btnBackup.title = t("downloadBackup");

  const btnRestore = document.querySelector(".btn-restore");
  if (btnRestore) btnRestore.title = t("restoreBackup");

  const btnLimpar = document.querySelector(".btn-limpar");
  if (btnLimpar) btnLimpar.title = t("limparTudo");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = t(key);
    } else if (el.tagName === "BUTTON") {
      const match = el.textContent.match(/^([^a-zA-Z]*)/);
      const prefix = match ? match[1] : "";
      el.textContent = prefix + t(key);
    } else {
      const match = el.textContent.match(/^([^a-zA-Z]*)/);
      const prefix = match ? match[1] : "";
      el.textContent = prefix + t(key);
    }
  });

  const modalLink = document.getElementById("modal-link");
  if (modalLink && modalLink.classList.contains("ativo")) {
    atualizarListaLinks();
  }

  renderizar();
}

fetch("data.json")
  .then((res) => res.json())
  .then((data) => {
    dados = data;
    carregarBackground();
    iniciar();
  });

function carregarBackground() {
  const extensoes = ["jpg", "png"];

  extensoes.forEach((ext) => {
    const img = new Image();
    img.onload = () => {
      document.body.style.setProperty("--bg-image", `url('background.${ext}')`);
      const style = document.createElement("style");
      style.textContent = `body::before { background-image: url('background.${ext}'); }`;
      document.head.appendChild(style);
    };
    img.src = `background.${ext}`;
  });
}

function iniciar() {
  atualizarEstadoBloqueio();
  renderizar();
}

function getTitleFromUrl(url) {
  try {
    const urlObj = new URL(url);
    let domain = urlObj.hostname.replace("www.", "");

    let path = urlObj.pathname.replace(/^\/|\/$/g, "");

    if (path) {
      const lastPart = path.split("/").pop();
      const cleaned = lastPart.replace(/[-_]/g, " ").replace(/\.[^.]*$/, "");
      return cleaned.substring(0, 25) + (cleaned.length > 25 ? "..." : "");
    }

    return domain.substring(0, 30);
  } catch (e) {
    return url.substring(0, 30) + "...";
  }
}

function renderizar() {
  const arvore = document.getElementById("arvore");
  arvore.innerHTML = "";
  criarArvore();
}

function criarArvore() {
  const arvore = document.getElementById("arvore");

  const nivelRamos = document.createElement("div");
  nivelRamos.className = "nivel";

  dados.ramos.forEach((ramo, idx) => {
    const grupoRamo = criarGrupo(ramo, [idx]);
    nivelRamos.appendChild(grupoRamo);
  });

  arvore.appendChild(nivelRamos);
}

function criarGrupo(nodo, caminho) {
  const grupo = document.createElement("div");
  grupo.className = "grupo-ramo";

  const container = criarNodo(nodo.texto, nodo.cor, "ramo", caminho);
  grupo.appendChild(container);

  if (nodo.filhos && nodo.filhos.length > 0) {
    grupo.appendChild(criarLinhaVertical());

    const nivelFilhos = document.createElement("div");
    nivelFilhos.className = "nivel-filhos";

    nodo.filhos.forEach((filho, idx) => {
      const novoCaminho = [...caminho, idx];
      const grupoFilho = criarGrupo(filho, novoCaminho);
      nivelFilhos.appendChild(grupoFilho);
    });

    grupo.appendChild(nivelFilhos);
  }

  return grupo;
}

function criarNodo(texto, cor, tipo, caminho) {
  const container = document.createElement("div");
  container.className = "nodo-container";

  const nodo = document.createElement("div");
  nodo.className = `nodo ${tipo}`;

  if (!texto || texto.trim() === "") {
    texto = t("novo");

    if (caminho.length > 0) {
      const nodoAtual = obterNodo(caminho);
      nodoAtual.texto = texto;
    }
  }

  const nodoAtual = caminho.length > 0 ? obterNodo(caminho) : null;
  const titulo = nodoAtual?.titulo || texto;
  const descricao = nodoAtual?.descricao || "";

  const tituloElement = document.createElement("div");
  tituloElement.className = "nodo-titulo";
  tituloElement.textContent = titulo;

  const descricaoElement = document.createElement("div");
  descricaoElement.className = "nodo-descricao";
  descricaoElement.textContent = descricao;
  descricaoElement.style.display = "none";

  const botoesEditar = document.createElement("div");
  botoesEditar.className = "nodo-botoes-editar";
  botoesEditar.style.display = "none";

  const btnSalvar = document.createElement("button");
  btnSalvar.className = "btn-salvar-nodo";
  btnSalvar.innerHTML = "✓";
  btnSalvar.title = "Save";

  const btnCancelar = document.createElement("button");
  btnCancelar.className = "btn-cancelar-nodo";
  btnCancelar.innerHTML = "×";
  btnCancelar.title = "Cancel";

  botoesEditar.appendChild(btnSalvar);
  botoesEditar.appendChild(btnCancelar);

  nodo.appendChild(tituloElement);
  nodo.appendChild(descricaoElement);
  nodo.appendChild(botoesEditar);

  nodo.style.background = cor;
  nodo.dataset.titulo = titulo;
  nodo.dataset.descricao = descricao;
  nodo.dataset.expandido = "false";

  if (descricao && descricao.trim() !== "") {
    const btnExpandir = document.createElement("button");
    btnExpandir.className = "btn-expandir";
    btnExpandir.innerHTML =
      '<img src="icons/expand.png" alt="Expandir" class="expand-icon" />';
    btnExpandir.title = "Expandir";
    btnExpandir.onclick = (e) => {
      e.stopPropagation();
      toggleExpandirNodoLocked(
        nodo,
        container,
        btnExpandir,
        descricaoElement,
        bloqueado
      );
    };
    container.appendChild(btnExpandir);
  }

  if (!bloqueado && caminho.length > 0) {
    tituloElement.contentEditable = true;
    descricaoElement.contentEditable = true;
    nodo.classList.add("editavel");

    let tituloOriginal = titulo;
    let descricaoOriginal = descricao;

    const expandirParaEditar = () => {
      tituloOriginal = tituloElement.textContent;
      descricaoOriginal = descricaoElement.textContent;

      nodo.classList.add("expandido");
      container.classList.add("expandido");
      nodo.dataset.expandido = "true";
      descricaoElement.style.display = "block";
      botoesEditar.style.display = "flex";
    };

    const salvarEdicao = () => {
      nodo.classList.remove("expandido");
      container.classList.remove("expandido");
      nodo.dataset.expandido = "false";
      descricaoElement.style.display = "none";
      botoesEditar.style.display = "none";

      const nodoAtual = obterNodo(caminho);
      const novoTitulo = tituloElement.textContent.trim();
      const novaDescricao = descricaoElement.textContent.trim();

      if (!novoTitulo || novoTitulo === "") {
        tituloElement.textContent = t("novo");
        nodoAtual.titulo = "";
        nodoAtual.texto = "";
      } else {
        nodoAtual.titulo = novoTitulo;
        nodoAtual.texto = novoTitulo;
      }

      nodoAtual.descricao = novaDescricao;
      nodo.dataset.titulo = nodoAtual.titulo || "";
      nodo.dataset.descricao = nodoAtual.descricao || "";

      tituloOriginal = novoTitulo;
      descricaoOriginal = novaDescricao;
    };

    const cancelarEdicao = () => {
      tituloElement.textContent = tituloOriginal;
      descricaoElement.textContent = descricaoOriginal;

      nodo.classList.remove("expandido");
      container.classList.remove("expandido");
      nodo.dataset.expandido = "false";
      descricaoElement.style.display = "none";
      botoesEditar.style.display = "none";
    };

    btnSalvar.addEventListener("click", (e) => {
      e.stopPropagation();
      salvarEdicao();
    });

    btnCancelar.addEventListener("click", (e) => {
      e.stopPropagation();
      cancelarEdicao();
    });

    nodo.addEventListener("click", (e) => {
      e.stopPropagation();
      if (nodo.dataset.expandido === "false") {
        expandirParaEditar();
        tituloElement.focus();
      }
    });

    tituloElement.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        descricaoElement.focus();
      } else if (e.key === "Escape") {
        e.preventDefault();
        cancelarEdicao();
      }
    });

    descricaoElement.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        cancelarEdicao();
      }
    });
  }

  container.appendChild(nodo);

  if (caminho.length > 0) {
    const nodoAtual = obterNodo(caminho);

    if (nodoAtual.links && Array.isArray(nodoAtual.links)) {
      nodoAtual.links.forEach((linkObj) => {
        const linkButton = document.createElement("a");
        linkButton.href = linkObj.url;
        linkButton.target = "_blank";
        linkButton.rel = "noopener noreferrer";
        linkButton.className = "link-button";
        linkButton.title = linkObj.url;
        linkButton.innerHTML = `⇗ ${
          linkObj.title || getTitleFromUrl(linkObj.url)
        }`;
        linkButton.onclick = (e) => {
          e.stopPropagation();
        };
        container.appendChild(linkButton);
      });
    } else if (nodoAtual.link) {
      const linkButton = document.createElement("a");
      linkButton.href = nodoAtual.link;
      linkButton.target = "_blank";
      linkButton.rel = "noopener noreferrer";
      linkButton.className = "link-button";
      linkButton.title = nodoAtual.link;
      linkButton.innerHTML = `⇗ ${getTitleFromUrl(nodoAtual.link)}`;
      linkButton.onclick = (e) => {
        e.stopPropagation();
      };
      container.appendChild(linkButton);
    }
  }

  if (!bloqueado) {
    const botoes = document.createElement("div");
    botoes.className = "botoes";

    if (caminho.length > 0) {
      const nodoAtual = obterNodo(caminho);

      if (!nodoAtual.filhos) {
        nodoAtual.filhos = [];
      }

      const corFilho = ajustarCor(cor, 30);

      const btnMudarCor = document.createElement("button");
      btnMudarCor.textContent = "●";
      btnMudarCor.className = "btn-mudar-cor";
      btnMudarCor.style.background = cor;
      btnMudarCor.title = "Mudar cor";
      btnMudarCor.onclick = () => abrirModalCoresParaMudar(caminho);
      botoes.appendChild(btnMudarCor);

      const btnLink = document.createElement("button");
      btnLink.textContent = "⇗";
      const hasLinks =
        (nodoAtual.links && nodoAtual.links.length > 0) || nodoAtual.link;
      btnLink.className = hasLinks ? "btn-link btn-link-ativo" : "btn-link";
      btnLink.style.background = cor;
      btnLink.title = hasLinks ? "Gerenciar links" : "Adicionar links";
      btnLink.onclick = () => abrirModalLink(caminho);
      botoes.appendChild(btnLink);

      if (nodoAtual.filhos.length < 3 && caminho.length < 10) {
        const btnAdicionar = document.createElement("button");
        btnAdicionar.textContent = "+";
        btnAdicionar.className = "btn-adicionar-filho";
        btnAdicionar.style.background = corFilho;
        btnAdicionar.onclick = () => abrirModalCores(caminho);
        botoes.appendChild(btnAdicionar);
      }

      const podeEliminar = caminho.length === 1 ? dados.ramos.length > 1 : true;

      if (podeEliminar) {
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "×";
        btnEliminar.className = "btn-eliminar";
        btnEliminar.style.background = cor;
        btnEliminar.onclick = () => eliminarNodo(caminho);
        botoes.appendChild(btnEliminar);
      }
    }

    if (botoes.children.length > 0) {
      container.appendChild(botoes);
    }
  }

  return container;
}

function toggleExpandirNodo(nodo, container, btnExpandir) {
  const textoCompleto = nodo.dataset.textoCompleto;
  const expandido = nodo.dataset.expandido === "true";

  document.querySelectorAll(".nodo.expandido").forEach((n) => {
    if (n !== nodo) {
      const tc = n.dataset.textoCompleto;
      n.textContent = tc.substring(0, 50) + "...";
      n.dataset.expandido = "false";
      n.classList.remove("expandido");
      n.parentElement.classList.remove("expandido");

      const otherBtn = n.parentElement.querySelector(".btn-expandir");
      if (otherBtn) {
        otherBtn.innerHTML =
          '<img src="icons/expand.png" alt="Expandir" class="expand-icon" />';
        otherBtn.title = "Expandir";
      }
    }
  });

  if (expandido) {
    nodo.textContent = textoCompleto.substring(0, 50) + "...";
    nodo.dataset.expandido = "false";
    nodo.classList.remove("expandido");
    container.classList.remove("expandido");
    btnExpandir.innerHTML =
      '<img src="icons/expand.png" alt="Expandir" class="expand-icon" />';
    btnExpandir.title = "Expandir";
  } else {
    nodo.textContent = textoCompleto;
    nodo.dataset.expandido = "true";
    nodo.classList.add("expandido");
    container.classList.add("expandido");
    btnExpandir.innerHTML =
      '<img src="icons/reduce.png" alt="Recolher" class="expand-icon" />';
    btnExpandir.title = "Recolher";
  }
}

function toggleExpandirNodoLocked(
  nodo,
  container,
  btnExpandir,
  descricaoElement,
  bloqueado
) {
  const expandido = nodo.dataset.expandido === "true";

  document.querySelectorAll(".nodo.expandido-locked").forEach((n) => {
    if (n !== nodo) {
      const desc = n.querySelector(".nodo-descricao");
      if (desc) desc.style.display = "none";
      n.dataset.expandido = "false";
      n.classList.remove("expandido-locked");
      n.parentElement.classList.remove("expandido-locked");

      const otherBtn = n.parentElement.querySelector(".btn-expandir");
      if (otherBtn) {
        otherBtn.innerHTML =
          '<img src="icons/expand.png" alt="Expandir" class="expand-icon" />';
        otherBtn.title = "Expandir";
      }
    }
  });

  if (expandido) {
    descricaoElement.style.display = "none";
    nodo.dataset.expandido = "false";
    nodo.classList.remove("expandido-locked");
    container.classList.remove("expandido-locked");
    btnExpandir.innerHTML =
      '<img src="icons/expand.png" alt="Expandir" class="expand-icon" />';
    btnExpandir.title = "Expandir";
  } else {
    descricaoElement.style.display = "block";
    nodo.dataset.expandido = "true";
    nodo.classList.add("expandido-locked");
    container.classList.add("expandido-locked");
    btnExpandir.innerHTML =
      '<img src="icons/reduce.png" alt="Recolher" class="expand-icon" />';
    btnExpandir.title = "Recolher";
  }
}

function criarLinhaVertical() {
  const linha = document.createElement("div");
  linha.className = "linha-vertical";
  return linha;
}

function obterNodo(caminho) {
  let nodo = dados;
  caminho.forEach((idx, nivel) => {
    if (nivel === 0) {
      nodo = nodo.ramos[idx];
    } else {
      nodo = nodo.filhos[idx];
    }
  });
  return nodo;
}

function adicionarRamo() {
  abrirModalCores(null);
}

function adicionarFilho(caminho, cor) {
  const nodo = obterNodo(caminho);

  const novoFilho = {
    texto: t("novo"),
    cor: cor,
    filhos: [],
  };

  nodo.filhos.push(novoFilho);
  renderizar();
}

let caminhoAtual = null;
let modoMudarCor = false;

function abrirModalCores(caminho) {
  caminhoAtual = caminho;
  modoMudarCor = false;
  const modal = document.getElementById("modal-cores");
  const paleta = document.getElementById("paleta-cores");

  const cores = [
    "#FFFFFF",
    "#000000",
    "#FF6B6B",
    "#4ECDC4",
    "#FFE66D",
    "#FF8B94",
    "#B4A7D6",
    "#95E1D3",
    "#FFA07A",
    "#A8E6CF",
    "#FFD93D",
    "#6BCF7F",
    "#4D96FF",
    "#FF6B9D",
    "#C77DFF",
    "#38B6FF",
    "#FFB84D",
    "#FF5757",
  ];

  paleta.innerHTML = "";

  cores.forEach((cor) => {
    const opcao = document.createElement("div");
    opcao.className = "cor-opcao";
    opcao.style.background = cor;
    if (cor === "#FFFFFF") {
      opcao.style.border = "2px solid #ccc";
    }
    opcao.onclick = () => selecionarCor(cor);
    paleta.appendChild(opcao);
  });

  modal.classList.add("ativo");
}

function abrirModalCoresParaMudar(caminho) {
  caminhoAtual = caminho;
  modoMudarCor = true;
  const modal = document.getElementById("modal-cores");
  const paleta = document.getElementById("paleta-cores");

  const cores = [
    "#FFFFFF",
    "#000000",
    "#FF6B6B",
    "#4ECDC4",
    "#FFE66D",
    "#FF8B94",
    "#B4A7D6",
    "#95E1D3",
    "#FFA07A",
    "#A8E6CF",
    "#FFD93D",
    "#6BCF7F",
    "#4D96FF",
    "#FF6B9D",
    "#C77DFF",
    "#38B6FF",
    "#FFB84D",
    "#FF5757",
  ];

  paleta.innerHTML = "";

  cores.forEach((cor) => {
    const opcao = document.createElement("div");
    opcao.className = "cor-opcao";
    opcao.style.background = cor;
    if (cor === "#FFFFFF") {
      opcao.style.border = "2px solid #ccc";
    }
    opcao.onclick = () => mudarCorNodo(cor);
    paleta.appendChild(opcao);
  });

  modal.classList.add("ativo");
}

function fecharModalCores() {
  const modal = document.getElementById("modal-cores");
  modal.classList.remove("ativo");
  caminhoAtual = null;
  modoMudarCor = false;
}

function abrirModalLink(caminho) {
  caminhoAtual = caminho;
  const modal = document.getElementById("modal-link");
  const erro = document.getElementById("erro-link");

  erro.textContent = "";
  atualizarListaLinks();

  modal.classList.add("ativo");
  document.getElementById("input-link-title").focus();
}

function fecharModalLink() {
  const modal = document.getElementById("modal-link");
  modal.classList.remove("ativo");

  document.getElementById("input-link-title").value = "";
  document.getElementById("input-link-url").value = "";

  caminhoAtual = null;
  renderizar();
}

function atualizarListaLinks() {
  const listaLinks = document.getElementById("lista-links");
  const nodo = obterNodo(caminhoAtual);

  if (nodo.link && !nodo.links) {
    nodo.links = [{ title: getTitleFromUrl(nodo.link), url: nodo.link }];
    delete nodo.link;
  }

  if (!nodo.links) {
    nodo.links = [];
  }

  listaLinks.innerHTML = "";

  if (nodo.links.length === 0) {
    listaLinks.innerHTML = `<p class="sem-links">${t("nenhumLink")}</p>`;
    return;
  }

  nodo.links.forEach((linkObj, index) => {
    const linkItem = document.createElement("div");
    linkItem.className = "link-item";

    const linkInfo = document.createElement("div");
    linkInfo.className = "link-info";
    linkInfo.innerHTML = `
      <strong>${linkObj.title || getTitleFromUrl(linkObj.url)}</strong>
      <small>${linkObj.url}</small>
    `;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "×";
    btnRemover.className = "btn-remover-link-item";
    btnRemover.onclick = () => removerLinkPorIndex(index);

    linkItem.appendChild(linkInfo);
    linkItem.appendChild(btnRemover);
    listaLinks.appendChild(linkItem);
  });
}

function adicionarNovoLink() {
  const inputTitle = document.getElementById("input-link-title");
  const inputUrl = document.getElementById("input-link-url");
  const erro = document.getElementById("erro-link");

  const title = inputTitle.value.trim();
  const url = inputUrl.value.trim();

  if (!url) {
    erro.textContent = t("erroUrl");
    return;
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    erro.textContent = t("erroUrlFormato");
    return;
  }

  const nodo = obterNodo(caminhoAtual);

  if (!nodo.links) {
    nodo.links = [];
  }

  if (nodo.links.length >= 10) {
    erro.textContent = t("erroMaxLinks");
    return;
  }

  nodo.links.push({
    title: title || getTitleFromUrl(url),
    url: url,
  });

  inputTitle.value = "";
  inputUrl.value = "";
  erro.textContent = "";

  atualizarListaLinks();
}

function removerLinkPorIndex(index) {
  const nodo = obterNodo(caminhoAtual);

  if (nodo.links && index >= 0 && index < nodo.links.length) {
    nodo.links.splice(index, 1);
    atualizarListaLinks();
  }
}

function salvarLink() {
  fecharModalLink();
}

function removerLink() {
  if (caminhoAtual !== null) {
    const nodo = obterNodo(caminhoAtual);
    delete nodo.link;
    delete nodo.links;
    renderizar();
  }

  fecharModalLink();
}

function selecionarCor(cor) {
  if (caminhoAtual === null) {
    const novoRamo = {
      texto: "Novo",
      cor: cor,
      filhos: [],
    };
    dados.ramos.push(novoRamo);
  } else {
    adicionarFilho(caminhoAtual, cor);
  }
  fecharModalCores();
}

function mudarCorNodo(novaCor) {
  if (caminhoAtual !== null) {
    const nodo = obterNodo(caminhoAtual);
    nodo.cor = novaCor;
    renderizar();
  }
  fecharModalCores();
}

function eliminarNodo(caminho) {
  if (caminho.length === 1) {
    if (dados.ramos.length > 1) {
      dados.ramos.splice(caminho[0], 1);
    }
  } else {
    const caminhoParent = caminho.slice(0, -1);
    const parent = obterNodo(caminhoParent);
    parent.filhos.splice(caminho[caminho.length - 1], 1);
  }
  renderizar();
}

function ajustarCor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + percent);
  const g = Math.min(255, ((num >> 8) & 0xff) + percent);
  const b = Math.min(255, (num & 0xff) + percent);
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

let zoomLevel = 1;
let bloqueado = true;
let panX = 0;
let panY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;

function zoomIn() {
  if (zoomLevel < 2) {
    zoomLevel += 0.1;
    aplicarZoom();
  }
}

function zoomOut() {
  if (zoomLevel > 0.3) {
    zoomLevel -= 0.1;
    aplicarZoom();
  }
}

function aplicarZoom() {
  const arvore = document.getElementById("arvore");
  arvore.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
  document.getElementById("zoom-info").textContent =
    Math.round(zoomLevel * 100) + "%";
}

const canvas = document.getElementById("canvas");
if (canvas) {
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();

      if (e.deltaY < 0) {
        zoomIn();
      } else {
        zoomOut();
      }
    },
    { passive: false }
  );

  canvas.addEventListener("mousedown", (e) => {
    if (e.target.closest(".cartao, button, input")) return;

    isDragging = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    e.preventDefault();
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    aplicarZoom();
  });

  canvas.addEventListener("mouseup", () => {
    isDragging = false;
    canvas.style.cursor = "grab";
  });

  canvas.addEventListener("mouseleave", () => {
    isDragging = false;
    canvas.style.cursor = "grab";
  });
}

function toggleLock() {
  if (bloqueado) {
    abrirModal();
  } else {
    bloqueado = true;
    atualizarEstadoBloqueio();
  }
}

function abrirModal() {
  const modal = document.getElementById("modal-senha");
  const input = document.getElementById("input-senha");
  const erro = document.getElementById("erro-senha");

  modal.classList.add("ativo");
  input.value = "";
  erro.textContent = "";

  setTimeout(() => input.focus(), 100);

  input.onkeypress = (e) => {
    if (e.key === "Enter") {
      verificarSenha();
    }
  };
}

function fecharModal() {
  const modal = document.getElementById("modal-senha");
  modal.classList.remove("ativo");
}

function verificarSenha() {
  const input = document.getElementById("input-senha");
  const erro = document.getElementById("erro-senha");

  if (input.value === dados.senha) {
    bloqueado = false;
    atualizarEstadoBloqueio();
    fecharModal();
  } else {
    erro.textContent = "❌ Senha incorreta!";
    input.value = "";
    input.focus();
  }
}

function atualizarEstadoBloqueio() {
  const btnLock = document.getElementById("btn-lock");
  const lockIcon = document.getElementById("lock-icon");
  const controlesBackup = document.querySelector(".controles-backup");

  if (bloqueado) {
    if (lockIcon) lockIcon.src = "icons/padlock_close.png";
    btnLock.classList.add("locked");
    if (controlesBackup) {
      controlesBackup.classList.remove("visivel");
    }
  } else {
    if (lockIcon) lockIcon.src = "icons/padlock_open.png";
    btnLock.classList.remove("locked");
    if (controlesBackup) {
      controlesBackup.classList.add("visivel");
    }
  }

  renderizar();
}

function abrirModalBackup() {
  const modal = document.getElementById("modal-backup");
  const inputNome = document.getElementById("input-nome-backup");
  const erro = document.getElementById("erro-backup");

  modal.classList.add("ativo");
  inputNome.value = "";
  erro.textContent = "";
  inputNome.focus();
}

function fecharModalBackup() {
  const modal = document.getElementById("modal-backup");
  modal.classList.remove("ativo");
}

function downloadBackup() {
  const inputNome = document.getElementById("input-nome-backup");

  const nomeBackup = inputNome.value.trim() || "mental-map";
  const dataAtual = new Date().toISOString().split("T")[0];

  const backup = {
    ramos: dados.ramos,
    background: localStorage.getItem("mentalMapBackground") || null,
    timestamp: new Date().toISOString(),
    version: "1.0",
  };

  const json = JSON.stringify(backup, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${nomeBackup}-${dataAtual}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  fecharModalBackup();
}

function abrirModalRestore() {
  const modal = document.getElementById("modal-restore");
  const inputFile = document.getElementById("input-file-backup");
  const erro = document.getElementById("erro-restore");

  modal.classList.add("ativo");
  inputFile.value = "";
  erro.textContent = "";
}

function fecharModalRestore() {
  const modal = document.getElementById("modal-restore");
  modal.classList.remove("ativo");
}

function restaurarBackup() {
  const inputFile = document.getElementById("input-file-backup");
  const erro = document.getElementById("erro-restore");

  if (!inputFile.files || inputFile.files.length === 0) {
    erro.textContent = "❌ Por favor, selecione um arquivo!";
    return;
  }

  const file = inputFile.files[0];
  const reader = new FileReader();

  reader.onload = function (e) {
    try {
      const backup = JSON.parse(e.target.result);

      if (!backup.ramos) {
        erro.textContent = "❌ Arquivo de backup inválido!";
        return;
      }

      dados.ramos = backup.ramos;

      // Restore background if it exists in the backup
      if (backup.background) {
        localStorage.setItem("mentalMapBackground", backup.background);
        aplicarBackground(backup.background);
      } else {
        // Remove background if backup doesn't have one
        localStorage.removeItem("mentalMapBackground");
        removerBackground();
      }

      localStorage.setItem("mentalMapBackup", JSON.stringify(dados));

      fecharModalRestore();
      renderizar();
    } catch (error) {
      erro.textContent = "❌ Erro ao ler o arquivo!";
      console.error(error);
    }
  };

  reader.readAsText(file);
}

function abrirModalLimpar() {
  const modal = document.getElementById("modal-limpar");
  modal.classList.add("ativo");
}

function fecharModalLimpar() {
  const modal = document.getElementById("modal-limpar");
  modal.classList.remove("ativo");
}

function limparTudo() {
  dados.ramos = [
    {
      texto: "Novo",
      cor: "#4ECDC4",
      filhos: [],
    },
  ];

  localStorage.removeItem("mentalMapAutoSave");
  localStorage.removeItem("mentalMapBackup");

  fecharModalLimpar();
  renderizar();
}

function abrirModalBackground() {
  const modal = document.getElementById("modal-background");
  const inputFile = document.getElementById("input-background");
  const erro = document.getElementById("erro-background");

  modal.classList.add("ativo");
  inputFile.value = "";
  erro.textContent = "";
}

function fecharModalBackground() {
  const modal = document.getElementById("modal-background");
  modal.classList.remove("ativo");
}

function uploadBackground() {
  const inputFile = document.getElementById("input-background");
  const erro = document.getElementById("erro-background");

  if (!inputFile.files || inputFile.files.length === 0) {
    erro.textContent = "❌ Por favor, selecione uma imagem!";
    return;
  }

  const file = inputFile.files[0];

  if (!file.type.match("image/(jpeg|jpg|png)")) {
    erro.textContent = "❌ Apenas arquivos JPG ou PNG são permitidos!";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    erro.textContent = "❌ A imagem deve ter menos de 5MB!";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (e) {
    const imageData = e.target.result;

    localStorage.setItem("mentalMapBackground", imageData);

    aplicarBackground(imageData);

    fecharModalBackground();
  };

  reader.readAsDataURL(file);
}

function removerBackground() {
  localStorage.removeItem("mentalMapBackground");
  document.body.style.setProperty("--bg-image", "none");
  const existingStyle = document.querySelector("style[data-bg]");
  if (existingStyle) {
    existingStyle.remove();
  }
  fecharModalBackground();
}

function aplicarBackground(imageData) {
  const existingStyle = document.querySelector("style[data-bg]");
  if (existingStyle) {
    existingStyle.remove();
  }

  const style = document.createElement("style");
  style.setAttribute("data-bg", "true");
  style.textContent = `body::before { background-image: url('${imageData}'); }`;
  document.head.appendChild(style);
}

window.addEventListener("DOMContentLoaded", () => {
  const savedBackground = localStorage.getItem("mentalMapBackground");
  if (savedBackground) {
    aplicarBackground(savedBackground);
  }
});

function mostrarSucesso(titulo, mensagem) {
  const modal = document.getElementById("modal-sucesso");
  const tituloEl = document.getElementById("titulo-sucesso");
  const mensagemEl = document.getElementById("mensagem-sucesso");

  tituloEl.textContent = titulo;
  mensagemEl.textContent = mensagem;
  modal.classList.add("ativo");
}

function fecharModalSucesso() {
  const modal = document.getElementById("modal-sucesso");
  modal.classList.remove("ativo");
}

setInterval(() => {
  if (dados) {
    localStorage.setItem("mentalMapAutoSave", JSON.stringify(dados));
  }
}, 30000); // Auto-save every 30 seconds

window.addEventListener("DOMContentLoaded", () => {
  const autoSave = localStorage.getItem("mentalMapAutoSave");
  if (autoSave && dados) {
    const saved = JSON.parse(autoSave);
    if (confirm("Detectado um auto-save. Deseja restaurá-lo?")) {
      dados.ramos = saved.ramos;
      if (saved.senha) dados.senha = saved.senha;
      renderizar();
    }
  }
});

let desenhoAtivo = false;
let corDesenho = "#FF0000"; // Vermelho por padrão
let desenhando = false;
let canvasDesenho, ctxDesenho;

window.addEventListener("DOMContentLoaded", () => {
  canvasDesenho = document.getElementById("canvas-desenho");
  ctxDesenho = canvasDesenho.getContext("2d");

  redimensionarCanvas();
  window.addEventListener("resize", redimensionarCanvas);

  canvasDesenho.addEventListener("mousedown", iniciarDesenho);
  canvasDesenho.addEventListener("mousemove", desenhar);
  canvasDesenho.addEventListener("mouseup", pararDesenho);
  canvasDesenho.addEventListener("mouseleave", pararDesenho);

  const inputLinkUrl = document.getElementById("input-link-url");
  if (inputLinkUrl) {
    inputLinkUrl.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        adicionarNovoLink();
      }
    });
  }

  const inputLinkTitle = document.getElementById("input-link-title");
  if (inputLinkTitle) {
    inputLinkTitle.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        document.getElementById("input-link-url").focus();
      }
    });
  }
});

function redimensionarCanvas() {
  canvasDesenho.width = window.innerWidth;
  canvasDesenho.height = window.innerHeight;

  ctxDesenho.lineWidth = 3;
  ctxDesenho.lineCap = "round";
  ctxDesenho.lineJoin = "round";
}

function toggleDesenho() {
  desenhoAtivo = !desenhoAtivo;

  const btn = document.getElementById("btn-desenho");
  const controles = document.getElementById("controles-desenho");
  const canvasEl = document.getElementById("canvas-desenho");

  if (desenhoAtivo) {
    btn.classList.add("ativo");
    controles.classList.add("visivel");
    canvasEl.classList.add("ativo");
  } else {
    btn.classList.remove("ativo");
    controles.classList.remove("visivel");
    canvasEl.classList.remove("ativo");
  }
}

function setCor(cor) {
  corDesenho = cor;

  document.querySelectorAll(".btn-cor").forEach((btn) => {
    btn.classList.remove("ativo");
  });

  event.target.classList.add("ativo");
}

function iniciarDesenho(e) {
  if (!desenhoAtivo) return;

  desenhando = true;
  ctxDesenho.beginPath();
  ctxDesenho.moveTo(e.clientX, e.clientY);
  ctxDesenho.strokeStyle = corDesenho;
}

function desenhar(e) {
  if (!desenhoAtivo || !desenhando) return;

  ctxDesenho.lineTo(e.clientX, e.clientY);
  ctxDesenho.stroke();
}

function pararDesenho() {
  desenhando = false;
  ctxDesenho.beginPath();
}

function limparDesenho() {
  ctxDesenho.clearRect(0, 0, canvasDesenho.width, canvasDesenho.height);
}

function fecharDesenho() {
  toggleDesenho();
}

function abrirModalExemploJSON() {
  const modal = document.getElementById("modal-exemplo-json");
  const codeElement = document.getElementById("json-exemplo-code");

  const exemploJSON = {
    senha: "1234",
    central: {
      texto: "Family Tree",
      cor: "#FF6B6B",
    },
    ramos: [
      {
        texto: "Parents",
        titulo: "Parents",
        descricao: "Information about parents and their background",
        cor: "#4ECDC4",
        links: [
          {
            title: "Family History",
            url: "https://example.com/family-history",
          },
        ],
        filhos: [
          {
            texto: "Father",
            titulo: "Father",
            descricao: "Professional background and achievements",
            cor: "#95E1D3",
            links: [
              {
                title: "LinkedIn Profile",
                url: "https://linkedin.com/in/john-doe",
              },
              {
                title: "Company Website",
                url: "https://example-company.com",
              },
            ],
            filhos: [],
          },
          {
            texto: "Mother",
            titulo: "Mother",
            descricao: "Creative work and portfolio",
            cor: "#95E1D3",
            links: [
              {
                title: "Portfolio",
                url: "https://example.com/portfolio",
              },
            ],
            filhos: [],
          },
        ],
      },
      {
        texto: "Children",
        titulo: "Children",
        descricao: "Next generation family members",
        cor: "#FFE66D",
        filhos: [
          {
            texto: "Son",
            titulo: "Son",
            descricao: "School activities and sports interests",
            cor: "#FFF4A3",
            links: [
              {
                title: "School Website",
                url: "https://example-school.edu",
              },
              {
                title: "Sports Team",
                url: "https://example.com/sports",
              },
            ],
            filhos: [],
          },
          {
            texto: "Daughter",
            titulo: "Daughter",
            descricao: "Artistic talents and creative projects",
            cor: "#FFF4A3",
            links: [
              {
                title: "Art Gallery",
                url: "https://example.com/art-gallery",
              },
            ],
            filhos: [],
          },
        ],
      },
      {
        texto: "Extended Family",
        titulo: "Extended Family",
        descricao: "Grandparents and other relatives",
        cor: "#A8DADC",
        filhos: [
          {
            texto: "Grandparents",
            titulo: "Grandparents",
            descricao: "Family heritage and history",
            cor: "#C7EAEF",
            filhos: [],
          },
        ],
      },
    ],
  };

  codeElement.textContent = JSON.stringify(exemploJSON, null, 2);
  modal.classList.add("ativo");
}

function fecharModalExemploJSON() {
  const modal = document.getElementById("modal-exemplo-json");
  modal.classList.remove("ativo");
}

function copiarExemploJSON() {
  const codeElement = document.getElementById("json-exemplo-code");
  const text = codeElement.textContent;
  const btn = event.target;
  const originalText = btn.textContent;

  if (!navigator.clipboard) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand("copy");

      btn.textContent = "✓ " + t("copiado");
      btn.style.background = "rgba(76, 175, 80, 0.2)";

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = "";
      }, 2000);
    } catch (err) {
      console.error("Failed to copy:", err);

      btn.textContent = "✗ Error";
      btn.style.background = "rgba(244, 67, 54, 0.2)";

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = "";
      }, 2000);
    }

    document.body.removeChild(textarea);
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => {
      btn.textContent = "✓ " + t("copiado");
      btn.style.background = "rgba(76, 175, 80, 0.2)";

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = "";
      }, 2000);
    })
    .catch((err) => {
      console.error("Failed to copy:", err);

      btn.textContent = "✗ Error";
      btn.style.background = "rgba(244, 67, 54, 0.2)";

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = "";
      }, 2000);
    });
}
