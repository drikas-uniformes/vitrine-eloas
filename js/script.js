const numeroWhatsApp = "5547997788107";
const senhaAdmin = "207798";
let modoAdminAtivo = false;

const sistemas = [
{
        nome: "Eloa's Musical & Áudio Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Lojas de Instrumentos Musicais, Áudio Profissional, Som para Igrejas e Oficina de Luteria. PDV com Leitor de Código de Barras (Bip) e Estoque Anexo com Baixa Automática; Catálogo Musical (Violões, Guitarras, Som Pro, Cordas por Calibre, Palhetas e Nº de Série); Gerador EAN-13; Orçamento Executivo PDF A4 com QR Code PIX e Envio Direto WhatsApp; Oficina de Luteria (OS); Balanço Executivo de Caixa Auditado; Cupom Térmico 80mm e 58mm; Login Individual por Funcionário; Licença Vitalícia sem Mensalidades. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/video_eloas_musical_cliente_20261227_104055.mp4"
    },

{
        nome: "empreiteiro e ramo de atividades",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para inpremteiroa. calculadora por metro cubico, e outras funcções Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_eloas_empreiteiro_pro_20261226_185422.mp4"
    },

{
        nome: "Eloas Games Pro — Gestão Completa para Assistência Técnica & Loja Gamer",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Assistência Técnica de Videogames, Controles, PC Gamer e Lojas de Games. Ordens de Serviço com Laudo Técnico e Catálogo de Consoles (PS5, Xbox, Switch, PC Gamer), Alerta Automático de Bancada (+10 dias), Controle de Estoque Crítico, QR Code PIX Instantâneo, Fluxo de Caixa Completo e Envio de Relatórios PDF A4 no WhatsApp Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_eloas_games_pro_20261226_172645.mp4"
    },

{
        nome: "Eloa's Estética Clínica Pro 3.0 — Gestão de Estética, Depilação & Harmonização",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Clínicas de Estética Avançada, Depilação a Laser, Harmonização Facial, Biomedicina Esteta e Spas. Agenda por Cabine e Profissional, Prontuário Completo de Pacientes, Ficha de Anamnese Digital + Rastreabilidade de Lote ANVISA e Termo de Consentimento em PDF A4, Controle de Pacotes e Sessões, Fluxo de Caixa com Cálculo Automático de Comissões, Cupom Térmico 80mm com QR Code PIX e Tour Guiado Narrado (Funciona 100% Offline sem Mensalidade) Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 300,00 (Licenca Unica)",
        video: "videos/demonstracao_sistema.mp4"
    },

{
        nome: "Eloas_Agro - Sistema Completo para Agropecuária & Pet Shop",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para PDV ágil com leitor de código de barras (bip), venda de ração em saco fechado e fracionada a granel (Kg), controle de lote e validade, estoque integrado ao fluxo de caixa, cadastro completo de clientes/produtores rurais e fornecedores com busca de CEP online/offline, cupom térmico 80mm com QR Code e relatórios executivos em PDF A4.. Agropecuária, Casa de Rações, Pet Shop e Produtos Veterinários Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demonstracao_sistema.mp4"
    },

{
        nome: "ELOA'S COMPONENTES ELETRÔNICOS — Gestão, Lotes & PDV",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Lojas de Componentes Eletrônicos, Assistências Técnicas e Distribuidores. PDV Caixa Rápido estilo supermercado, controle de estoque por Lote e PIB (Part Number), localização exata por Bloco/Gaveta, cupom térmico 80mm/58mm com QR Code PIX oficial e autenticidade, histórico com reimpressão, cadastro completo de Clientes PF/PJ e Fornecedores com CEP offline/online, Contas a Pagar e Relatórios Executivos em formato Livro PDF com divisórias. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demonstracao_eloas_componentes.mp4"
    },

{
        nome: "Eloa's Refrigeração & Linha Branca 3.0 — Gestão de Assistência Técnica",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Assistência Técnica e Manutenção de Refrigeração e Linha Branca (Geladeiras, Freezers, Micro-ondas e Máquinas de Lavar). Ordem de Serviço completa com peças vinculadas, diagnóstico técnico e garantia; Laudo e Orçamento executivo em PDF A4 com QR Code PIX integrado; Envio direto da OS para o WhatsApp do cliente com 1 clique; PDV de Balcão rápido com leitura de código de barras (bip), baixa automática no estoque e Cupom Térmico 80mm com QR Code PIX; Controle completo de estoque de peças (sensores, magnetrons, eletrobombas, gases) com margem de lucro; Cadastro de clientes com busca automática de endereço pelo CEP e máscaras de CPF/CNPJ; Histórico de eletrodomésticos por cliente (marca, modelo, voltagem, série/gás); Fluxo de Caixa com Balanço Financeiro executivo em PDF; Sistema offline blindado com licença vitalícia e sem mensalidades. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_eloas_linhabranca_vitrine.mp4"
    },

{
        nome: "Eloa's Depósitos - Sistema de Gestão, PDV e Estoque Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Depósito de Bebidas, Distribuidora de Água e Gás e Conveniências. PDV rápido com leitor de código de barras, controle de fiado por cliente, fluxo de caixa, balanço e relatórios, recibo em impressora térmica com QR Code PIX e backup. Licença vitalícia sem mensalidades! Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_eloas_depositos_vitrine.mp4"
    },

{
        nome: "Sistema de Gestão e Ordem de Serviço para Eletrônica (TVs e Som)",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Assistência Técnica de TVs, Som e Eletrônicos em Geral. Controle completo de Ordem de Serviço (OS), orçamento com impressão e QR Code PIX, controle de estoque de peças, fluxo de caixa e garantia. Licença vitalícia sem mensalidades! Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/video_comercial_com_audio_eloas_20261222_135708.mp4"
    },

{
        nome: "Eloa's Depósitos Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Depósitos de Bebidas, Materiais de Construção, Distribuidoras e Comércio Geral. PDV rápido com leitor de código de barras, cupom térmico 80mm com QR Code PIX, controle de estoque mínimo, cadastro de clientes com buscador nacional de CEP offline/online, controle de fiado e crediário, fluxo de caixa completo e relatórios em PDF A4. Ativação vitalícia sem mensalidades. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demonstracao_sistema.mp4"
    },

{
        nome: "Eloa's Depósitos Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Depósitos de Bebidas, Materiais de Construção, Distribuidoras e Comércio Geral. PDV rápido com leitor de código de barras, cupom térmico 80mm com QR Code PIX, controle de estoque mínimo, cadastro de clientes com buscador nacional de CEP offline/online, controle de fiado e crediário, fluxo de caixa completo e relatórios em PDF A4. Ativação vitalícia sem mensalidades. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demonstracao_sistema.mp4"
    },

{
        nome: "Eloas Assistência Técnica de TV & Som Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Assistência Técnica de TVs (LED, OLED, QLED), Caixas Amplificadas, Receivers, Home Theater e Eletrônica. Ordens de Serviço com Checklist Visual de Avarias na Entrada, Impressão O.S. PDF A4 em 2 Vias, Controle de Garantia, Estoque de Peças e Barramentos LED com Leitor de Código de Barras (BIP) e Alerta de Estoque Mínimo, PDV Balcão com Cupom Térmico 80mm e QR Code PIX Oficial, Cadastro de Clientes com Busca Automática de CEP Nacional e WhatsApp, Relatório Executivo de Balanço de Caixa PDF A4 com Gráficos e Backup em 1 Clique. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demonstracao_sistema.mp4"
    },

{
        nome: "Eloa's Cuidador Pro + App Mobile",
        categoria: "saude",
        categoriaNome: "Saúde & Clínicas",
        descricao: "Sistema completo em Dark Blue para Cuidadores de Idosos, Home Care, Enfermagem e Clínicas de Repouso. Sistema completo para computador + aplicativo mobile para celular, agenda de medicamentos, prontuário digital, check-in diário, relatórios completos e licença vitalícia sem mensalidades Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/video_demonstracao_eloas_care_pro.mp4"
    },

{
        nome: "Eloa's Cuidador Pro",
        categoria: "saude",
        categoriaNome: "Saúde & Clínicas",
        descricao: "Sistema completo em Dark Blue para Cuidadores de Idosos, Home Care e Casas de Repouso. Prontuario Completo com Busca Nacional de CEP, Controle Rigoroso de Medicamentos e Estoque, Diario de Bordo com Sinais Vitais e Passagem de Plantao, Agenda Medica, Escala de Cuidadores, Fluxo de Caixa com Gerador Oficial de QR Code PIX e Cupom Termico, Relatorios Executivos PDF A4, QR Code de Emergencia, Robo Vigilante e Detetive de Tela Autoajustavel. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/video_demonstracao_eloas_care_pro.mp4"
    },

{
        nome: "Eloas Odonto Pro",
        categoria: "saude",
        categoriaNome: "Saúde & Clínicas",
        descricao: "Sistema completo em Dark Blue para Denstistas e esteticas Bucal. todas funcionabilidades do dia a dia, e sem mensalidade Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/video_apresentacao_eloasodontopro.mp4"
    },

{
        nome: "Eloa's Academia & Studio Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Academias de Musculação, Boxes de CrossFit, Studios de Pilates, Funcional e Personal Trainers. Catraca Inteligente na recepção (Liberação/Bloqueio por Nome ou CPF), Cobrança via QR Code PIX Oficial e WhatsApp 1-Clique, Recibo Térmico 80mm, Ficha de Treino, Avaliação Física com IMC OMS e Evolução de Peso, Balanço Mensal de Caixa com Relatório Executivo em PDF e Blindagem de Banco SQLite Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demonstracao_sistema.mp4"
    },



{
        nome: "Eloa's Marmitaria Pro - Gestão de Pedidos & Delivery",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Marmitarias, Restaurantes, Delivery de Refeições, Cozinhas Industriais e Lanchonetes. Central de Pedidos Balcão e Delivery com cálculo de troco, Impressão Térmica 80mm (48 colunas), Cadastro de Clientes com taxa automática por bairro, Cardápio por tamanhos (P, M, G, Executiva e Bebidas), Fechamento de Caixa (PIX, Dinheiro e Cartões), Balanço Mensal de Entradas e Saídas com Relatório Executivo em PDF, Login com senha personalizável e Backup opcional para Pen Drive ou HD Externo. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demo_eloas_marmitaria_pro.mp4"
    },

{
        nome: "Eloa's Gesso Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Gesseiros, Drywall, Sancas, Forros e Acabamentos. Cálculo automático por m² e Metro Linear (sancas/tabicas), controle de estoque com alerta mínimo, relatório de balanço financeiro (lucro líquido real), cadastro completo de clientes com busca de CEP, equipe/funcionários com PIX, cupom térmico 80mm, login com senha e banco SQLite blindado que roda em qualquer Windows. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_eloas_gesso_pro.mp4"
    },

{
        nome: "Eloa's Vidraçaria & Serralheria Pro (App Celular PWA)",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Vidraçarias, Serralherias e Esquadrias de Alumínio (Android e iPhone). Aplicativo mobile (PWA) para fazer orçamentos sob medida (m²) direto no celular na casa do cliente ou na obra. Calcula largura x altura automaticamente, envia o orçamento detalhado no WhatsApp com 1 toque, gerencia clientes, prazos, tabela de vidros/ferragens e chave PIX. Instala na tela inicial do Android e iPhone e funciona 100% offline sem mensalidade. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_app_celular_vidracaria_pro.mp4"
    },

{
        nome: "Eloa's Vidraçaria & Serralheria Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Vidraçarias, Serralherias e Esquadrias de Alumínio. Orçamentos sob medida com cálculo automático em m², controle de prazos de entrega e instalação, PDF profissional com logomarca e QR Code PIX, envio direto no WhatsApp, cadastro de clientes, catálogo de vidros e ferragens, caixa financeiro e login com senha. 100% offline sem mensalidade. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_eloas_vidracaria_pro.mp4"
    },

{
        nome: "Eloa's TecPro - Assistência Técnica & Refrigeração",
        categoria: "os",
        categoriaNome: "Ordem de Serviço (OS)",
        descricao: "Sistema completo em Dark Blue para Assistência Técnica Geral, Refrigeração, Ar-Condicionado, Linha Branca, Eletrônica e Informática. Sistema 100% offline sem mensalidades; Laudo Técnico Fotográfico em PDF A4; Conexão direta com celular via QR Code Wi-Fi para envio de fotos da bancada; Campos técnicos exclusivos para Refrigeração (Gás Refrigerante, BTUs, Pressão PSI e Voltagem); Leitor e Gerador de Código de Barras para peças sem etiqueta; Impressão de Comprovante Térmico 80mm; QR Code PIX automático no orçamento; Controle de Caixa e envio rápido pelo WhatsApp. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/apresentacao_eloas_tecpro.mp4"
    },

{
        nome: "EloasImobPro - Gestão de Imóveis, Kitnets & Temporada",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Imobiliárias, Locação de Kitnets, Casas, Apartamentos e Aluguel de Temporada. 100% Offline no Windows, Cadastro Completo com Quartos/m²/Ambientes, Contratos Mensais e Reservas de Temporada com Parcelas Automáticas, Cobrança PIX na Impressora Térmica 80mm com QR Code, Recibos A4 e Relatórios Gerenciais Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 300,00 (Licenca Unica)",
        video: "videos/demonstracao_sistema.mp4"
    },

{
        nome: "Gestão Profissional — Ateliê de Corte & Costura e Facção",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Ateliês de Costura Sob Medida, Oficinas de Confecção, Facções Têxteis e Reformas de Roupas. Pedidos sob medida com ficha completa de 8 medidas, controle de lotes de facção com grade do P ao GG, leitor e gerador automático de código de barras, cupom térmico 80mm com QR Code PIX, fluxo de caixa com relatórios A4 em PDF, 100% offline e backup com 1 clique. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 300,00 (Licenca Unica)",
        video: "videos/apresentacao_sistema_atelie_faccao.mp4"
    },

{
        nome: "Eloa's Ótica & Relojoaria Pro 1.0",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Óticas, Laboratórios Ópticos, Relojoarias e Joalherias. Ficha completa de Receitas Ópticas (Longe, Perto, DNP, DP, Adição e Altura Pupilar), O.S. dupla para Laboratório Óptico e Bancada de Relojoaria (bateria, vedação e revisão), PDV com leitor de código de barras, QR Code PIX na tela, Crediário Próprio com Carnê em PDF A4, Cupom Térmico 80mm, Certificado de Garantia, WhatsApp Web direto, Fluxo de Caixa com senha administrativa e Backup automático. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 300,00 (Licenca Unica)",
        video: "videos/video_demonstracao_francisca.mp4"
    },

{
        nome: "Eloa's Almoxarifado Pro",
        categoria: "comercio",
        categoriaNome: "Comércio & Vendas",
        descricao: "Sistema completo em Dark Blue para Almoxarifado, Materiais Elétricos, Construção, Ferramentas & EPIs. 100% Offline, Gerador Automático de Código de Barras EAN-13, Endereçamento (Corredor/Prateleira/Bin-Box), Cupom Térmico 80mm com Assinatura, Cautela de Ferramentas, Inventário Executivo PDF A4 e Backup 1-Clique. Sem mensalidade, 100% offline, backup seguro e suporte na instalacao.",
        preco: "R$ 250,00 (Licenca Unica)",
        video: "videos/demo_eloas_almoxarifado_pro.mp4"
    },

             {
        nome: "Eloa's Food & Delivery Pro 1.0 - Gestão para Marmitaria, Pizzaria e Lanchonete",
        categoria: "comercio",
        categoriaNome: "Comercio & Vendas",
        descricao: "Sistema completo em Dark Blue para Delivery, Marmitaria, Pizzaria, Açaiteria e Lanchonete. PDV rápido com integração de balança (KG) e leitor de código de barras, taxa de entrega automática por bairro, controle de cozinha e entregas, estoque, caixa com QR Code PIX automático, impressão de cupom térmico 80mm e backup USB.",
        preco: "R$ 250,00 (Licença Única)",
        video: "videos/apresentacao_eloasfood_pro.mp4"
    },

         {
        nome: "Eloas Materiais de Construção",
        categoria: "comercio",
        categoriaNome: "Comercio & Vendas",
        descricao: "Sistema completo em Dark Blue para Material Construção e venda em deposito. calculadora metro cubico integrada e muito mais, PDV rapido com leitor de codigo de barras.",
        preco: "R$ 250,00 (Licença Única)",
        video: "videos/material_de_construcao.mp4"

    },
      
        {
    nome: "Eloa's Lavação & Estética Pro 1.0 - Gestão para Lava-Rápido",
    categoria: "automotivo",
    categoriaNome: "Estética Automotiva & Lavação",
    descricao: "Sistema completo em Dark Blue para Lavação e Estética Automotiva. Ordem de Lavagem com checklist de vistoria, controle de prisma/box, cadastro de clientes PF/PJ e veículos, cupom térmico 80mm com QR Code PIX e fluxo de caixa com balanço em PDF.",
    preco: "R$ 220,00 (Licença Única)",
    video: "videos/video_interativo_lavacao.mp4"
        },

      {
nome: "Eloa's DiskGás & Água Pro 1.0 - Distribuidora de Água, Gás & Bebidas",
categoria: "comercio",
categoriaNome: "Distribuidora de Água, Gás & Bebidas",
descricao: "Sistema completo em Dark Blue para Distribuidoras de Água, Gás e Bebidas. PDV rápido com busca por telefone, controle de comodato (galões, botijões e cascos), estoque cheio/vazio, QR Code PIX na tela, cupom térmico 58mm/80mm, gestão de entregadores, fluxo de caixa e relatórios executivos em PDF. Sem mensalidade!",
preco: "R$ 250,00 (Licença Única)",
video: "videos/video_interativo_diskgas.mp4"
},

      {
        nome: "Eloa's LocaGestor Pro 1.0 - Locadora de Equipamentos & Ferramentas",
        categoria: "comercio",
        categoriaNome: "Locadora de Equipamentos & Ferramentas",
        descricao: "Sistema completo em Dark Blue para Locadoras de Equipamentos, Ferramentas Elétricas, Andaimes e Máquinas. Leitor e gerador automático de código de barras com etiqueta térmica, Cupom 80mm, Contrato PDF A4 com QR Code PIX, controle de diárias e alertas de atraso.",
        preco: "R$ 250,00 (Licença Única)",
        video: "videos/apresentacao_eloas_locagestor_pro_final.mp4",

    },

              {
        nome: "Eloa's AutoGestor Pro 1.0 — Oficina Mecânica, Auto Elétrica & Estética",
        categoria: "automotivo",
        categoriaNome: "Oficina Mecânica & Auto Center",
        descricao: "Sistema completo em Dark Blue para Oficinas Mecânicas, Auto Elétricas e Estética Automotiva. Ordem de Serviço com checklist, PDV com leitor de código de barras, Cupom Térmico 80mm e Orçamento PDF com QR Code PIX, controle de estoque, comissões de mecânicos, alertas de revisão via WhatsApp, Fluxo de Caixa e Relatórios Gerenciais.",
        preco: "R$ 250,00 (Licença Única)",
        video: "videos/video_demo_sincronizado.mp4"
    },

          {
        nome: "PetPro Gestão 1.0 — Pet Shop & Banho e Tosa",
        categoria: "pet",
        categoriaNome: "Pet Shop & Banho e Tosa",
        descricao: "Sistema completo em Dark Blue para Pet Shop, Banho e Tosa. Agenda com cálculo de comissão, Cadastro de Tutores e Pets, PDV/Estoque, Comprovante Térmico 80mm, QR Code PIX e Fluxo de Caixa. Sem mensalidades.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/apresentacao_completa_petpro_v1.mp4"
    },

      {
        nome: "Eloa's OS Celulares 3.0 — Assistência Técnica Smartphones & Loja Mobile",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Sistema completo em Midnight Slate para Assistência Técnica de Celulares e Loja Mobile. Ordem de Serviço com IMEI 1/2 e senha, Checklist Técnico 14 pontos (Entrada/Saída), Vitrine de Seminovos e Trade-in, PDV com Leitor de Código de Barras, PDF A4 com QR Code PIX, Cupom Térmico 80mm, WhatsApp, Fluxo de Caixa e Backup USB.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/video_demo_eloas_oscelulares.mp4"
    },

              {
        nome: "Eloa's Soluções TI 2.1 — Assistência Técnica PC & Notebooks",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Sistema completo em Dark Blue para Assistência Técnica de Informática, PC Gamer e Notebooks. Ordem de Serviço com Service Tag, PDV com leitor de código de barras, PIX QR Code automático, impressão térmica (58mm/80mm), PDF A4 e fluxo de caixa.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/eloas_notebooks_2_1.mp4"
    },

          {
        nome: "Eloa's OS Pro 3.0 — Assistência Técnica, PDV & Games",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Sistema completo em Dark Blue para Assistência Técnica, Loja de Games e Comércio. Ordem de Serviço, PDV com leitor de código de barras, PIX QR Code automático, impressão térmica não fiscal (58mm/80mm), PDF A4 e fluxo de caixa.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/eloas_os_pro_3.mp4"
    },

      {
    nome: "Loja Cosmético 2.4 — Gestão & PDV Completo",
    categoria: "comercio",
    categoriaNome: "Comércio",
    descricao: "Sistema completo para Perfumaria e Loja de Cosméticos em Dark Blue: PDV rápido com leitor de código de barras, controle de volume (ML/g) e margem de lucro, crediário parcelado, QR Code PIX na tela, Cupom Térmico 80mm, recibo WhatsApp e Relatório Mensal A4 em PDF.",
    preco: "R$ 220,00 (Licença Única)",
    video: "videos/video_apresentacao_eloas_completo_hd.mp4"
  },

    {
        nome: "Sistema de Gestão & PDV - Loja de Roupas",
        categoria: "comercio",
        categoriaNome: "Comércio",
        descricao: "Sistema completo para Loja de Roupas em Dark Blue: PDV com leitor de código de barras, QR Code PIX na tela, cupom fiscal/térmico, etiquetas EAN-13, grade Masculino/Feminino, trocas com vale-crédito, comissão de vendedores e backup USB.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/video_demonstracao_loja.mp4"
    },
    {
        nome: "Assistência Técnica Games & Ordem de Serviço",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Controle completo de OS para assistência de consoles, controles e PC gamer. Cadastro de clientes, status do reparo, garantia e impressão de recibos.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/assistencia-games.mp4"
    },
    {
        nome: "Gestão Eclesiástica - Eloa's Soluções",
        categoria: "igreja",
        categoriaNome: "Igrejas",
        descricao: "Sistema completo para administração de igrejas: cadastro de membros, controle financeiro (dízimos e ofertas), emissão de carteirinhas e relatórios.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/gestao-eclesiastica.mp4"
    },
    {
        nome: "Sistema Ordem de Serviço (OS)",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Sistema ágil para emissão e controle de Ordens de Serviço, cadastro de clientes, orçamentos e histórico de atendimentos.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/os.mp4"
    },
    {
        nome: "AgendaPro - Salão & Barbearia",
        categoria: "agendamento",
        categoriaNome: "Agendamentos",
        descricao: "Sistema completo para salões de beleza e barbearias. Agendamento de horários, controle de profissionais, comissões e caixa diário.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/salao_barbearia.mp4"
    },
    {
        nome: "Sistema Elétrico & Serviços Técnicos",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Gestão completa para eletricistas e empresas de manutenção elétrica: orçamentos, materiais, clientes e ordens de serviço.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/sistema_eletrico.mp4"
    },
    {
        nome: "Pro Pintura - Gestão & Orçamentos",
        categoria: "comercio",
        categoriaNome: "Serviços & Comércio",
        descricao: "Sistema especializado para pintores e empresas de pintura: cálculo de metragem, orçamento de materiais, cronograma e recibos.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/apresentacao_pro_pintura.mp4"
    }
];

