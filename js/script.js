const numeroWhatsApp = "5547997788107";



const senhaAdmin = "207798";



let modoAdminAtivo = false;







const sistemas = [

{

        nome: "Eloa's Agro Pro - Gestão Agropecuária, Casa de Ração & PDV",

        categoria: "comercio",

        categoriaNome: "Varejo / PDV (ou Comércio / Estoque",

        descricao: "Sistema completo em Dark Blue para Agropecuárias, Casas de Ração, Pet Shops, Clínicas Veterinárias, Lojas de Insumos Agrícolas e Produtores Rurais. PDV Balcão ultrarrápido com integração e autodetecção Plug & Play de Balança USB (Toledo, Filizola, Urano e Elgin), venda a granel por peso (Kg) ou por valor em R$ com baixa fracionada automática no estoque, conversão de sacos fechados para quilos, controle sanitário de lote, validade, princípio ativo e período de carência para vacinas e medicamentos, impressão térmica 58mm e 80mm com QR Code PIX dinâmico, cadastro de Produtores Rurais e Tutores Pet com busca automática de CEP, alertas de vacinas com disparo direto no WhatsApp, gerador de carnê completo em PDF A4 (com canhoto para assinatura e QR Code PIX), controle de entregas rurais e fluxo de caixa gerencial. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Apresentacao_Eloas_Agro_Pro.mp4"

    },

{

        nome: "Eloas Dedetizadora & Controle de Pragas Pro",

        categoria: "os",

        categoriaNome: "Ordem de Serviço",

        descricao: "Sistema completo em Dark Blue para Dedetizadoras, Controle de Vetores, Pragas Urbanas e Higienização de Reservatórios. Certificado Oficial de Parede em PDF A4 (padrão ANVISA RDC nº 622/2022) com sua logomarca e assinatura digitalizada do Responsável Técnico; Contratos Recorrentes (CIP) com editor livre de cláusulas; Radar Inteligente de Garantias (3, 6 ou 12 meses) com semáforo e aviso no WhatsApp com 1 clique; Controle de Domissanitários e Estoque Fracionado (Princípio Ativo, Registro ANVISA, Lote, Antídoto e Afastamento); Mapeamento de Porta-Iscas & Caixas d'Água; Impressora Térmica 58mm/80mm com QR Code PIX; Busca automática de CEP; 100% Offline sem mensalidade. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Dedetizadora_Pro.mp4"

    },

{

        nome: "Eloas Energia Solar & Projetos Pro",

        categoria: "comercio",

        categoriaNome: "Engenharia, Construção & Serviços ou Comércio & Gestão",

        descricao: "Sistema completo em Dark Blue para Empresas de Energia Solar, Integradores Fotovoltaicos e Engenharia Elétrica. Simulador de Engenharia Solar com gráfico de Payback em 25 anos, Proposta Comercial em PDF A4, Controle de Unidades Consumidoras, Cronograma de Homologação em 6 etapas com fotos do telhado, Estoque com bip de código de barras, Financeiro, Impressão Térmica 58/80mm com QR Code PIX e Agenda automática de limpeza semestral. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Apresentacao_Eloas_Solar_Pro.mp4"

    },

{

        nome: "Eloa's AutoEscola & Despachante Pro 2026 — Gestão CFC & Documentação Veicular",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Autoescolas (CFC), Instrutores de Trânsito e Despachantes Documentalistas. Adaptado à Lei 2026 (CNH sem aula teórica obrigatória), carteira de créditos de aulas práticas, agenda anti-conflito por instrutor e veículo, controle de frota e KM, OS de despachante (transferência, licenciamento, ATPV-e, multas) separando taxas DETRAN de honorários, recibo térmico 58/80mm com QR Code PIX e contratos/procurações em PDF A4. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Apresentacao_Eloas_AutoEscola_COMPLETO.mp4"

    },

{

        nome: "Eloa's AutoEscola & Despachante Pro (2026)",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Autoescolas, Centros de Formação de Condutores (CFC) e Despachantes Documentalistas. Atualizado Lei 2026 (CONTRAN 1.020/2025 - sem aula teórica obrigatória e suporte ao App CNH Brasil), Funil de Leads com WhatsApp, Carteira de Créditos de Aulas, Agenda Anti-Conflito (trava saldo, inadimplência, instrutor e veículo), Controle de Frota por KM, OS Veicular completa separando Taxas DETRAN de Honorários, Quadro de Funcionários com ViaCEP, Impressora Térmica 58/80mm com QR Code PIX e Contratos/Procurações/Relatórios em PDF A4. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Apresentacao_Eloas_AutoEscola_2026.mp4"

    },

    {

        nome: "Eloa's Síndico & Condomínio Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Condomínios Residenciais e Comerciais, Associações de Moradores e Síndicos Profissionais. Sem mensalidade (Licença Vitalícia), cadastro completo de unidades, proprietários, inquilinos, veículos e pets, controle de hóspedes de temporada e portaria, balanço de caixa e pagamentos com recibo térmico 58/80mm e QR Code PIX, livro oficial de atas de reunião em PDF A4, gestão de manutenção, fossa, pintura, insumos e contratos terceirizados, gerador de avisos impressos para mural e relatório executivo de custos aos moradores. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Condominio_Pro.mp4"

    },

    {

        nome: "Cuidador Mobille Pro - Gestão de Pacientes e Plantões",

        categoria: "saude",

        categoriaNome: "Saúde, Estética & Clínicas",

        descricao: "Sistema completo em Dark Blue para Cuidadores de Idosos, Home Care, Técnicos de Enfermagem e Clínicas. Prontuário completo do paciente, prescrição de medicamentos com horários e envio direto no WhatsApp, registro de sinais vitais (PA, temperatura, saturação, glicemia), evolução clínica por turno de plantão, relatórios em PDF e backup seguro. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/video_cuidador_mobille.mp4"

    },

    {

        nome: "Eloas Depositos",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Depositos. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_depositos_vitrine.mp4"

    },

    {

        nome: "Eloas Empreiteiro Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Empreiteiro Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_empreiteiro_pro_20261226_185422.mp4"

    },

    {

        nome: "Eloas Games Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Games Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_games_pro_20261226_172645.mp4"

    },

    {

        nome: "Eloas Gesso Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Gesso Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_gesso_pro.mp4"

    },

    {

        nome: "Eloas Linhabranca",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Linhabranca. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_linhabranca_vitrine.mp4"

    },

    {

        nome: "Eloas Tecpro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Tecpro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_tecpro.mp4"

    },

    {

        nome: "Eloasfood Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloasfood Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloasfood_pro.mp4"

    },

    {

        nome: "Eloa's Sistema Atelie Faccao Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloa's Sistema Atelie Faccao Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_sistema_atelie_faccao.mp4"

    },

    {

        nome: "Eloas Almoxarifado Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Almoxarifado Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/demo_eloas_almoxarifado_pro.mp4"

    },

    {

        nome: "Eloas Marmitaria Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Marmitaria Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/demo_eloas_marmitaria_pro.mp4"

    },

    {

        nome: "Eloas Componentes",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Componentes. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/demonstracao_eloas_componentes.mp4"

    },

    {

        nome: "Eloa's Sistema Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloa's Sistema Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/demonstracao_sistema.mp4"

    },

    {

        nome: "Apresentacao Eloasodontopro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Apresentacao Eloasodontopro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/video_apresentacao_eloasodontopro.mp4"

    },

    {

        nome: "Eloas",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/video_comercial_com_audio_eloas_20261222_135708.mp4"

    },

    {

        nome: "Eloas Care Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Care Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/video_demonstracao_eloas_care_pro.mp4"

    },

    {

        nome: "Eloa's Francisca Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloa's Francisca Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/video_demonstracao_francisca.mp4"

    },

    {

        nome: "Eloas Musical Cliente",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Musical Cliente. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/video_eloas_musical_cliente_20261227_104055.mp4"

    },

    {

        nome: "Eloa's Assistencia Games Whatsapp Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloa's Assistencia Games Whatsapp Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Assistencia_Games_WhatsApp.mp4"

    },

    {

        nome: "Eloasfood Pro",

        categoria: "alimentacao",

        categoriaNome: "Alimentação, Água & Delivery",

        descricao: "Sistema completo em Dark Blue para Eloasfood Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_EloasFood_Pro.mp4"

    },

    {

        nome: "Eloasimobpro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloasimobpro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_EloasImobPro.mp4"

    },

    {

        nome: "Eloas Agro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Agro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Agro.mp4"

    },

    {

        nome: "Eloas Depositos",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloas Depositos. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Depositos_Vitrine.mp4"

    },

    {

        nome: "Eloas Empreiteiro Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloas Empreiteiro Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Empreiteiro_Pro_20261226_185422.mp4"

    },

    {

        nome: "Eloas Games",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Games. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Games_20261226_164312.mp4"

    },

    {

        nome: "Eloas Games Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Games Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Games_Pro_20261226_172645.mp4"

    },

    {

        nome: "Eloas Gesso Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloas Gesso Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_Gesso_Pro.mp4"

    },

    {

        nome: "Eloas Linhabranca",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloas Linhabranca. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_LinhaBranca_Vitrine.mp4"

    },

    {

        nome: "Eloas Tecpro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloas Tecpro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Eloas_TecPro.mp4"

    },

    {

        nome: "Gestao Igreja Eloas Whatsapp",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Gestao Igreja Eloas Whatsapp. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Gestao_Igreja_Eloas_WhatsApp.mp4"

    },

    {

        nome: "Eloa's Sistema Atelie Faccao Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloa's Sistema Atelie Faccao Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Sistema_Atelie_Faccao.mp4"

    },

    {

        nome: "Sistema Eletrico Eloas",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Sistema Eletrico Eloas. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Sistema_Eletrico_Eloas.mp4"

    },

    {

        nome: "Sistema Eletrico Eloas",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Sistema Eletrico Eloas. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Apresentacao_Sistema_Eletrico_Eloas_Completo.mp4"

    },

    {

        nome: "Eloas Almoxarifado Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Almoxarifado Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Demo_Eloas_Almoxarifado_Pro.mp4"

    },

    {

        nome: "Eloas Games",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Games. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Demo_Eloas_Games_20261226_163627.mp4"

    },

    {

        nome: "Eloas Marmitaria Pro",

        categoria: "alimentacao",

        categoriaNome: "Alimentação, Água & Delivery",

        descricao: "Sistema completo em Dark Blue para Eloas Marmitaria Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Demo_Eloas_Marmitaria_Pro.mp4"

    },

    {

        nome: "Eloas Estetica Pro",

        categoria: "saude",

        categoriaNome: "Saúde, Estética & Clínicas",

        descricao: "Sistema completo em Dark Blue para Eloas Estetica Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Demonstracao_Eloas_Estetica_Pro.mp4"

    },

    {

        nome: "Eloa's OS Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloa's OS Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/OS.mp4.mp4"

    },

    {

        nome: "Eloa's Sistema Eletrico Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloa's Sistema Eletrico Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Sistema_Eletrico.mp4.mp4"

    },

    {

        nome: "Apresentacao Eloasodontopro",

        categoria: "saude",

        categoriaNome: "Saúde, Estética & Clínicas",

        descricao: "Sistema completo em Dark Blue para Apresentacao Eloasodontopro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Apresentacao_EloasOdontoPro.mp4"

    },

    {

        nome: "Eloa's Cosmeticos Com Leitor Codigo Barras Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloa's Cosmeticos Com Leitor Codigo Barras Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Cosmeticos_Com_Leitor_Codigo_Barras.mp4"

    },

    {

        nome: "Cosmeticos Eloas Completo",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Cosmeticos Eloas Completo. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Cosmeticos_Eloas_Completo_HD.mp4"

    },

    {

        nome: "Eloas Academia",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Academia. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Demonstracao_Eloas_Academia.mp4"

    },

    {

        nome: "Eloas Care Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Care Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Demonstracao_Eloas_Care_Pro.mp4"

    },

    {

        nome: "Eloas Musical Cliente",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloas Musical Cliente. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_Eloas_Musical_Cliente_20261227_104055.mp4"

    },

    {

        nome: "Eloa's Cuidador Pro",

        categoria: "saude",

        categoriaNome: "Saúde, Estética & Clínicas",

        descricao: "Sistema completo em Dark Blue para Eloa's Cuidador Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/Video_cuidador.mp4"

    },

    {

        nome: "Eloa's App Celular Vidracaria Pro Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloa's App Celular Vidracaria Pro Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_app_celular_vidracaria_pro.mp4"

    },

    {

        nome: "Eloas Lavacao",

        categoria: "automotivo",

        categoriaNome: "Estética Automotiva & Lavação",

        descricao: "Sistema completo em Dark Blue para Eloas Lavacao. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_lavacao.mp4"

    },

    {

        nome: "Eloas Vidracaria Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloas Vidracaria Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/apresentacao_eloas_vidracaria_pro.mp4"

    },

    {

        nome: "Eloa's Assistencia Games Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloa's Assistencia Games Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/assistencia-games.mp4.mp4"

    },

    {

        nome: "Eloa's Celular Mapeado Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloa's Celular Mapeado Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/celular_mapeado.mp4"

    },

    {

        nome: "Eloas OS Game 3",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloas OS Game 3. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/eloas_os_game_3.mp4"

    },

    {

        nome: "Eloa's Gestao Eclesiastica Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloa's Gestao Eclesiastica Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/gestao-eclesiastica.mp4.mp4"

    },

    {

        nome: "Eloa's Material De Construcao Pro",

        categoria: "servicos",

        categoriaNome: "Prestação de Serviços & OS",

        descricao: "Sistema completo em Dark Blue para Eloa's Material De Construcao Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/material_de_construcao.mp4"

    },

    {

        nome: "Eloa's Otica Relojoaria Pro",

        categoria: "comercio",

        categoriaNome: "Comércio & Gestão Empresarial",

        descricao: "Sistema completo em Dark Blue para Eloa's Otica Relojoaria Pro. Controle total, relatórios em PDF e cupom térmico com PIX. Sem mensalidade!",

        preco: "R$ 250,00 (Licença Única)",

        video: "videos/video_otica_relojoaria.mp4"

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

        video: "videos/apresentacao_eloas_locagestor_pro_final.mp4"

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



        vitrine.innerHTML += '<div class="sistema-card"><div class="video-container" style="cursor:pointer;" onclick="tocarVideoExplicativo(this)"><video preload="none" playsinline poster="' + item.video.replace('videos/', 'img/capas/').replace(/(\.mp4)+$/i, '.jpg') + '"><source src="' + item.video + '" type="video/mp4"></video></div><div class="sistema-info"><span class="tag-categoria">' + item.categoriaNome + '</span><h2>' + item.nome + '</h2><p>' + item.descricao + '</p><span class="preco">' + item.preco + '</span><button onclick="pedirSistema(' + indexOriginal + ')" class="btn-whatsapp" style="width:100%; border:none; cursor:pointer; font-size:1rem;">Tratar direto comigo no WhatsApp</button>' + botoesAdmin + '</div></div>';



    }



}







function filtrar(categoria, botaoClicado) {



    document.querySelectorAll(".btn-filtro").forEach(function(btn) { btn.classList.remove("ativo"); });



    botaoClicado.classList.add("ativo");



    if (categoria === "todos") renderizarVitrine(sistemas);



    else renderizarVitrine(sistemas.filter(function(item) { return item.categoria === categoria; }));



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





function tocarVideoExplicativo(container) {
    var vid = container.querySelector('video');
    if (!vid) return;
    document.querySelectorAll('.video-container video').forEach(function(outro) {
        if (outro !== vid && !outro.paused) {
            outro.pause();
        }
    });
    if (!vid.hasAttribute('controls')) {
        vid.setAttribute('controls', 'controls');
        vid.play();
    }
}
