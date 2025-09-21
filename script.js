// script.js — controla visualização e download do script Python

const pyScript = `import os

def criar_site():
    print("=== Gerador de Site Automático ===")

    # Perguntas ao usuário
    tema = input("Qual será o tema do site? (Dark, Light, Vibrantes): ").strip().lower()
    nome_site = input("Qual será o nome do site?: ").strip()
    descricao = input("Qual será a descrição do site?: ").strip()
    animacao = input("O site terá animação? (sim/não): ").strip().lower()
    elementos = input("Quais elementos o site terá? (ex: botão, imagem, link): ").strip().lower()

    # Definir estilos baseados no tema
    if tema == "dark":
        bg_color = "#121212"
        text_color = "#ffffff"
        accent = "#bb86fc"
    elif tema == "light":
        bg_color = "#ffffff"
        text_color = "#000000"
        accent = "#6200ee"
    else:  # vibrantes
        bg_color = "#ffde59"
        text_color = "#1a1a1a"
        accent = "#ff006e"

    # Criar HTML
    conteudo_main = ""
    if "botão" in elementos or "botao" in elementos:
        conteudo_main += "<button id='meuBotao'>Clique Aqui</button>\\n"
    if "imagem" in elementos:
        conteudo_main += "<img src='https://via.placeholder.com/200' alt='Imagem Exemplo' class='imagem'>\\n"
    if "link" in elementos:
        conteudo_main += "<a href='https://google.com' target='_blank'>Visite o Google</a>\\n"
    if "card" in elementos:
        conteudo_main += \"\"\"<div class=\"card\">
            <h2>Exemplo de Card</h2>
            <p>Esse é um card gerado pelo script.</p>
        </div>\\n\"\"\"

    html = f\"\"\"<!DOCTYPE html>
<html lang=\"pt-BR\">
<head>
    <meta charset=\"UTF-8\">
    <meta name=\"description\" content=\"{descricao}\">
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
    <title>{nome_site}</title>
    <link rel=\"stylesheet\" href=\"style.css\">
</head>
<body>
    <header>
        <h1>{nome_site}</h1>
        <p>{descricao}</p>
    </header>
    <main>
        {conteudo_main}
    </main>
    <script src=\"script.js\"></script>
</body>
</html>
\"\"\")

    css = f\"\"\"body {{
    background-color: {bg_color};
    color: {text_color};
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    text-align: center;
}}
header {{
    padding: 20px;
    background-color: {accent};
    color: white;
}}
button {{
    padding: 10px 20px;
    margin: 20px;
    border: none;
    border-radius: 8px;
    background-color: {accent};
    color: white;
    font-size: 18px;
    cursor: pointer;
}}
button:hover {{
    opacity: 0.8;
}}
img.imagem {{
    margin: 20px;
    border-radius: 12px;
    max-width: 200px;
}}
a {{
    display: block;
    margin: 15px;
    font-size: 18px;
    color: {accent};
    text-decoration: none;
}}
a:hover {{
    text-decoration: underline;
}}
.card {{
    background: {accent};
    color: white;
    padding: 20px;
    margin: 20px auto;
    border-radius: 12px;
    max-width: 300px;
}}
\"\"\"

    js = \"\"\"document.addEventListener(\"DOMContentLoaded\", () => {
    const botao = document.getElementById(\"meuBotao\");
    if(botao){
        botao.addEventListener(\"click\", () => {
            alert(\"Você clicou no botão!\");
        });
    }
});\"\"\"

    # Criar diretório
    if not os.path.exists(\"meu_site\"):
        os.makedirs(\"meu_site\")

    # Salvar arquivos
    with open(\"meu_site/index.html\", \"w\", encoding=\"utf-8\") as f:
        f.write(html)
    with open(\"meu_site/style.css\", \"w\", encoding=\"utf-8\") as f:
        f.write(css)
    with open(\"meu_site/script.js\", \"w\", encoding=\"utf-8\") as f:
        f.write(js)

    print(\"\\n✅ Site gerado com sucesso na pasta 'meu_site'!\")


if __name__ == \"__main__\":
    criar_site()
`;

// helpers
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');
const toggleBtn = document.getElementById('toggleBtn');
const codeWrap = document.getElementById('codeWrap');
const codeBlock = document.getElementById('codeBlock');

function downloadScript(filename, content){
  const blob = new Blob([content], { type: 'text/x-python' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function escapeHtml(s){
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

downloadBtn.addEventListener('click', () => {
  downloadScript('site_generator.py', pyScript);
  downloadBtn.textContent = 'Download iniciado ✓';
  setTimeout(()=> downloadBtn.textContent = 'Baixar Script (.py)', 2000);
});

copyBtn.addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(pyScript);
    copyBtn.textContent = 'Copiado ✓';
    setTimeout(()=> copyBtn.textContent = 'Copiar para área de transferência', 1500);
  }catch(err){
    alert('Não foi possível copiar automaticamente. Abra o código e copie manualmente.');
  }
});

toggleBtn.addEventListener('click', () => {
  if(codeWrap.classList.contains('hidden')){
    codeBlock.textContent = pyScript;
    codeWrap.classList.remove('hidden');
    toggleBtn.textContent = 'Ocultar código';
  } else {
    codeWrap.classList.add('hidden');
    toggleBtn.textContent = 'Mostrar código';
  }
});