function pedirSistema(index) {
    const item = sistemas[index];
    const msg = "Olá! Tenho interesse no sistema " + item.nome + " (" + item.preco + ") da Eloa's Solutions.";
    chamarZap(msg);
}

function renderizarVitrine(lista) {
    const vitrine = document.getElementById("vitrine");
    if (!vitrine) return;
    vitrine.innerHTML = "";
    for (let i = 0; i < lista.length; i++) {
        const item = lista[i];
        const indexOriginal = sistemas.indexOf(item);
        let botoesAdmin = "";
        if (modoAdminAtivo) {
            botoesAdmin = '<div style="display:flex; gap:8px; margin-top:12px; border-top:1px solid #334155; padding-top:10px;"><button onclick="editarSistema(' + indexOriginal + ')" style="flex:1; background:#f59e0b; color:#000; border:none; padding:10px; border-radius:6px; font-weight:bold; cursor:pointer;">✏️ Editar Preço</button><button onclick="removerSistema(' + indexOriginal + ')" class="btn-excluir" style="flex:1; margin-top:0; padding:10px;">🗑️ Excluir</button></div>';
        }
        vitrine.innerHTML += '<div class="sistema-card"><div class="video-container"><video controls preload="metadata" playsinline><source src="' + item.video + '" type="video/mp4"></video></div><div class="sistema-info"><span class="tag-categoria">' + item.categoriaNome + '</span><h2>' + item.nome + '</h2><p>' + item.descricao + '</p><span class="preco">' + item.preco + '</span><button onclick="pedirSistema(' + indexOriginal + ')" class="btn-whatsapp" style="width:100%; border:none; cursor:pointer; font-size:1rem;">Tratar direto comigo no WhatsApp</button>' + botoesAdmin + '</div></div>';
    }
}

