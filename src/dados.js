// ===== Ajuste aqui: precos e links de compra =====
export const PRECO_KIT = 9.90         // preco de cada kit tematico, em reais
export const PRECO_COMPLETA = 60      // preco da Colecao Completa, em reais
export const PRECO_DESAFIO = 19.90    // preco do Desafio de Ferias avulso (bonus gratis na Colecao Completa)
export const PRECO_TRUNFO = 19.90     // preco da Colecao Trunfo (so os jogos de Trunfo, sem as atividades)

// links de checkout da Cakto (https://...). Vazio = botao "Em breve" no lugar do botao de compra
export const LINK_DINOSSAUROS = 'https://pay.cakto.com.br/36emq5u_1380389'
export const LINK_FUNDO_DO_MAR = 'https://pay.cakto.com.br/cxw3a3n_1380401'
export const LINK_BICHOS = 'https://pay.cakto.com.br/ysvaa64_1380408'
export const LINK_VEICULOS = 'https://pay.cakto.com.br/t4eprix_1380412'
export const LINK_CIENCIA = 'https://pay.cakto.com.br/34snswt_1380420'
export const LINK_MUNDO = 'https://pay.cakto.com.br/36sehhw_1380423'
export const LINK_BRASIL = 'https://pay.cakto.com.br/36fipda_1380426'
export const LINK_MITOLOGIA = 'https://pay.cakto.com.br/vir8rtw_1380428'
export const LINK_CORPO = 'https://pay.cakto.com.br/qwtohor_1391406'
export const LINK_COMPLETA = 'https://pay.cakto.com.br/33m63tk_1380435'
export const LINK_DESAFIO = 'https://pay.cakto.com.br/c28sk6s_1402538'
export const LINK_TRUNFO = 'https://pay.cakto.com.br/ks4mib9_1403753'  // Colecao Trunfo

// checklists: 4 pacotes (PRECO_PACOTE_CHK cada) ou o Checklists Completo
export const PRECO_PACOTE_CHK = 9.90   // preco de cada pacote de checklists, em reais
export const PRECO_CHECKLISTS = 24.90  // preco do Checklists Completo, em reais
export const LINK_CHECKLISTS = 'https://pay.cakto.com.br/w6mdp7m_1380480'  // Checklists Completo
export const LINK_CHK_ROTINA = 'https://pay.cakto.com.br/39xs4hq_1381188'
export const LINK_CHK_PASSEIOS = 'https://pay.cakto.com.br/688qnsh_1381207'
export const LINK_CHK_HABITOS = 'https://pay.cakto.com.br/36c76m9_1381212'
export const LINK_CHK_ESPORTES = 'https://pay.cakto.com.br/72u5hiz_1381215'

// contato
export const WHATSAPP = '5549988198409'  // DDI + DDD + numero, so digitos (ex.: 5511999998888)
export const INSTAGRAM = 'curiosidades.do.anjinho'  // usuario do Instagram, sem @
export const WHATSAPP_MSG = 'Olá! Vim pelo site Curiosidades do Anjinho e quero saber mais sobre os kits.'
// chave de acesso do Web3Forms (web3forms.com): as mensagens do formulario chegam no e-mail cadastrado nela.
// E publica por natureza (fica no HTML). Vazio = o formulario abre o WhatsApp com a mensagem.
export const WEB3FORMS_KEY = 'f4bf7a1b-e8eb-443b-9761-b91c024ffcf6'
// =================================================

export const brl = (v) => v.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: Number.isInteger(v) ? 0 : 2
})

