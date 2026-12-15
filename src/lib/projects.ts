// Os números correspondem aos arquivos em assets/projetos/<slug>/.
// A primeira imagem de cada sequência é a capa do projeto.
export const categories = {
  casas: 'Arquitetura residencial',
  interiores: 'Arquitetura de interiores',
  comerciais: 'Arquitetura comercial',
}

const featuredSlugs = ['sunshine', 'lan-015', 'lume', 'timburis']

export type Category = keyof typeof categories
type Entry = {
  slug: string
  name: string
  type: Category
  description: string
  first: number[]
  photos: string[]
}

const catalog: Entry[] = [
  {
    slug: 'lan-015',
    name: 'Casa Lan 015',
    type: 'casas',
    description:
      'A varanda ocupa toda a largura da casa e aproxima a cozinha da piscina. A madeira do forro reaparece na marcenaria e na fachada voltada para a rua.',
    first: [28, 27, 34, 35, 26, 29, 30, 31, 32, 33, 36, 39, 37, 38],
    photos: [
      'Canteiro junto ao muro claro',
      'Fachada vista do jardim',
      'Detalhe das folhas no jardim',
      'Bancada escura e espelho iluminado',
      'Banheiro com box de vidro',
      'Cabeceira com painel de madeira',
      'Pendente junto à cabeceira',
      'Quarto em tons de azul e madeira',
      'Detalhe do pendente de vidro',
      'Porta de entrada sob a marquise',
      'Entrada com pilar cilíndrico',
      'Vista superior da piscina e do deque',
      'Armários e porta branca',
      'Metais e cuba da bancada',
      'Espelho e cuba de apoio',
      'Hall superior com guarda-corpo de vidro',
      'Escada com iluminação indireta',
      'Arandelas no muro do jardim',
      'Janela junto ao box',
      'Chuveiro da piscina',
      'Varanda e pavimento superior',
      'Espreguiçadeiras no deque',
      'Bancada da área de lazer',
      'Ilha com banquetas sob o forro de madeira',
      'Detalhe de bancada e armário',
      'Fachada da rua durante o dia',
      'Fachada da rua ao anoitecer',
      'Piscina e varanda iluminada ao anoitecer',
      'Vista da casa a partir da piscina durante o dia',
      'Raia de piscina junto ao jardim',
      'Deque com jardim e espreguiçadeiras',
      'Mesa da varanda',
      'Bancada da varanda de frente para o jardim',
      'Mesa de jantar na varanda à noite',
      'Cozinha externa iluminada à noite',
      'Ilha e armários em verde e madeira',
      'Escada vista do andar superior',
      'Escada ao lado da sala',
      'Mesa de jantar sob pendente circular',
      'Espelho redondo e bancada de madeira',
      'Lavabo com iluminação indireta',
      'Bancada do lavabo em perspectiva',
      'Sala de televisão',
      'Quarto com mesa lateral suspensa',
      'Quarto com cabeceira rosa',
      'Cama com painel em dois tons',
      'Corredor entre armários do closet',
      'Ilha central do closet',
      'Banheiro com espelho iluminado',
      'Bancada dupla com armário rosado',
    ],
  },
  {
    slug: 'lume',
    name: 'Projeto Lume',
    type: 'interiores',
    description:
      'A luz atravessa a cortina e alcança a mesa de madeira. No espaço integrado, a bancada da cozinha marca a passagem entre a área de preparo e a sala.',
    first: [1, 3, 6, 7],
    photos: [
      'Sala de jantar junto à cortina translúcida',
      'Quarto com luz indireta na cabeceira',
      'Sala de estar integrada à cozinha',
      'Quarto com cabeceira estofada',
      'Berço rosado junto ao papel de parede',
      'Cozinha com bancada preta e portas de madeira',
      'Painel da televisão na sala',
      'Quarto com parede verde e prateleiras',
    ],
  },
  {
    slug: 'timburis',
    name: 'Casa Timburis',
    type: 'casas',
    description:
      'Na área externa, o volume de tijolos emoldura as janelas altas. A cozinha se abre para o pátio e para a piscina por grandes portas de vidro.',
    first: [4, 2, 3, 5],
    photos: [
      'Bancada branca e box de vidro',
      'Cozinha vista do outro lado da piscina',
      'Ilha escura e marcenaria de madeira',
      'Volume de tijolos junto ao espelho d’água',
      'Sala de estar aberta para o jardim',
      'Espelho curvo sobre a bancada do banheiro',
      'Quarto com mesa de estudos junto à janela',
      'Mesa e armários baixos no quarto',
      'Cabeceira com painel iluminado',
    ],
  },
  {
    slug: 'sunshine',
    name: 'Casa Sunshine',
    type: 'casas',
    description:
      'Uma árvore marca a entrada da casa, entre a garagem e o volume mais alto da fachada. Na cozinha, o azul dos armários contrasta com as bancadas claras e a luz natural.',
    first: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    photos: [
      'Fachada iluminada da Casa Sunshine ao entardecer',
      'Fachada de dia com árvore junto à entrada',
      'Ilha de cozinha com armários azuis',
      'Cozinha vista de frente, com bancada em L',
      'Mesa de jantar ao lado da cozinha',
      'Parede do quarto com luminárias de coração e estrela',
      'Bancada rosa com espelho iluminado',
      'Duas bancadas e box de vidro',
      'Bancada do banheiro com marcenaria azul',
    ],
  },
  {
    slug: '042',
    name: 'Projeto 042',
    type: 'interiores',
    description:
      'O piso de madeira une a sala de estar e a de jantar. Na parede azul, a estante iluminada deixa livros e objetos à vista e acomoda a televisão.',
    first: [1, 7, 8, 9, 2, 3],
    photos: [
      'Sala com piso de madeira e painéis azuis',
      'Cama entre duas luminárias de parede',
      'Banheiro cinza com espelho redondo',
      'Escrivaninha diante do mapa-múndi',
      'Detalhe do espaço de estudos',
      'Cama com painel azul de escalada',
      'Estante da sala com iluminação embutida',
      'Poltrona azul no hall de entrada',
      'Escritório com estantes escuras',
      'Bancada da lavanderia',
      'Bancada com banquetas de madeira',
      'Bancada junto à máquina de lavar',
      'Quarto com armários na lateral',
      'Banheira junto à parede escura',
      'Banheiro com revestimento estampado',
      'Box com parede texturizada',
      'Armário de madeira sob a bancada do banheiro',
    ],
  },
  {
    slug: 'noveltec',
    name: 'Noveltec',
    type: 'comerciais',
    description:
      'No interior do galpão, um volume de dois pavimentos reúne as áreas de trabalho. O roxo da marca identifica a recepção, as divisórias e a entrada do edifício.',
    first: [7, 1, 4, 6, 5],
    photos: [
      'Estações de trabalho e escada',
      'Sala de trabalho com tela na parede',
      'Recepção com luminárias hexagonais',
      'Vista geral do escritório pelo galpão',
      'Sofá em frente à recepção',
      'Fachada lateral da Noveltec',
      'Fachada da Noveltec vista da rua',
      'Mesas de trabalho e divisórias de vidro',
    ],
  },
  {
    slug: 'm18',
    name: 'Projeto M.18',
    type: 'interiores',
    description:
      'O azul profundo aparece nas paredes e nos tecidos da sala. A madeira clara costura os ambientes, do banco de entrada aos armários dos quartos.',
    first: [13, 14, 11, 12, 15, 16, 17, 18, 19, 21, 22],
    photos: [
      'Yasmin no banco do hall',
      'Hall e lavabo em azul',
      'Banco de madeira e quadro colorido',
      'Poltrona com luminária de leitura',
      'Yasmin no canto de leitura',
      'Arandela e planta pendente',
      'Mesa lateral em tronco de madeira',
      'Corredor com armários',
      'Criado-mudo junto à cama',
      'Guarda-corpo de madeira',
      'Sala com tapete listrado azul',
      'Sofá sobre o tapete listrado',
      'Poltrona e estante junto à parede azul',
      'Banco sob o quadro no hall',
      'Cozinha linear com ilha',
      'Quarto com cabeceira verde',
      'Mesa lateral no quarto verde',
      'Closet de madeira',
      'Penteadeira com espelho circular',
      'Penteadeira vista de frente',
      'Quarto com painéis em madeira',
      'Televisão de frente para a cama',
    ],
  },
  {
    slug: 'ng143',
    name: 'Casa NG143',
    type: 'casas',
    description:
      'A cobertura plana avança sobre a varanda do andar superior. No interior, uma escada com armários embutidos aproveita o espaço sob os degraus.',
    first: [2, 1, 8, 9],
    photos: [
      'Escada com marcenaria sob os degraus',
      'Fachada da casa de número 143',
      'Televisão ao lado do closet',
      'Cama com painel de madeira',
      'Sofá de frente para a televisão',
      'Mesa de bilhar e parede verde',
      'Box com iluminação indireta',
      'Cozinha com armários verdes',
      'Mesa de madeira na cozinha',
    ],
  },
  {
    slug: 'vera-lucia',
    name: 'Vera Lúcia',
    type: 'interiores',
    description:
      'O sofá azul marca o centro da sala integrada. Uma península de pedra escura separa a cozinha da área de jantar sem interromper a vista até a janela.',
    first: [3, 2, 4, 5, 6, 7],
    photos: [
      'Banheiro com bancada cinza',
      'Vista da sala com sofá azul',
      'Sofá azul diante da televisão',
      'Estar e jantar com bancada ao fundo',
      'Vista da sala a partir do corredor',
      'Cozinha e bancada de pedra escura',
      'Mesa junto à cozinha',
    ],
  },
  {
    slug: 'jpl-084',
    name: 'J.P.L.084',
    type: 'interiores',
    description:
      'Na área social, a mesa de jantar encosta na bancada da cozinha. Nos quartos, a marcenaria acompanha as paredes e reserva espaço para estudar e se arrumar.',
    first: [4, 1, 3, 5],
    photos: [
      'Cozinha vista da porta',
      'Lavabo com espelho iluminado',
      'Mesa entre cozinha e sala',
      'Cozinha ao fundo da mesa de jantar',
      'Cama junto aos armários',
      'Parede da televisão no quarto',
      'Penteadeira com espelho redondo',
      'Cabeceira baixa sob a janela',
      'Quarto com espaço de trabalho',
    ],
  },
  {
    slug: 'planalto-paraiso',
    name: 'Planalto Paraíso',
    type: 'casas',
    description:
      'O pátio aberto dá acesso às garagens e ao volume superior revestido de metal. Na sala, uma janela horizontal enquadra a copa das árvores.',
    first: [3, 1, 2, 4],
    photos: [
      'Garagem e volume superior em perspectiva',
      'Vista frontal das garagens',
      'Pátio de acesso às garagens',
      'Estar com janela horizontal voltada para as árvores',
    ],
  },
  {
    slug: 'efe-94',
    name: 'E.F.E.94',
    type: 'interiores',
    description:
      'As portas de vidro colocam a sala em contato com o jardim. A área coberta prolonga a mesa de jantar até o pátio, onde o pergolado filtra a luz.',
    first: [9, 12, 1, 10, 8, 11],
    photos: [
      'Área de lazer sob pergolado',
      'Painel de televisão do quarto',
      'Acesso ao closet',
      'Quarto em tons naturais',
      'Quarto com decoração de futebol',
      'Quarto com cabeceira verde',
      'Lavabo com espelho circular',
      'Sala com vista para o jardim',
      'Mesa de jantar junto às portas de vidro',
      'Jardim interno visto da sala',
      'Bar com banquetas verdes',
      'Sala com poltronas e sofá branco',
    ],
  },
  {
    slug: '082',
    name: 'Projeto 082',
    type: 'interiores',
    description:
      'A mesa de jantar fica entre a sala de estar e a cozinha. O desenho aberto das prateleiras e os tons claros mantêm a passagem de luz entre os ambientes.',
    first: [2, 3],
    photos: [
      'Bancada escura com banquetas brancas',
      'Mesa redonda de jantar sob um pendente',
      'Estar com painel de madeira',
      'Armários de madeira na cozinha',
      'Armário com refrigerador embutido',
      'Cozinha vista da bancada de refeições',
    ],
  },
  {
    slug: 'gio',
    name: 'G.I.O',
    type: 'comerciais',
    description:
      'As prateleiras iluminadas acompanham a mesa de atendimento. Nichos curvos e espelhos arredondados se repetem no escritório e no lavabo.',
    first: [11, 12, 13, 3, 4, 5],
    photos: [
      'Yasmin e uma profissional na sala de atendimento',
      'Cuba de apoio diante do espelho curvo',
      'Mesa de atendimento com estante ao fundo',
      'Prateleiras junto ao espelho',
      'Lavabo com pendente esférico',
      'Detalhe da estante e luminárias',
      'Cadeiras ao redor da mesa de trabalho',
      'Prateleiras iluminadas',
      'Nicho acima da mesa de trabalho',
      'Arranjo de flores secas',
      'Vista frontal do escritório',
      'Espelho curvo e nichos de madeira',
      'Mesa de atendimento e poltronas',
    ],
  },
  {
    slug: 'vermont',
    name: 'Projeto Vermont',
    type: 'interiores',
    description:
      'O piano de madeira divide a sala com um painel ripado. Perto da janela, a cortina ocupa toda a parede e suaviza a luz sobre o sofá e as mesas laterais.',
    first: [16, 6, 4, 2, 3, 5, 8],
    photos: [
      'Yasmin na cozinha',
      'Armários de vidro sobre a bancada',
      'Abertura dos armários superiores',
      'Panorâmica da cozinha e do estar',
      'Televisão sobre o painel ripado',
      'Sofá junto à parede verde',
      'Abertura da cortina da sala',
      'Janela com cortina de piso a teto',
      'Almofadas sobre o sofá',
      'Duas mesas de apoio em madeira',
      'Detalhe das mesas de apoio',
      'Vasos de vidro colorido',
      'Bancada sob a televisão',
      'Nicho aberto no painel ripado',
      'Abertura do painel na sala',
      'Piano de madeira junto à cortina',
      'Arranjo de flores ao lado do piano',
      'Detalhe das flores rosas',
      'Corredor azul com luz no teto',
      'Yasmin no corredor',
      'Banheiro com bancada clara',
      'Flores diante do espelho',
      'Detalhe da bancada',
      'Luminária de parede esférica',
      'Mesa lateral ao lado da cama',
    ],
  },
  {
    slug: 'pitangueiras',
    name: 'Pitangueiras',
    type: 'interiores',
    description:
      'O piso em tons de azul percorre todo o banheiro, da bancada à banheira. Duas janelas altas trazem luz natural sem expor a área de banho.',
    first: [2, 1],
    photos: ['Bancada com duas cubas e piso azul', 'Banheira sob as janelas altas'],
  },
]

export const number = (n: number) => String(n).padStart(2, '0')
const panoramas: Record<string, string> = {
  'vermont-4': '1600/631',
  'noveltec-4': '16/9',
  'planalto-paraiso-2': '16/9',
}

export const projects = catalog.map(({ first, photos, ...project }) => {
  const order = new Set([...first, ...photos.map((_, index) => index + 1)])
  const frames = Array.from(order, (n) => {
    const path = '/assets/projetos/' + project.slug + '/' + number(n)
    return {
      src: path + '.webp',
      thumb: path + '-mini.webp',
      alt: photos[n - 1],
      wide: panoramas[project.slug + '-' + n],
    }
  })
  return { ...project, frames }
})
export type Project = (typeof projects)[number]
export const projectFor = (slug: string) => projects.find((project) => project.slug === slug)
export const featured = featuredSlugs.map((slug) => {
  const project = projectFor(slug)
  if (!project) throw new Error('Projeto não encontrado: ' + slug)
  return project
})
