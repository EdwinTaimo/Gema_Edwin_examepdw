ET Performance - Webstore & Tuning
Estudante: Edwin Jerry Joaquim Taimo Gema  
Universidade Licungo  
Faculdade de Ciências e Tecnologia  
Curso: Licenciatura em Informática (2º Ano)  
Cadeira: Programação de Design Web (PDW)  
Docente: Daniel Gimo  
Avaliação: Exame Normal 
---

Descrição do Projeto
O website ET Performance é uma loja e oficina virtual especializada em serviços de reprogramação eletrónica (Remap), venda de pneus esportivos e peças de tuning (Turbos Garrett, Nitros, Bancos Recaro, Volantes e Jantes).
Estrutura e Explicação do Código
1. HTML (Estrutura Semântica)
Páginas: `index.html` (Início), `sobre.html` (Sobre Nós), `servicos.html` (Catálogo e Orçamento) e `contacto.html` (Formulário de Agendamento).
Tags principais: Uso de `header`, `nav`, `main` e `footer` para organizar o conteúdo; `table` com `thead` e `tbody` para listar os produtos; listas (`ul`/`li`) para menus e vantagens; imagens com atributo `alt` para acessibilidade.
Formulário: Contém 6 tipos de campos diferentes (`text`, `email`, `tel`, `select`, `date` e `textarea`), cada um ligado ao seu respetivo `<label>`.
2. CSS (`css/estilo.css`)
Layout: Uso de `box-sizing: border-box` para controlo das dimensões, Flexbox no cabeçalho e formulário, e Grid para os cartões de destaque na página inicial.
Estilização: Selectores de classe (`.cartao`), ID (`#banner`) e pseudo-classe `:hover` nos botões e links do menu.
Responsividade: Regra `@media (max-width: 768px)` para adaptar o menu e as grelhas aos ecrãs de telemóvel.
3. JavaScript (`js/script.js`)
Alteração Dinâmica (`click`): Na página inicial, o botão de promoção exibe uma mensagem de desconto sem recarregar a página.
Simulador de Orçamento (`click`): Na página de serviços, ao clicar em "Adicionar", o script lê o nome e o preço do produto, cria um item na lista do orçamento e soma o valor total.
Validação e Envio (`input`, `submit`, `click`): O campo de telefone valida os 9 dígitos em tempo real (`input`). Ao submeter, os campos obrigatórios, o e-mail e o telefone são validados antes de enviar o pedido diretamente para o WhatsApp (`wa.me`) ou para o E-mail (`mailto:`).