// Numeros de contar() em marketing/gerar.py (03/12/2026). Atualize aqui quando entrar baralho ou material novo.
export const KITS = [
    {
        id: 'dinossauros',
        link: LINK_DINOSSAUROS,
        titulo: 'Dinossauros',
        cor: '#5f3dc4',
        capa: 'dinossauros',
        baralhos: 4,
        atividades: 121,
        temas: 'Dinossauros, Dinossauros 2, Pré-Históricos e Animais Extintos.'
    },
    {
        id: 'fundo-do-mar',
        link: LINK_FUNDO_DO_MAR,
        titulo: 'Fundo do Mar',
        cor: '#1971c2',
        capa: 'tubaroes',
        baralhos: 6,
        atividades: 175,
        temas: 'Tubarões, Vida Marinha, Peixes (2), Mamíferos Marinhos, Crustáceos e Moluscos.'
    },
    {
        id: 'bichos',
        link: LINK_BICHOS,
        titulo: 'Bichos do Mundo',
        cor: '#2b8a3e',
        capa: 'felinos',
        baralhos: 23,
        atividades: 672,
        temas: 'Felinos, Safári, Cães (2), Cobras, Aves (2), Pássaros (2), Répteis, Anfíbios, Aranhas, Insetos (4), Venenosos, Fazenda, Madagascar, Ártico, Antártida, Raças de Gatos e Raças de Cavalos.'
    },
    {
        id: 'veiculos',
        link: LINK_VEICULOS,
        titulo: 'Veículos e Máquinas',
        cor: '#c92a2a',
        capa: 'carros',
        baralhos: 12,
        atividades: 351,
        temas: 'Carros, Aviões, Trens, Motos, Navios, Helicópteros, Máquinas Gigantes, Militares, Tanques, Caças e Aviões Militares, Navios de Guerra e Helicópteros Militares.'
    },
    {
        id: 'ciencia',
        link: LINK_CIENCIA,
        titulo: 'Espaço e Ciência',
        cor: '#364fc7',
        capa: 'espaco',
        baralhos: 16,
        atividades: 465,
        temas: 'Espaço, Planetas e Luas, Foguetes, Inventores, Montanhas e Vulcões, Frutas, Vírus, Bactérias, Doenças da História, Pedras e Minerais, Elementos Químicos, Fenômenos da Natureza, Árvores do Mundo, Sondas e Satélites, Flores e Plantas Incríveis.'
    },
    {
        id: 'mundo',
        link: LINK_MUNDO,
        titulo: 'Volta ao Mundo',
        cor: '#0c8599',
        capa: 'paises',
        baralhos: 18,
        atividades: 444,
        temas: 'Países do Mundo, Américas, Europa, Ásia, África (2), Oceania, Seleções, Construções, Moedas, Esportes Olímpicos, Rios e Lagos, Estádios, Castelos, Capitais, Faróis do Mundo, Instrumentos Musicais e Artes e Pintores.'
    },
    {
        id: 'brasil',
        link: LINK_BRASIL,
        titulo: 'Brasil',
        cor: '#2f9e44',
        capa: 'fauna-brasil',
        baralhos: 7,
        atividades: 227,
        temas: 'Fauna do Brasil, Folclore, Parques, Cidades, Esportes do Brasil e Jiu-Jítsu (adulto e infantil).'
    },
    {
        id: 'mitologia',
        link: LINK_MITOLOGIA,
        titulo: 'Mitologia',
        cor: '#e67700',
        capa: 'grega',
        baralhos: 4,
        atividades: 113,
        temas: 'Mitologia Grega, Nórdica, Egípcia e Criaturas Mitológicas.'
    },
    {
        id: 'corpo',
        link: LINK_CORPO,
        titulo: 'Corpo Humano',
        cor: '#c62828',
        capa: 'corpo-humano',
        baralhos: 1,
        atividades: 40,
        temas: 'Trunfo Corpo Humano, Atlas dos 10 sistemas, esqueleto com o nome de cada osso, órgãos em detalhe, gestação mês a mês e atividades do atlas (colorir, ligue, quiz e quebra-cabeça) e máscaras de caveira, músculos e cérebro.'
    },
]

export const COMPLETA = {baralhos: 91, atividades: 2608}

// Colecao Trunfo: marketing/drive/Trunfo (python3 marketing/pacotes.py trunfo), 32 cartas por baralho
export const TRUNFO = {baralhos: COMPLETA.baralhos, cartas: COMPLETA.baralhos * 32}  // mesmos baralhos da Completa

// Desafio de Ferias: saida/pdf/desafio-ferias/desafio-ferias-30-dias.pdf (gerador desafio-ferias/montar.py)
export const DESAFIO = [
    '30 temas, de dinossauros a foguetes',
    'Desafio em família com coisas de casa, todo dia',
    'Fichas, caça-palavras e labirintos com fotos reais',
    'Calendário, medalhas e diploma de Campeão das Férias',
    '100 páginas em PDF, com respostas',
]

export const MATERIAIS = [
    ['bingo', 'Bingo', 'Sorteie o nome e marque a foto na cartela.', 'Cartelas de bingo com fotos de dinossauros'],
    ['trilha', 'Trilha', 'Tabuleiro com desafios e cartas.', 'Tabuleiro de trilha com dinossauros'],
    ['quiz', 'Quiz', 'Perguntas com resposta no pé da carta.', 'Cartas de quiz com perguntas sobre dinossauros'],
    ['domino', 'Dominó', 'Junte cada nome à sua figura.', 'Peças de dominó com nome e foto'],
    ['poster', 'Pôster', 'Para pendurar no quarto.', 'Pôster com os dinossauros por grupo'],
    ['memoria', 'Memória', 'Junte cada foto ao seu nome.', 'Jogo da memória de dinossauros'],
]