function filtrar(categoria, botaoClicado) {
    document.querySelectorAll(".btn-filtro").forEach(function(btn) { btn.classList.remove("ativo"); });
    botaoClicado.classList.add("ativo");
    if (categoria === "todos") renderizarVitrine(sistemas);
    else renderizarVitrine(sistemas.filter(function(item) { return item.categoria === categoria; }));
}

function abrirAdmin() {
    const s = prompt("Área Restrita — Digite sua senha:");
    if (s === senhaAdmin) {
        modoAdminAtivo = true;
        document.getElementById("painel-admin").classList.remove("oculto");
        window.scrollTo({ top: 0, behavior: "smooth" });
        renderizarVitrine(sistemas);
    } else if (s !== null) {
        alert("Senha incorreta!");
    }
}

function fecharAdmin() {
    modoAdminAtivo = false;
    document.getElementById("painel-admin").classList.add("oculto");
    renderizarVitrine(sistemas);
}

function editarSistema(index) {
    const novoPreco = prompt("Novo preço para '" + sistemas[index].nome + "':", sistemas[index].preco);
    if (novoPreco !== null && novoPreco.trim() !== "") {
        sistemas[index].preco = novoPreco.trim();
        renderizarVitrine(sistemas);
    }
}

function removerSistema(index) {
    if (confirm("Excluir '" + sistemas[index].nome + "' da vitrine?")) {
        sistemas.splice(index, 1);
        renderizarVitrine(sistemas);
    }
}

renderizarVitrine(sistemas);
