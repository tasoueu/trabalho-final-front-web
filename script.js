/* =====================================================
   Rotheiriza — descubra Teresina
   Script extraído do HTML original
   (carregar no fim do <body>, depois dos elementos da página)
   ===================================================== */

const W='https://commons.wikimedia.org/wiki/Special:FilePath/';
const HERO_IMG=document.querySelector('.hero-visual')?getComputedStyle(document.querySelector('.hero-visual')).backgroundImage.replace(/^url\(["']?|["']?\)$/g,''):'';

const datasets={
turismo:{title:'Turismo & cultura em Teresina',desc:'Cartões-postais, artesanato, teatros, museus e paisagens que contam a história e a identidade cultural da capital piauiense.',subs:['Pontos turísticos','Museus & teatros','Artesanato & tradição','Patrimônio histórico','Passeios culturais'],items:[
['Parque Ambiental Encontro dos Rios','Cartão-postal & natureza • Zona Norte','Onde os rios Poti e Parnaíba se encontram. Abriga o monumento da Cabeça-de-Cuia, mirantes, lojinhas de artesanato e passeios às margens do rio.',W+'Encontro_dos_Rios_-_Teresina_-_Piau%C3%AD.jpg','R. Des. Flávio Furtado, Olarias, Teresina, PI','rios'],
['Polo Cerâmico do Poty Velho','Cultura & artesanato • Zona Norte','Referência da arte em barro e cerâmica artesanal em Teresina, com ateliês abertos à visitação, oficinas e peças autorais de artesãos locais.',W+'Polo_Cer%C3%A2mico_do_Poty_Velho_-_Teresina.jpg','Rua Desembargador Flávio Furtado, Poty Velho, Teresina, PI','arte'],
['Mirante da Ponte Estaiada','Cartão-postal • Zona Leste','Principal marco arquitetônico moderno da capital, com elevador panorâmico e vista 360° de Teresina no Complexo Turístico da Ponte Estaiada.',W+'Ponte_estaiada_e_cidade_a_cidade_de_Teresina.jpg','Av. Raul Lopes, Fátima, Teresina, PI','ponte'],
['Theatro 4 de Setembro','Teatro & arquitetura • Centro','Inaugurado em 1894 na Praça Pedro II, é o principal palco das artes cênicas, espetáculos e programação cultural do Piauí.',W+'Theatro_4_de_Setembro_-_Teresina_-_PI.jpg','Praça Pedro II, 14, Centro, Teresina, PI','teatro'],
['Museu do Piauí — Casa de Odilon Nunes','Museu • Centro','Sobrado histórico na Praça Marechal Deodoro que preserva acervos arqueológicos, documentos e a memória do Piauí.',W+'Museu_do_Piau%C3%AD_-_Teresina.jpg','Praça Marechal Deodoro, Centro, Teresina, PI','museu'],
['Palácio de Karnak','Patrimônio histórico • Centro','Sede oficial do Governo do Estado do Piauí, conhecido por sua arquitetura neoclássica e jardins históricos no Centro.',W+'Pal%C3%A1cio_de_Karnak_-_Teresina.jpg','Av. Antonino Freire, 1450, Centro, Teresina, PI','museu'],
['Museu da Imagem e do Som — MIS','Museu & memória • Centro','Espaço dedicado à preservação do acervo audiovisual, fotográfico e sonoro da cultura piauiense.',W+'Museu_da_Imagem_e_do_Som_do_Piau%C3%AD.jpg','Rua Barroso, 1161, Centro, Teresina, PI','museu'],
['Clube dos Diários','Centro cultural • Centro','Espaço cultural integrado ao Theatro 4 de Setembro, com galeria de arte, cinema e apresentações musicais.',W+'Clube_dos_Di%C3%A1rios_-_Teresina.jpg','Rua Álvaro Mendes, Centro, Teresina, PI','teatro'],
['Igreja de São Benedito','Patrimônio religioso • Centro','Templo histórico do século XIX no Centro de Teresina, marcado pela arquitetura neogótica e tradição cultural.',W+'Igreja_de_S%C3%A3o_Benedito_(Teresina).jpg','Av. Frei Serafim, Centro, Teresina, PI','igreja']]},
lazer:{title:'Lazer em Teresina',desc:'Um respiro no meio da cidade: parques urbanos, áreas verdes, passeios em família e lugares para curtir o fim de tarde ao ar livre.',subs:['Parques','Ao ar livre','Passeios em família','Pôr do sol','Contato com a natureza'],items:[
['Parque da Cidadania','Parque urbano • Centro','Área verde ampla com anfiteatro, espelho d’água, ciclovia, pista de skate e programação cultural ao ar livre.',W+'Parque_da_Cidadania_-_Teresina.jpg','Av. Frei Serafim, Centro, Teresina, PI','parque'],
['Parque Potycabana','Parque • Zona Leste','Espaço de lazer às margens do rio Poti com quadras esportivas, pistas de caminhada e áreas de convivência.',W+'Parque_Potycabana_-_Teresina.jpg','Av. Raul Lopes, Noivos, Teresina, PI','parque'],
['Parque Ambiental Encontro dos Rios','Natureza & passeio • Zona Norte','Contemple o encontro dos rios Poti e Parnaíba, caminhe pelos mirantes e aproveite o fim de tarde.',W+'Monumento_Cabe%C3%A7a_de_Cuia_-_Encontro_dos_Rios_-_Teresina.jpg','Olarias, Teresina, PI','rios'],
['Parque Floresta Fóssil do Rio Poti','Patrimônio natural • Zona Leste','Sítio paleontológico urbano com troncos petrificados de milhões de anos às margens do rio Poti.',W+'Floresta_F%C3%B3ssil_do_Rio_Poti.jpg','Av. Raul Lopes, Teresina, PI','parque'],
['Parque Lagoas do Norte','Parque urbano • Zona Norte','Complexo ambiental e de lazer com trilhas, praças, quadras e espaços comunitários na região das lagoas.',W+'Parque_Lagoas_do_Norte_-_Teresina.jpg','Boa Esperança, Teresina, PI','parque'],
['Parque Zoobotânico de Teresina','Natureza • Zona Leste','Área de preservação ambiental com trilhas ecológicas e contato com espécies da fauna e flora regional.',W+'Parque_Zoobot%C3%A2nico_de_Teresina.jpg','Av. Presidente Kennedy, Morros, Teresina, PI','parque']]},
compras:{title:'Comprinhas em Teresina',desc:'Do artesanato feito à mão aos centros de compras: encontre produtos locais, cerâmica, lembranças e marcas da cidade.',subs:['Artesanato','Feiras & mercados','Moda & lojas','Shoppings','Produtos regionais'],items:[
['Central de Artesanato Mestre Dezinho','Artesanato • Centro','Endereço tradicional para encontrar arte santeira, tecelagem, bordados, opala de Pedro II e lembranças do Piauí.',W+'Central_de_Artesanato_Mestre_Dezinho.jpg','Praça Pedro II, Centro, Teresina, PI','arte'],
['Polo Cerâmico do Poty Velho','Artesanato • Zona Norte','Lojas e oficinas de artesãos com peças utilitárias e decorativas em cerâmica produzidas na comunidade.',W+'Polo_Cer%C3%A2mico_do_Poty_Velho_-_Teresina.jpg','Poty Velho, Teresina, PI','arte'],
['Mercado Central São José','Mercado • Centro','Mercado tradicional com produtos regionais, castanhas, cajuína, temperos e comércio popular.',W+'Mercado_Central_de_Teresina.jpg','Praça da Bandeira, Centro, Teresina, PI','mercado'],
['Shopping Rio Poty','Shopping • Zona Norte/Centro','Centro de compras, praça de alimentação, cinema e lazer às margens do rio Poti.',W+'Shopping_Rio_Poty_-_Teresina.jpg','Av. Marechal Castelo Branco, 911, Porenquanto, Teresina, PI','shopping'],
['Teresina Shopping','Shopping • Zona Leste','Compras, gastronomia, serviços e cinema na Zona Leste da capital.',W+'Teresina_Shopping.jpg','Av. Raul Lopes, 1000, Noivos, Teresina, PI','shopping']]},
comer:{title:'Comer & beber em Teresina',desc:'Sabores da terra, comida regional, mercados, bares sobre as águas e lugares para um café ou encontro com amigos.',subs:['Comida regional','Restaurantes & bares','Cafés','Mercados & feiras','Doces e bebidas típicas'],items:[
['Bar e Restaurante Flutuante — Encontro dos Rios','Bar & restaurante • Zona Norte','Funciona tanto como restaurante de pratos regionais quanto como bar para petiscos e drinks sobre as águas no Parque Encontro dos Rios.',W+'Restaurante_Flutuante_-_Encontro_dos_Rios_-_Teresina.jpg','Parque Ambiental Encontro dos Rios, Olarias, Teresina, PI','comer'],
['Mercado Central São José','Comida regional & café • Centro','Clássico para tomar café da manhã regional com cuscuz, panelada, Maria Isabel, bolo frito e cajuína.',W+'Mercado_Central_de_Teresina.jpg','Praça da Bandeira, Centro, Teresina, PI','mercado'],
['Corredor Gastronômico da Av. Raul Lopes & Fátima','Restaurantes & bares • Zona Leste','Concentra restaurantes de culinária piauiense, pizzarias, cafeterias e bares para curtir à noite.',W+'Avenida_Raul_Lopes_-_Teresina.jpg','Av. Raul Lopes, Fátima, Teresina, PI','comer'],
['Corredor da Av. Homero Castelo Branco','Cafés & gastronomia • Zona Leste','Rua arborizada repleta de cafeterias, docerias, hambúrguerias e restaurantes contemporâneos.',W+'Avenida_Homero_Castelo_Branco_-_Teresina.jpg','Av. Homero Castelo Branco, Jockey, Teresina, PI','comer'],
['Sabores do Mercado & Cajuína Piauiense','Comida & bebidas típicas • Centro','Descubra ingredientes locais, paçoca de carne de sol, doce de buriti e cajuína gelada.',W+'Caju%C3%ADna_do_Piau%C3%AD.jpg','Mercado Central, Teresina, PI','comer']]},
eventos:{title:'Eventos em Teresina',desc:'Agenda de shows, feiras, apresentações culturais, brechós e programações na capital. Confira as notas com os próximos eventos e acesse os links oficiais com detalhes.',subs:['Eventos gratuitos','Feiras & brechós','Shows & música','Programação de Natal','Eventos para família'],items:[
['Parque de Exposições Dirceu Arcoverde','Feira agropecuária & shows • Zona Sudeste','Palco da 75ª Expoapi com exposições, leilões, gastronomia e shows gratuitos.',W+'Expoapi_-_Teresina.jpg','BR-343, Teresina, PI','musica'],
['Teatro do Centro de Convenções de Teresina','Shows & espetáculos • Cabral','Recebe turnês nacionais, concertos e apresentações teatrais na capital.',W+'Centro_de_Conven%C3%A7%C3%B5es_de_Teresina.jpg','Av. Marechal Castelo Branco, 1275, Cabral, Teresina, PI','teatro'],
['Parque da Cidadania — agenda cultural','Evento público • Centro','Espaço público que recebe apresentações, atividades culturais e programação especial.',W+'Parque_da_Cidadania_-_Teresina.jpg','Av. Frei Serafim, Centro, Teresina, PI','parque']]},
casas:{title:'Casas de eventos em Teresina',desc:'Espaços para festas, shows, música ao vivo e encontros culturais. Consulte a programação e confirme os detalhes diretamente com cada local.',subs:['Bares & casas noturnas','Espaços culturais','Casas de shows','Salões & eventos','Música ao vivo'],items:[
['Casa Barro','Espaço cultural & bar • Centro','Casa de encontro cultural e entretenimento noturno, com programação musical, rodas culturais e eventos.',W+'Casa_Barro_-_Teresina.jpg','Rua Lisandro Nogueira, 1881, Centro, Teresina, PI','musica'],
['Theresina Hall','Casa de shows & eventos • Zona Leste','Grande espaço para shows nacionais, formaturas, congressos e eventos de grande porte.',W+'Theresina_Hall.jpg','Av. Raul Lopes, 2727, Ininga, Teresina, PI','musica'],
['Lights Music & Bar','Casa noturna • Mafuá','Bar e casa noturna que recebe festas e noites temáticas. Confira a agenda antes de ir.',W+'Lights_Music_Bar_-_Teresina.jpg','Rua Alcides Freitas, 1381, Mafuá, Teresina, PI','musica'],
['Bueiro do Rock','Casa de shows • Memorare','Espaço associado a shows de rock e metal e à cena musical alternativa da cidade.',W+'Bueiro_do_Rock_-_Teresina.jpg','Av. União, 2731, Memorare, Teresina, PI','musica'],
['Palácio da Música','Espaço cultural • Centro','Espaço público voltado a concertos, recitais e apresentações musicais.',W+'Pal%C3%A1cio_da_M%C3%BAsica_-_Teresina.jpg','Rua Santa Luzia, 1241, Centro, Teresina, PI','musica'],
['Vergas — cadastro a confirmar','Espaço de festas • Teresina','Nome incluído a pedido do grupo. Endereço e identidade do estabelecimento ainda precisam ser confirmados antes de publicar informações de localização.','','Teresina, PI','musica']]}
};
const home=document.getElementById('home'),catScreen=document.getElementById('category');
function goHome(){catScreen.classList.remove('active');home.classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}
function openCategory(key){
 const data=datasets[key]||{title:'Teresina para descobrir',desc:'Uma seleção de lugares, sabores e experiências da cidade.',subs:['Turismo & cultura','Lazer','Comer & beber','Comprinhas','Casas de eventos'],items:Object.values(datasets).flatMap(x=>x.items).slice(0,12)};
 home.classList.remove('active');catScreen.classList.add('active');
 document.getElementById('catTitle').textContent=data.title;document.getElementById('catDescription').textContent=data.desc;document.getElementById('listTitle').textContent=key==='todos'?'Um pouco de cada canto':'Lugares para descobrir';
 document.getElementById('subcats').innerHTML=data.subs.map(s=>`<button class="subcat" onclick="filterSub('${s.replace(/'/g,"\\'")}')">${s}<span>↗</span></button>`).join('');
 document.getElementById('agenda').innerHTML=key==='eventos'?renderAgenda():'';
 const map=document.getElementById('map');map.querySelectorAll('.pin').forEach(p=>p.remove());
 const positions=[[18,36],[42,25],[68,52],[83,31],[55,78],[28,70],[33,48],[74,68],[61,22]];
 data.items.forEach((it,i)=>{let [x,y]=positions[i%positions.length];let pin=document.createElement('button');pin.className='pin';pin.style.left=x+'%';pin.style.top=y+'%';pin.textContent=(i+1)+' · '+it[0].split(' ').slice(0,3).join(' ');pin.title=it[0];pin.onclick=()=>document.getElementById('place-'+i).scrollIntoView({behavior:'smooth',block:'center'});map.appendChild(pin)});
 renderPlaces(data.items);window.scrollTo({top:0,behavior:'smooth'});
}

function renderAgenda(){return `<h2 class="event-section-title">Acontece em breve</h2><div class="event-list">
<article class="event-note featured"><div><span class="event-date">05 A 12 DEZ • MODA & ECONOMIA CRIATIVA</span><h3>Encontro de Brechó Teresina</h3><p>Edição especial com curadoria de brechós locais, moda circular, peças selecionadas, música e expositores criativos da capital. Confira datas, horários e endereço atualizado na página oficial do evento.</p><small>📍 Teresina, PI • @encontrodebrecho.the</small></div><div class="event-actions"><a target="_blank" rel="noopener" href="https://www.instagram.com/encontrodebrecho.the/">LER MATÉRIA & VER PROGRAMAÇÃO ↗</a></div></article>
<article class="event-note featured"><div><span class="event-date">06 A 13 DEZ • ENTRADA GRATUITA</span><h3>75ª Expoapi — Exposição Agropecuária do Piauí</h3><p>Tradicional feira agropecuária de Teresina com exposição de animais, leilões, gastronomia, artesanato e shows gratuitos de Natanzinho Lima, Seu Desejo, Sacode e artistas regionais.</p><small>📍 Parque de Exposições Dirceu Arcoverde • BR-343</small></div><div class="event-actions"><a target="_blank" rel="noopener" href="https://livehoje.com.br/noticias/expoapi-2026-teresina-programacao-shows-gratuitos">VER MATÉRIA & SHOWS ↗</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Parque+de+Exposicoes+Dirceu+Arcoverde+Teresina">VER LOCAL ↗</a></div></article>
<article class="event-note"><div><span class="event-date">10 DEZ • QUINTA • 20H</span><h3>Yasmin Campelo Canta Sandy — Parte II</h3><p>Especial de fim de ano em homenagem aos sucessos de Sandy, reunindo clássicos da carreira solo e da dupla Sandy & Junior em apresentação intimista no Centro.</p><small>📍 Palácio da Música • Rua Santa Luzia, 1241, Centro</small></div><div class="event-actions"><a target="_blank" rel="noopener" href="https://www.vibeindex.com.br/events/teresina-pi">VER DETALHES DO EVENTO ↗</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Palacio+da+Musica+Teresina">VER LOCAL ↗</a></div></article>
<article class="event-note"><div><span class="event-date">12 DEZ • SÁBADO • 17H</span><h3>Orquestra Jovem da Academia de Música da OST</h3><p>Apresentação natalina gratuita ao ar livre integrando a programação especial de fim de ano da capital piauiense.</p><small>📍 Parque da Cidadania • Av. Frei Serafim, Centro</small></div><div class="event-actions"><a target="_blank" rel="noopener" href="https://www.pi.gov.br/natal-de-sonho-e-luz-2026-promete-encantar-teresina-com-musica-teatro-e-magia/">LER MATÉRIA OFICIAL ↗</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Parque+da+Cidadania+Teresina">VER LOCAL ↗</a></div></article>
<article class="event-note"><div><span class="event-date">12 A 20 DEZ • HORÁRIOS VARIADOS</span><h3>Natal de Sonho e Luz 2026</h3><p>Programação cultural gratuita com música, teatro, corais e atrações natalinas para toda a família na Praça Pedro II, Ponte Estaiada e outros pontos da cidade.</p><small>📍 Praça Pedro II e espaços públicos de Teresina</small></div><div class="event-actions"><a target="_blank" rel="noopener" href="https://www.pi.gov.br/natal-de-sonho-e-luz-2026-promete-encantar-teresina-com-musica-teatro-e-magia/">VER PROGRAMAÇÃO COMPLETA ↗</a></div></article>
<article class="event-note"><div><span class="event-date">17 DEZ • QUINTA • 21H</span><h3>Nando Reis — Turnê Voz e Violão</h3><p>O cantor e compositor apresenta espetáculo intimista acompanhado de Sebastião Reis, com grandes sucessos como “All Star”, “Relicário” e “O Segundo Sol”.</p><small>📍 Teatro do Centro de Convenções de Teresina • Cabral</small></div><div class="event-actions"><a target="_blank" rel="noopener" href="https://meaple.com.br/ls-entretenimento/nando-reis-em-teresina">INFORMAÇÕES & INGRESSOS ↗</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Teatro+do+Centro+de+Convencoes+de+Teresina">VER LOCAL ↗</a></div></article>
</div><p class="disclaimer">Agenda consultada em dezembro de 2026. Programação sujeita a alterações; acesse os links de cada evento para confirmar horários, locais e ingressos.</p><h2 class="event-section-title">Casas e espaços para acompanhar</h2>`}

function placeFallback(name,kind){
 const icons={ponte:'🌉',rios:'🌊',arte:'🏺',teatro:'🎭',museu:'🏛️',igreja:'⛪',parque:'🌳',mercado:'🧺',shopping:'🛍️',comer:'🍽️',musica:'🎶'};
 const ic=icons[kind]||'📍';
 const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='200' viewBox='0 0 220 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23182b49'/><stop offset='100%' stop-color='%23284775'/></linearGradient></defs><rect width='220' height='200' fill='url(%23g)'/><circle cx='178' cy='38' r='26' fill='%23d48c24' fill-opacity='.22'/><text x='110' y='96' text-anchor='middle' font-size='40'>${ic}</text><text x='110' y='132' text-anchor='middle' fill='%23f3b54a' font-family='sans-serif' font-size='11' font-weight='700' letter-spacing='1.2'>TERESINA • PI</text></svg>`;
 return 'data:image/svg+xml;utf8,'+svg.replace(/'/g,'%22');
}
function renderPlaces(items){document.getElementById('placeList').innerHTML=items.map((it,i)=>{const src=it[0].includes('Ponte Estaiada')&&HERO_IMG?HERO_IMG:(it[3]||placeFallback(it[0],it[5]));const fb=placeFallback(it[0],it[5]);return `<article class="place" id="place-${i}"><div class="thumb"><img src="${src}" alt="${it[0]}" data-place="${i}" onerror="this.onerror=null;this.src='${fb}'"></div><div class="place-info"><small>${it[1]}</small><h3>${it[0]}</h3><p>${it[2]}</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(it[0]+' '+it[4])}">VER LOCALIZAÇÃO ↗</a></div></article>`}).join('');loadPlacePhotos(items)}
function filterSub(s){document.getElementById('listTitle').textContent=s+' em Teresina';document.getElementById('placeList').scrollIntoView({behavior:'smooth',block:'start'})}
document.getElementById('search').addEventListener('submit',e=>{e.preventDefault();let q=document.getElementById('query').value.toLowerCase();let all=Object.entries(datasets).flatMap(([k,v])=>v.items.map(it=>({...{key:k},it})));let found=all.filter(x=>x.it.join(' ').toLowerCase().includes(q));if(found.length){openCategory('todos');renderPlaces(found.map(x=>x.it));document.getElementById('catTitle').textContent='Resultados para “'+document.getElementById('query').value+'”';document.getElementById('catDescription').textContent='Lugares encontrados nas categorias do Rotheiriza.'}else{openCategory('todos');document.getElementById('catTitle').textContent='Explore Teresina';document.getElementById('catDescription').textContent='Não encontramos esse termo no protótipo. Experimente turismo, parque, museu ou comida.';document.getElementById('placeList').innerHTML=''}})
 const PROMO_RESTAURANTS=[
  {
    name:'Bar e Restaurante Flutuante',
    meta:'PROMOVIDO • ENCONTRO DOS RIOS',
    zone:'Zona Norte',
    desc:'Pratos regionais, petiscos e drinks sobre as águas no Parque Ambiental Encontro dos Rios.',
    img:'',
    photoQ:['Restaurante Flutuante Teresina','Encontro dos Rios Teresina','Cabeça de Cuia Teresina'],
    query:'Bar e Restaurante Flutuante Encontro dos Rios Teresina PI',
    kind:'comer'
  },
  {
    name:'Restaurante Regional — Av. Raul Lopes',
    meta:'PROPAGANDA PAGA • ZONA LESTE',
    zone:'Fátima / Noivos',
    desc:'Espaço em destaque para divulgação patrocinada de restaurante especializado em culinária piauiense.',
    img:'',
    photoQ:['Avenida Raul Lopes Teresina','Ponte Estaiada Teresina','Avenida Raul Lopes'],
    query:'Restaurantes Avenida Raul Lopes Teresina PI',
    kind:'comer'
  },
  {
    name:'Café & Sabores — Homero Castelo Branco',
    meta:'PROMOVIDO • ZONA LESTE',
    zone:'Jockey',
    desc:'Vitrine comercial para cafés, docerias e restaurantes parceiros que buscam maior destaque na home.',
    img:'',
    photoQ:['Avenida Homero Castelo Branco Teresina','Homero Castelo Branco Teresina','Jockey Teresina'],
    query:'Restaurantes Avenida Homero Castelo Branco Teresina PI',
    kind:'comer'
  }
];

function renderSponsored(){
  const grid=document.getElementById('sponsoredGrid');
  if(!grid)return;
  grid.innerHTML=PROMO_RESTAURANTS.map(r=>{
    const fb=placeFallback(r.name,r.kind);
    return `<article class="promo-card">
      <div class="promo-thumb">
        <img src="${fb}" data-idx="${PROMO_RESTAURANTS.indexOf(r)}" alt="${r.name}">
        <span class="promo-tag">Propaganda paga</span>
      </div>
      <div class="promo-body">
        <div>
          <small>${r.meta}</small>
          <h3>${r.name}</h3>
          <p>${r.desc}</p>
        </div>
        <div class="promo-foot">
          <span>📍 ${r.zone}</span>
          <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.query)}">VER LOCALIZAÇÃO ↗</a>
        </div>
      </div>
    </article>`;
  }).join('');
}

function loadPlacePhotos(items){
  items.forEach((it,i)=>{
    if(it[6]||(it[0].includes('Ponte Estaiada')&&HERO_IMG))return;
    const img=document.querySelector('#place-'+i+' img');if(!img)return;
    const short=it[0].split(/ — | & | - /)[0];
    const qs=[it[0]+' Teresina',short+' Teresina',it[0]];
    commonsPhoto(qs).then(url=>{
      if(!url&&it[3])url=it[3];
      if(!url)return;
      const t=new Image();t.onload=()=>{img.src=url};t.src=url;
    });
  });
}

async function commonsPhoto(queries){
  for(const q of queries){
    const key='rz_img_'+q;
    try{const c=sessionStorage.getItem(key);if(c)return c}catch(e){}
    try{
      const u='https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=15&gsrsearch='+encodeURIComponent(q)+'&prop=imageinfo&iiprop=url|mime&iiurlwidth=800';
      const r=await fetch(u);const d=await r.json();
      const pages=Object.values((d.query&&d.query.pages)||{}).sort((x,y)=>x.index-y.index);
      const hit=pages.find(p=>p.imageinfo&&/image\/jpeg/.test(p.imageinfo[0].mime)&&p.imageinfo[0].thumburl);
      if(hit){const url=hit.imageinfo[0].thumburl;try{sessionStorage.setItem(key,url)}catch(e){}return url}
    }catch(e){}
  }
  return null;
}
function loadPromoPhotos(){
  document.querySelectorAll('#sponsoredGrid img[data-idx]').forEach(async img=>{
    const r=PROMO_RESTAURANTS[img.dataset.idx];
    const url=await commonsPhoto(r.photoQ);
    if(!url)return;
    const t=new Image();
    t.onload=()=>{img.src=url};
    t.src=url;
  });
}
renderSponsored();
loadPromoPhotos();

function lerLoja(){if(window.loja)return window.loja;try{return JSON.parse(localStorage.getItem('roth-neg'))||{}}catch(e){return {}}}
function sincronizar(){
 const d=lerLoja(),t=x=>String(x||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 Object.values(datasets).forEach(v=>v.items=v.items.filter(i=>!i[6]));
 renderSponsored();loadPromoPhotos();
 if(!d.completo)return;
 const k={'Comer & beber':'comer','Lazer':'lazer','Turismo & cultura':'turismo','Comprinhas':'compras','Eventos':'eventos','Casas de eventos':'casas'}[d.cat];
 const end=t(d.endereco+', '+d.bairro+', Teresina, PI');
 datasets[k].items.unshift([t(d.nome),t(d.cat+' • '+d.bairro),t(d.desc),d.fotos[0],end,k,true]);
 if(d.anuncio)document.getElementById('sponsoredGrid').insertAdjacentHTML('afterbegin',`<article class="promo-card"><div class="promo-thumb"><img src="${d.fotos[0]}" alt=""><span class="promo-tag">Propaganda paga</span></div><div class="promo-body"><div><h3>${t(d.anuncio.titulo)}</h3><p>${t(d.anuncio.texto)}</p></div><div class="promo-foot"><span>📍 ${t(d.bairro)}</span><a data-loja target="_blank" rel="noopener" href="${mapaLoja(d)}">VER LOCALIZAÇÃO ↗</a></div></div></article>`);
}
function lerPonto(t){
 t=String(t||'').trim();
 const c=t.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
 if(c)return Math.abs(c[1])<=90&&Math.abs(c[2])<=180?c[1]+','+c[2]:null;
 const u=(t.match(/https:\/\/\S+/)||[''])[0];
 return /^https:\/\/(maps\.app\.goo\.gl\/|goo\.gl\/maps\/|maps\.google\.com(\.br)?\/|(www\.)?google\.com(\.br)?\/maps)/.test(u)?u:null;
}
function mapaLoja(d){if(/^https:/.test(d.ponto))return d.ponto;return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.ponto||d.nome+', '+d.endereco+', '+d.bairro+', Teresina, PI')}
function perfil(p){
 for(const [id,q] of [['entrada','entrada'],['cliente','cliente'],['cliente','rodape'],['lojista','biz']])document.getElementById(q).classList.toggle('hide',p!==id);
 if(p==='cliente'){sincronizar();goHome()}
 if(p==='lojista')abrirLojista();
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 if(!e.target.closest('#cliente'))return;
 const a=e.target.closest('a'),card=e.target.closest('.place,.promo-card'),d=lerLoja();
 if(!card||!d.completo)return;
 const nome=card.querySelector('h3').textContent;
 if(nome!==d.nome&&!card.querySelector('[data-loja]'))return;
 d.visitas=(d.visitas||0)+1;
 if(a){d.mapas=(d.mapas||0)+1;a.href=mapaLoja(d)}
 window.loja=d;try{localStorage.setItem('roth-neg',JSON.stringify(d))}catch(x){}
});

let soc={users:[],eu:null,av:{},posts:[]};
try{soc=JSON.parse(localStorage.getItem('roth-soc'))||soc}catch(e){}
const S=document.getElementById('social');
const h=t=>String(t||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const eu=()=>soc.users.find(u=>u.cpf===soc.eu);
function guardar(){try{localStorage.setItem('roth-soc',JSON.stringify(soc))}catch(e){avisar('O armazenamento está cheio. Esta alteração será perdida ao fechar.')}}
function tela(html){document.querySelectorAll('#cliente .screen').forEach(x=>x.classList.remove('active'));S.classList.add('active');S.innerHTML=html;window.scrollTo(0,0)}
const home0=goHome,cat0=openCategory,lista0=renderPlaces;
goHome=()=>{S.classList.remove('active');home0()};
openCategory=k=>{S.classList.remove('active');cat0(k)};
function reduzir(file,fim){if(!file)return fim('');const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,600/Math.max(img.width,img.height));c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);fim(c.toDataURL('image/jpeg',.7))};img.onerror=()=>fim('');img.src=u}
const quem=x=>`<div class="quem">${x.f?`<img src="${x.f}" alt="">`:'<i></i>'}<b>${h(x.n)}</b></div>`;
function verConta(){
 const u=eu();
 if(u){tela(`<h2>Minha conta</h2><div class="cx">${quem(u)}<p>CPF final ${h(u.cpf.slice(-2))}</p><button class="primary" id="u-sair">Sair</button></div>`);document.getElementById('u-sair').onclick=()=>{soc.eu=null;guardar();verConta()};return}
 tela('<h2>Criar conta</h2><form class="cx" id="u-novo">Nome<input name="n" required maxlength="40">CPF<input name="cpf" inputmode="numeric" required>Foto de perfil<input name="foto" type="file" accept="image/*"><button class="primary">Cadastrar</button></form><h2>Entrar</h2><form class="cx" id="u-login">CPF<input name="cpf" inputmode="numeric" required><button class="primary">Entrar</button></form>');
 const entrar=cpf=>{soc.eu=cpf;guardar();verConta()};
 document.getElementById('u-login').onsubmit=e=>{e.preventDefault();const c=e.target.cpf.value.replace(/\D/g,'');soc.users.some(u=>u.cpf===c)?entrar(c):avisar('CPF não cadastrado neste aparelho.')};
 document.getElementById('u-novo').onsubmit=e=>{e.preventDefault();const f=e.target,c=f.cpf.value.replace(/\D/g,'');if(c.length!==11)return avisar('O CPF precisa ter 11 números.');if(soc.users.some(u=>u.cpf===c))return avisar('Esse CPF já tem conta. Use Entrar.');reduzir(f.foto.files[0],foto=>{soc.users.push({n:f.n.value,cpf:c,f:foto});entrar(c)})};
}
function exemplos(nome){
 let v=43+[...nome].reduce((a,c)=>a+c.charCodeAt(0),0)%6;if(nome.includes('Flutuante'))v=47;
 return Array.from({length:10},(_,i)=>({n:['Maria (exemplo)','Carlos (exemplo)'][i]||'Exemplo',s:i<v-40?5:4,t:['Lugar muito agradável, quero voltar.','Gostei do passeio, vale conhecer.'][i]||''}));
}
const notas=nome=>[...(soc.av[nome]||[]),...(lerLoja().nome===nome?[]:exemplos(nome))];
const media=l=>(l.reduce((a,x)=>a+x.s,0)/l.length).toFixed(1).replace('.',',');
function avaliar(nome){
 const minhas=soc.av[nome]||[],l=notas(nome),u=eu();
 tela(`<h2>${h(nome)}</h2><p>${l.length?'★ '+media(l)+' de 5 ('+l.length+')':'Ainda sem avaliações.'}</p>${u?'<form class="cx" id="u-av">Nota<select name="s"><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select>Já visitou? Conte como foi<textarea name="t" required maxlength="300"></textarea><button class="primary">Publicar avaliação</button></form>':'<div class="cx"><button class="primary" onclick="verConta()">Entre para avaliar</button></div>'}${l.filter(x=>x.t).map(x=>`<div class="cx">${quem(x)}<div>${'★'.repeat(x.s)}</div>${h(x.t)}</div>`).join('')}`);
 if(u)document.getElementById('u-av').onsubmit=e=>{e.preventDefault();soc.av[nome]=[{id:u.cpf,n:u.n,f:u.f,s:+e.target.s.value,t:e.target.t.value},...minhas.filter(x=>x.id!==u.cpf)];guardar();avaliar(nome)};
}
renderPlaces=items=>{lista0(items);document.querySelectorAll('#placeList .place').forEach(c=>{const t=c.querySelector('h3'),nome=t.textContent,l=notas(nome),b=document.createElement('button');b.className='nota';b.textContent=l.length?`★ ${media(l)} (${l.length}) Ver e avaliar`:'☆ Avaliar';b.onclick=()=>avaliar(nome);c.querySelector('.place-info').append(b);if(l.length){const e=document.createElement('span');e.className='estrela';e.textContent='★ '+media(l);t.after(e)}})};
function verFeed(){
 const u=eu(),loja=lerLoja(),autores=[];
 if(u)autores.push({n:u.n,f:u.f,dono:u.cpf});
 if(loja.completo)autores.push({n:loja.nome,f:loja.fotos[0],dono:'loja'});
 tela(`<h2>Feed</h2>${autores.length?`<form class="cx" id="u-post">Publicar como<select name="a">${autores.map((a,i)=>`<option value="${i}">${h(a.n)}</option>`).join('')}</select>Tipo<select name="tipo"><option>Evento</option><option>Divulgação</option></select>Legenda<textarea name="t" required maxlength="300"></textarea>Foto<input name="foto" type="file" accept="image/*"><button class="primary">Publicar</button></form>`:'<div class="cx"><button class="primary" onclick="verConta()">Entre para publicar</button></div>'}${soc.posts.map((x,i)=>`<article class="cx">${quem(x)}<p>${h(x.tipo)}, ${h(x.d)}</p>${x.img?`<img src="${x.img}" alt="">`:''}<p>${h(x.t)}</p><button class="nota" data-i="${i}">♥ ${x.likes.length}</button></article>`).join('')||'<p>Nenhuma publicação ainda.</p>'}`);
 S.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(!soc.eu)return verConta();const l=soc.posts[b.dataset.i].likes,j=l.indexOf(soc.eu);j<0?l.push(soc.eu):l.splice(j,1);guardar();b.textContent='♥ '+l.length});
 if(autores.length)document.getElementById('u-post').onsubmit=e=>{e.preventDefault();const f=e.target;reduzir(f.foto.files[0],img=>{soc.posts.unshift({...autores[f.a.value],tipo:f.tipo.value,t:f.t.value,img,d:new Date().toLocaleDateString('pt-BR'),likes:[]});guardar();verFeed()})};
}
function avisar(m){const a=document.getElementById('aviso');a.textContent=m;setTimeout(()=>a.textContent='',3500)}
if(!soc.posts.some(x=>x.ex)){
 [['Joãozinho','Evento','Gente, vocês sabiam que vai ter encontro de swap dia 19/12, na Zona Leste? Entrada por veículo: R$ 30 carro e R$ 15 moto.'],
 ['Larissa','Divulgação','Fim de tarde no Encontro dos Rios é bom demais. Quem anima ir domingo, dia 13?'],
 ['Pedro','Evento','Feirinha de artesanato no Poty Velho neste sábado, a partir das 16h. Levem sacola!'],
 ['Ana Clara','Divulgação','Achei uma cajuína geladinha no Mercado Central. Recomendo com bolo frito.']]
 .forEach(([n,tipo,t])=>soc.posts.push({n,f:'',tipo,t,img:'',d:'exemplo fictício',likes:[],ex:true}));
}
document.addEventListener('click',e=>{
 const b=e.target.closest('form button:not([type=button])');if(!b)return;
 e.preventDefault();const f=b.form;
 if(!f.checkValidity()){const c=f.querySelector(':invalid');c.focus();return avisar('Preencha corretamente os campos obrigatórios.')}
 if(f.onsubmit)f.onsubmit({preventDefault(){},target:f});else f.dispatchEvent(new Event('submit',{cancelable:true}));
});
const feed0=verFeed;
verFeed=()=>{
 feed0();
 S.querySelectorAll('article').forEach((card,i)=>{
  const x=soc.posts[i],u=eu(),loja=lerLoja();
  const meu=!x.ex&&((u&&(x.dono===u.cpf||(!x.dono&&x.n===u.n)))||(loja.nome===x.n&&(!x.dono||x.dono==='loja')));
  const modo=x.modo||'publico',autor=u||(meu?{n:x.n,f:x.f,cpf:'loja'}:null);
  const vis=(x.coms||[]).filter(c=>modo!=='privado'||meu||(u&&c.id===u.cpf));
  const box=document.createElement('div');
  box.innerHTML=(meu?'Quem vê os comentários<select><option value="publico">Todos</option><option value="privado">Privados (eu e quem comentou)</option><option value="fechado">Desativar comentários</option></select>':'')
  +(modo==='fechado'?'<p>Comentários desativados.</p>':(modo==='privado'?'<p>Comentários privados.</p>':'')
  +vis.map(c=>`<p><b>${h(c.n)}:</b> ${h(c.t)}</p>`).join('')
  +(autor?'<form><input name="t" required maxlength="200" placeholder="Escreva um comentário" aria-label="Comentário"><button class="nota">Comentar</button></form>':'<button class="nota" onclick="verConta()">Entre para comentar</button>'));
  card.append(box);
  if(meu){const del=document.createElement('button');del.className='nota';del.textContent='✕ Excluir publicação';
   del.onclick=()=>{if(!del.dataset.ok){del.dataset.ok=1;del.textContent='Tem certeza? Toque de novo para excluir';return}soc.posts.splice(soc.posts.indexOf(x),1);guardar();verFeed()};card.append(del)}
  const redesenhar=()=>{const y=scrollY;guardar();verFeed();scrollTo({top:y,behavior:'instant'})};
  const s=box.querySelector('select');if(s){s.value=modo;s.onchange=()=>{x.modo=s.value;redesenhar()}}
  const f=box.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();const t=f.t.value.trim();if(!t)return;(x.coms=x.coms||[]).push({id:autor.cpf,n:autor.n,t});redesenhar()};
 });
};
soc.posts=soc.posts.filter(x=>!(x.n==='Maria'&&x.d==='09/12/2026'));
try{localStorage.setItem('roth-soc',JSON.stringify(soc))}catch(e){}
let abrirLojista;
(()=>{
const $=s=>document.querySelector('#biz '+s), app=document.getElementById('app');
let d=lerLoja();
const save=()=>{window.loja=d;try{localStorage.setItem('roth-neg',JSON.stringify(d))}catch(e){}};
const esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cats=['Comer & beber','Lazer','Turismo & cultura','Comprinhas','Eventos','Casas de eventos'];
const campo=(n,l,extra='',t='text')=>`<label>${l}<input name="${n}" type="${t}" value="${esc(d[n])}" ${extra}></label>`;
const form=(inner,btn)=>`<form class="box">${inner}<p id="erro" role="alert"></p><button class="btn">${btn}</button></form>`;
function submit(fn){$('form').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));fn(v)}}
function go(tela){if(tela==='cliente')return perfil('cliente');window.scrollTo(0,0);$('#nav').hidden=true;$('#menu').hidden=!d.completo||tela==='inicio';telas[tela]()}
const telas={
inicio(){app.innerHTML=`<div class="cols"><div><h1>Seu negócio no <em>próximo rolê.</em></h1><p>Cadastre sua empresa e apareça para quem procura onde ir em Teresina.</p>
<div class="box"><h2>Como funciona</h2><ol><li>Crie sua conta de empresário.</li><li>Cadastre os dados e as fotos do seu negócio.</li><li>Veja como sua loja aparece no aplicativo, sem pagar nada.</li><li>Se quiser mais destaque, contrate um anúncio pago.</li></ol></div></div>
<div><button class="btn gold" id="novo">Cadastrar minha empresa</button><br><br>${form('<h2>Já tenho conta</h2>'+campo('email','E-mail','required','email')+'<label>Senha<input type="password" required minlength="6"></label>','Entrar')}</div></div>`;
$('#novo').onclick=()=>{d={};go('conta')};
submit(v=>{if(d.completo&&v.email===d.email)go('painel');else $('#erro').textContent='Não há cadastro com esse e-mail neste aparelho.'})},
conta(){app.innerHTML='<div class="steps">Passo 1 de 3</div><h2>Crie sua conta</h2>'+form(campo('responsavel','Nome do responsável','required')+campo('cpf','CPF do responsável','required inputmode="numeric" placeholder="000.000.000-00"')+campo('email','E-mail','required','email')+'<label>Senha (mínimo 6 caracteres)<input type="password" required minlength="6"></label>','Continuar');
submit(v=>{if(v.cpf.replace(/\D/g,'').length!==11)return $('#erro').textContent='O CPF precisa ter 11 números.';Object.assign(d,v);go('empresa')})},
empresa(){app.innerHTML='<div class="steps">Passo 2 de 3</div><h2>Sobre a empresa</h2>'+form(campo('nome','Nome fantasia','required')+campo('cnpj','CNPJ','required placeholder="00.000.000/0000-00"')+`<label>Categoria<select name="cat">${cats.map(c=>`<option ${d.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select></label>`+campo('endereco','Endereço (rua e número)','required')+campo('bairro','Bairro','required')+campo('ponto','Link do Google Maps ou coordenadas (opcional)','placeholder="https://maps.app.goo.gl/... ou -5.08921, -42.80160"')+campo('zap','WhatsApp','required','tel')+`<label>Descrição<textarea name="desc" rows="4" maxlength="300" required>${esc(d.desc)}</textarea></label>`,'Continuar');
submit(v=>{if(!/^[0-9A-Z]{12}\d{2}$/i.test(v.cnpj.replace(/[.\/\-\s]/g,'')))return $('#erro').textContent='Confira o CNPJ: são 14 caracteres.';if(v.ponto.trim()){v.ponto=lerPonto(v.ponto);if(!v.ponto)return $('#erro').textContent='Cole um link do Google Maps ou coordenadas válidas.'}else v.ponto='';Object.assign(d,v);go('fotos')})},
fotos(){app.innerHTML='<div class="steps">Passo 3 de 3</div><h2>Fotos do local</h2><div class="status">Adicione de 1 a 4 fotos. Você pode escolher várias juntas ou uma de cada vez. A primeira será a capa.</div>'+form('<label>Adicionar fotos<input id="file" type="file" accept="image/*" multiple></label><div class="fotos" id="lista"></div>','Concluir cadastro');
d.fotos=d.fotos||[];
const mostra=()=>{$('#lista').innerHTML=`<b style="width:100%">${d.fotos.length} de 4 fotos</b>`+d.fotos.map((f,i)=>`<div><img src="${f}" alt="Foto do local"><br><button type="button" class="nota" data-f="${i}">✕ Tirar</button></div>`).join('');
$('#lista').querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>{d.fotos.splice(+x.dataset.f,1);mostra()})};mostra();
$('#file').onchange=e=>{const novas=[...e.target.files],vagas=4-d.fotos.length;e.target.value='';
if(novas.length>vagas)avisar('O máximo é de 4 fotos.');
novas.slice(0,vagas).forEach(f=>reduzir(f,url=>{if(url&&d.fotos.length<4){d.fotos.push(url);mostra()}}))};
submit(()=>{if(!d.fotos.length)return $('#erro').textContent='Adicione pelo menos uma foto.';d.completo=true;save();go('painel')})},
painel(){const q=d.ponto||`${d.nome}, ${d.endereco}, ${d.bairro}, Teresina - PI`;
app.innerHTML=`<h1>Tem tanta coisa boa <em>por aqui.</em></h1><p>Assim os clientes veem sua loja em ${esc(d.cat)}. Toque nela para abrir.</p>
${d.anuncio?`<div class="status"><b>Anúncio pago ativo (simulação)</b>, ${esc(d.anuncio.plano)}.</div>${card(d.anuncio)}<br>`:''}
<div class="box place" tabindex="0"><img src="${d.fotos[0]}" alt="Foto da loja"><div><h3>${esc(d.nome)}</h3><p>${esc(d.endereco)}, ${esc(d.bairro)}</p><a target="_blank" rel="noopener" href="${h(mapaLoja(d))}">Ver no Google Maps</a></div></div><div id="detalhe"></div><button class="btn gold" id="vercli">Abrir o aplicativo do cliente</button><br><br>${d.anuncio?'<button class="btn" id="tirar">Remover anúncio pago</button>':''}`;
$('#vercli').onclick=()=>perfil('cliente');if(d.anuncio)$('#tirar').onclick=()=>{delete d.anuncio;save();go('painel')};
const abrir=()=>{if($('#detalhe').innerHTML)return;d.visitas=(d.visitas||0)+1;save();$('#detalhe').innerHTML=`<div class="box"><p>${esc(d.desc)}</p><div class="fotos">${d.fotos.map(f=>`<img src="${f}" alt="Foto do local">`).join('')}</div></div>`};
$('.place').onclick=e=>{if(e.target.tagName!=='A')abrir()};$('.place').onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName!=='A')abrir()};
$('.place a').onclick=()=>{d.mapas=(d.mapas||0)+1;save()};
app.insertAdjacentHTML('afterbegin','<div style="text-align:right;margin-bottom:12px"><button class="nota" style="margin-left:auto" id="xis">✕ Excluir minha loja</button></div><div class="status" id="certeza" hidden><p><b>Tem certeza que quer excluir sua loja e o endereço do nosso aplicativo?</b> Anúncio, avaliações e publicações da loja também serão apagados.</p><button class="btn" id="sim" style="background:#b5473c">Sim, excluir</button><br><br><button class="btn" id="nao">Cancelar</button></div>');
$('#xis').onclick=()=>$('#certeza').hidden=false;
$('#nao').onclick=()=>$('#certeza').hidden=true;
$('#sim').onclick=()=>{soc.posts=soc.posts.filter(x=>x.dono!=='loja');delete soc.av[d.nome];guardar();d={};window.loja=d;try{localStorage.removeItem('roth-neg')}catch(e){}go('inicio');avisar('Loja excluída.')}},
stats(){app.innerHTML=`<h2>Desempenho da loja</h2><p>Contagem de teste, feita só neste aparelho.</p><div class="box"><div class="num">${d.visitas||0}</div>acessos à sua loja</div><div class="box"><div class="num">${d.mapas||0}</div>idas ao Google Maps</div>`},
ponto(){app.innerHTML='<h2>Ponto no mapa</h2><p>No Google Maps, abra sua loja, toque em Compartilhar e copie o link. Você também pode colar as coordenadas.</p>'+form(campo('ponto','Link do Google Maps ou coordenadas','required'),'Salvar localização')+(d.ponto?'<button class="btn" id="apagar">Excluir localização</button>':'');
if(d.ponto)$('#apagar').onclick=()=>{delete d.ponto;save();go('ponto')};
submit(v=>{const x=lerPonto(v.ponto);if(!x)return $('#erro').textContent='Cole um link do Google Maps ou coordenadas válidas.';d.ponto=x;save();go('painel')})},
anuncio(){const a=d.anuncio||{titulo:d.nome,texto:d.desc,plano:'7 dias'};
app.innerHTML=`<h2>Anúncio pago (opcional)</h2><p>Sua loja já aparece de graça. O anúncio só coloca ela nos destaques.</p><div class="cols">${form(`<label>Título<input name="titulo" maxlength="40" required value="${esc(a.titulo)}"></label><label>Texto da promoção<textarea name="texto" rows="3" maxlength="140" required>${esc(a.texto)}</textarea></label><label>Duração<select name="plano">${['7 dias','15 dias','30 dias'].map(p=>`<option ${a.plano===p?'selected':''}>${p}</option>`).join('')}</select></label><p>Valores a definir.</p>`,'Ativar anúncio (simulação)')}<div id="previa">${card(a)}</div></div>${d.anuncio?'<button class="btn" id="tirar">Remover anúncio pago</button>':'<button class="btn" id="tirar">Continuar sem anúncio</button>'}`;
$('#tirar').onclick=()=>{delete d.anuncio;save();go('painel')};
$('form').oninput=()=>$('#previa').innerHTML=card(Object.fromEntries(new FormData($('form'))));
submit(v=>{d.anuncio=v;save();go('painel')})}
};
function card(a){return `<div class="promo"><div class="thumb"><img src="${d.fotos[0]}" alt="Capa do anúncio"><span class="tag">Promovido</span></div><div class="body"><small>${esc(d.cat)}</small><h3>${esc(a.titulo)}</h3><p>${esc(a.texto)}</p><b>${esc(d.bairro)} · WhatsApp ${esc(d.zap)}</b></div></div>`}
$('#menu').onclick=()=>$('#nav').hidden=!$('#nav').hidden;
$('#nav').onclick=e=>e.target.dataset.t&&go(e.target.dataset.t);
abrirLojista=()=>{d=lerLoja();go(d.completo?'painel':'inicio')};
})();