export const PASSOS = [
    ['Escolha o tema', 'Seus filhos amam dinossauros? Carros? Espaço? Cada kit reúne os baralhos e as atividades de um tema.'],
    ['Imprima em casa', 'Você recebe os PDFs na hora, no e-mail. Imprima em papel comum ou mais grosso e recorte junto com as crianças.'],
    ['Joguem juntos', 'Uma rodada de Trunfo depois do jantar, um bingo no fim de semana, um quiz na viagem. Curiosidade que vira conversa.'],
]

export const FAQ = [
    ['Como recebo os materiais?', 'Logo depois do pagamento você recebe o acesso por e-mail. Os arquivos são PDFs prontos para baixar e imprimir.'],
    ['Preciso de impressora especial?', 'Não. Uma impressora comum em papel A4 resolve. Para as cartas durarem mais, use papel mais grosso (180 g) ou plastifique. Você também pode imprimir numa copiadora.'],
    ['Para qual idade é indicado?', 'A partir de 6 anos. Os menores brincam de bingo, memória e dominó com a ajuda de um adulto. Os maiores jogam Trunfo, quiz e trilha sozinhos ou com a família, e muitos adultos entram no jogo também.'],
    ['Posso imprimir mais de uma vez?', 'Sim. Imprima quantas vezes quiser para uso da sua família, por exemplo se uma carta rasgar ou se chegar um irmão.'],
    ['Os dados das cartas são reais?', 'Sim. Tamanhos, pesos, populações e datas vêm de fontes confiáveis, e cada carta traz uma curiosidade.'],
    ['Vai ter material novo?', 'Sim. A coleção não para de crescer: entram novos baralhos e atividades. Quem tem a Coleção Completa recebe as novidades sem pagar de novo durante o período de acesso. Os checklists, vendidos à parte, também ganham modelos novos, e quem comprou recebe sem pagar de novo durante o período de acesso.'],
    ['Por quanto tempo tenho acesso?', 'O acesso vale por 1 ano a partir da compra, ou até o material deixar de ser oferecido, o que acontecer primeiro. Os arquivos que você baixar continuam seus para imprimir quando quiser.'],
    ['Achei um dado errado ou um problema no arquivo. O que faço?', 'Fale com a gente pelo botão do WhatsApp no canto da tela ou pelo link Fale com a gente, no rodapé. Vale para dado errado em alguma carta, problema para baixar ou arquivo que não abre ou não imprime direito. Corrigimos o arquivo.'],
    ['Qual é o formato dos arquivos?', 'PDF em tamanho A4, que abre no celular, no tablet e no computador.'],
    ['O que tem de novo?', '<p><b>Quem tem o kit ou a Coleção Completa recebe as novidades sem pagar de novo.</b></p>' +
    '<ul>' +
    // '<li><b>30/11/2026:</b> <b>Aves 2</b>, <b>Pássaros 2</b>, <b>Insetos 3</b> e <b>Cães 2</b> no Kit Bichos do Mundo. E o novo <b>Desafio de Férias: 30 dias longe das telas</b>, com um tema por dia, 3 atividades em cada, calendário, medalhas e diploma. Grátis para quem tem a Coleção Completa.</li>' +
    // '<li><b>30/11/2026:</b> <b>Árvores do Mundo</b> no Kit Espaço e Ciência.</li>' +
    // '<li><b>29/11/2026:</b> <b>Raças de Gatos</b> no Kit Bichos do Mundo. E o novo <b>Kit Corpo Humano</b>: Trunfo Corpo Humano e Atlas do Corpo Humano, com os 10 sistemas do corpo, o esqueleto com o nome de cada osso (inteiro e em 6 partes), 11 páginas de órgãos em detalhe e a gestação mês a mês comparando o bebê com frutas.</li>' +
    '<li><b>04/12/2026:</b> <b>Dinossauros 2</b> (Kit Dinossauros), com Carcarodontossauro, Carnotauro, Dreadnoughtus, Deinoqueiro e 4 dinossauros brasileiros. <b>Insetos 4</b> (Kit Bichos do Mundo), com o serra-pau, a mariposa-cometa, o louva-a-deus-diabo-de-flor e a formiga-armadilha, que fecha a mandíbula a 230 km/h. <b>Instrumentos Musicais</b> (Kit Volta ao Mundo), do violino ao órgão de tubos, com berimbau, pandeiro e cuíca. <b>Artes e Pintores</b> (Kit Volta ao Mundo), da Mona Lisa à Noite Estrelada, com 4 quadros brasileiros, como Independência ou Morte e Caipira Picando Fumo. <b>Peixes 2</b> (Kit Fundo do Mar), com o esturjão-beluga, o peixe-gota, o celacanto e 4 bagres-rafael, os peixes que "falam". <b>Flores</b> e <b>Plantas Incríveis</b> (Kit Espaço e Ciência). Das flores, a rafflésia, a maior do mundo, a flor-esqueleto, que fica transparente na chuva, e a flor-beijo. Das plantas, a dioneia e outras carnívoras, a dormideira, que fecha as folhas quando a gente encosta, o açacu, que explode e atira sementes, e 4 plantas perigosas, com o aviso de segurança em vermelho na carta. E as novas <b>Máscaras para recortar</b>: 44 máscaras, cada uma em duas versões, colorida e para colorir. Estão nos kits Bichos do Mundo (16 bichos), Dinossauros (8), Fundo do Mar (8), Mitologia (6 criaturas) e Brasil (6 personagens do folclore). E o Kit Corpo Humano ganhou 4 atividades do Atlas: desenhos para colorir, ligue o nome à parte do corpo, quiz com 36 cartas e quebra-cabeça, e 3 máscaras: caveira, músculos do rosto e cérebro. E o jogo novo <b>Quem é Quem?</b>, em todos os baralhos: dois tabuleiros, cartas secretas e perguntas de sim ou não para descobrir a carta do outro. E os Trunfos de bichos e plantas agora mostram o <b>nome científico</b> de cada espécie, logo abaixo do nome da carta, e o Guia de Campo traz esse nome em itálico, como nos livros de biologia.</li>' +
    '<li><b>02/12/2026:</b> <b>Helicópteros Militares</b> (Kit Veículos e Máquinas), <b>Estádios do Mundo</b> (Kit Volta ao Mundo), <b>Elementos Químicos</b>, <b>Fenômenos da Natureza</b> e <b>Sondas e Satélites</b> (Kit Espaço e Ciência), <b>Raças de Cavalos</b> (Kit Bichos do Mundo) e <b>Faróis do Mundo</b> (Kit Volta ao Mundo).</li>' +
    '<li><b>30/11/2026:</b> <b>Caças e Aviões Militares</b> e <b>Navios de Guerra</b> (Kit Veículos e Máquinas), <b>Rios e Lagos</b>, <b>Castelos do Mundo</b> e <b>Capitais do Mundo</b> (Kit Volta ao Mundo), <b>Pedras e Minerais</b> (Kit Espaço e Ciência) e <b>Jiu-Jítsu Infantil</b> (Kit Brasil).</li>' +
    '</ul>' +
    '<p><b>Cada baralho novo vem com todas as atividades do tema.</b></p>'],
]

// saida/pdf/checklists/<area>: cada checklist em versao menino e menina
export const CHECKLISTS = {
    pacotes: [
        {
            id: 'rotina', link: LINK_CHK_ROTINA, titulo: 'Rotina e Organização', cor: '#1971c2',
            itens: ['Rotina da manhã', 'Rotina da noite', 'Mochila', 'Estojo', 'Lição de casa', 'Quarto arrumado', 'Tarefas da semana', 'Agenda da semana', 'Cartões de rotina']
        },
        {
            id: 'passeios', link: LINK_CHK_PASSEIOS, titulo: 'Passeios e Ocasiões', cor: '#d9480f',
            itens: ['Mala da praia', 'Mala do campo', 'Mala do frio', 'Festa do pijama', 'Piscina e clube', 'Lancheira da semana']
        },
        {
            id: 'habitos', link: LINK_CHK_HABITOS, titulo: 'Hábitos e Emoções', cor: '#2b8a3e',
            itens: ['Lavar as mãos', 'Escovar os dentes', 'Hora do banho', 'Termômetro das emoções', 'Antes do tablet', 'Registro de leitura', 'Segurança', 'Banheiro público']
        },
        {
            id: 'esportes', link: LINK_CHK_ESPORTES, titulo: 'Esportes', cor: '#c2255c',
            itens: ['Futebol', 'Natação', 'Judô', 'Jiu-jítsu', 'Caratê', 'Balé', 'Vôlei', 'Basquete', 'Patinação']
        },
    ],
    fotos: [
        ['rotina-manha-menina', 'Checklist da rotina da manhã com desenhos de cada passo'],
        ['tarefas-semana-menino', 'Quadro de tarefas da semana com bolinhas para pintar'],
        ['mochila-menina', 'Checklist da mochila com roupas e material da escola'],
        ['jiujitsu-menino', 'Checklist da bolsa de jiu-jítsu com kimono, faixa e garrafinha'],
    ],
}
