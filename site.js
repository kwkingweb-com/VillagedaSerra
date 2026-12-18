// Informações e fotos da pousada
const quartos = [
  {
    "id": "duplo",
    "name": "Chalé Duplo",
    "capacity": 2,
    "subtitle": "Cama queen e uma varanda só para vocês.",
    "text": "Um chalé para duas pessoas com cama queen e varanda privativa. O banheiro tem chuveiro, sem hidromassagem.",
    "extra": "Cama queen",
    "photos": [
      "duplo",
      "duplo-2",
      "duplo-3"
    ]
  },
  {
    "id": "hidro",
    "name": "Chalé com Hidro",
    "capacity": 2,
    "subtitle": "Para dois, com banheira de hidromassagem.",
    "text": "Depois do passeio pela serra, aproveite a banheira de hidromassagem privativa. O chalé tem cama queen e varanda voltada para a área externa.",
    "extra": "Cama queen e hidromassagem",
    "photos": [
      "hidro",
      "banheira",
      "hidro-2",
      "hidro-3"
    ]
  },
  {
    "id": "triplo",
    "name": "Chalé Triplo",
    "capacity": 3,
    "subtitle": "Espaço para três e varanda privativa.",
    "text": "A cama de casal e a cama de solteiro ficam no mesmo ambiente. Uma opção para quem viaja em três e quer a privacidade de um chalé independente.",
    "extra": "Cama de casal e cama de solteiro",
    "photos": [
      "triplo",
      "triplo-2",
      "triplo-3",
      "triplo-4"
    ]
  },
  {
    "id": "familia",
    "name": "Suíte Família",
    "capacity": 5,
    "subtitle": "Camas de casal e de solteiro para a família.",
    "text": "A suíte reúne a família em um só ambiente, com varanda privativa e TV de 42 polegadas. Confirme a disposição das camas com a recepção.",
    "extra": "Camas de casal e de solteiro",
    "photos": [
      "familia",
      "familia-2",
      "familia-3",
      "familia-4",
      "familia-5"
    ]
  }
];
const fotos = {
  "chales": "Chalés com varanda no jardim",
  "piscina": "Piscina com vista para as montanhas",
  "casal": "Decoração para casal",
  "entardecer": "Fim de tarde na Serra do Cipó",
  "sauna": "Sauna panorâmica integrada à piscina",
  "jardim": "Vista da varanda",
  "quiosque": "Quiosque ao lado da piscina",
  "restaurante": "Restaurante da pousada",
  "aerea": "Vista aérea da Village da Serra",
  "recepcao": "Cama de casal com decoração de boas-vindas",
  "duplo": "Chalé Duplo",
  "duplo-2": "Chalé Duplo",
  "duplo-3": "Chalé Duplo · Banheiro",
  "hidro": "Chalé com Hidro",
  "banheira": "Chalé com Hidro · Banheira de hidromassagem",
  "hidro-2": "Chalé com Hidro",
  "hidro-3": "Chalé com Hidro",
  "triplo": "Chalé Triplo",
  "triplo-2": "Chalé Triplo",
  "triplo-3": "Chalé Triplo",
  "triplo-4": "Chalé Triplo · Banheiro",
  "familia": "Suíte Família",
  "familia-2": "Suíte Família",
  "familia-3": "Suíte Família",
  "familia-4": "Suíte Família",
  "familia-5": "Suíte Família · Banheiro"
};
const linkMapa = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3230.5278011705022!2d-43.62162348547403!3d-19.331703724973934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef5f61fe2e6e9%3A0x3387a9fa3ad848db!2sVillage+da+Serra!5e1!3m2!1spt-BR!2sus!4v1499788316473";

// Troque apenas estes endereços se a pousada mudar de canal de atendimento.
const whatsapp = '5531975999999';
const motorDeReservas = 'https://villagedaserra.com/reserva/';
const arquivo = nome => 'img/' + nome + '.webp';
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const icone = nome => '<svg class="icon" aria-hidden="true"><use href="#i-' + nome + '"></use></svg>';
const dois = n => String(n).padStart(2,'0');
const numero = (n,s,p) => n+' '+(n===1?s:p);
const cabecalho = $('#topo');
const menu = $('.menu-toggle');
const navegacao = $$('#menu a');
function abrirMenu(aberto) {
  cabecalho.classList.toggle('aberto',aberto);
  menu.setAttribute('aria-expanded',String(aberto));
  menu.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');
  menu.innerHTML=icone(aberto?'close':'menu');
}
menu.onclick=()=>abrirMenu(!cabecalho.classList.contains('aberto'));
$$('header a').forEach(a=>a.addEventListener('click',()=>abrirMenu(false)));
addEventListener('resize',()=>{if(innerWidth>990 && cabecalho.classList.contains('aberto')) abrirMenu(false)});
function rolar(){
  cabecalho.classList.toggle('fixo',scrollY>42);
  for(const a of navegacao){
    const b=$(a.hash).getBoundingClientRect();
    a.classList.toggle('ativa',b.top<150 && b.bottom>=150);
  }
}
addEventListener('scroll',rolar,{passive:true});rolar();
$('#ano').textContent = new Date().getFullYear();
function mostrarPet(){if(location.hash==='#pets')$('#pets').open=true}
addEventListener('hashchange',mostrarPet);mostrarPet();
$('.vantagens a').onclick=()=>{$('#pets').open=true};
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observar=new IntersectionObserver(items=>items.forEach(item=>{
    if(item.isIntersecting){item.target.classList.remove('espera');observar.unobserve(item.target)}
  }),{rootMargin:'0px 0px 35px'});
  $$('.revelar').forEach(el=>{if(el.getBoundingClientRect().top>=innerHeight){el.classList.add('espera');observar.observe(el)}});
}
function deslizar(el,mudar){
  let x,y;
  el.addEventListener('touchstart',e=>{
    if(e.touches.length!==1){x=null;return}
    x=e.touches[0].clientX;y=e.touches[0].clientY;
  },{passive:true});
  el.addEventListener('touchend',e=>{
    if(x==null)return;
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4)mudar(dx<0?1:-1);
    x=null;
  },{passive:true});
}
const capas=$$('#paisagens img');
let fotoAtual=0;
function avancarCapa(salto){
  fotoAtual=(fotoAtual+salto+capas.length)%capas.length;
  capas.forEach((el,i)=>{el.classList.toggle('ativo',i===fotoAtual);el.setAttribute('aria-hidden',String(i!==fotoAtual))});
  $('#nfoto').textContent=dois(fotoAtual+1);
  $('.indice b').style.transform='translateX('+(fotoAtual*100)+'%)';
}
avancarCapa(0);
$$('[data-hero]').forEach(b=>b.onclick=()=>avancarCapa(+b.dataset.hero));
deslizar($('.hero'),avancarCapa);
$$('.opcoes details').forEach(item=>item.ontoggle=()=>{
  if(!item.open)return;
  $$('.opcoes details').filter(d=>d!==item).forEach(d=>d.open=false);
  const el=$('.lazer-foto img'),nome=item.dataset.img;
  el.src=arquivo(nome);el.alt=fotos[nome];
  if(el.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.42},{opacity:1}],{duration:460});
});
$('#map-button').onclick=()=>{
  const mapa=document.createElement('iframe');
  mapa.title='Localização da Village da Serra no Google Maps';
  mapa.allowFullscreen=true;mapa.referrerPolicy='no-referrer-when-downgrade';mapa.src=linkMapa;
  $('.mapa').replaceChildren(mapa);
};

// Janelas, filtros e galeria
const detalhe=$('#detalhe'),album=$('#album'),reserva=$('#reserva');
const nomes=Object.keys(fotos);
let atual,naFoto=0,listaAlbum=nomes,indiceAlbum=0;
function abrir(dialog){
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
$$('[data-fechar]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
$$('[data-cat]').forEach(b=>b.onclick=()=>{
  const categoria=b.dataset.cat;
  $$('[data-cat]').forEach(item=>item.setAttribute('aria-pressed',String(item===b)));
  $('.quartos').classList.toggle('filtrado',categoria!=='todas');
  $$('.cartao').forEach(c=>c.hidden=categoria!=='todas' && c.dataset.tipo!==categoria);
});
function exibirQuarto(passo){
  const lista=atual.photos;
  naFoto=(naFoto+passo+lista.length)%lista.length;
  const k=lista[naFoto], img=$('.foto-quarto img');
  img.src=arquivo(k); img.alt=fotos[k];
  $('.passar span').textContent=(naFoto+1)+' / '+lista.length;
}
function mostrarQuarto(r){
  atual=r;naFoto=0;
  $('#titulo-quarto').textContent=r.name;
  $('.desc',detalhe).textContent=r.text;
  const vantagens=['Até '+r.capacity+' pessoas',r.extra,'Varanda privativa e ar-condicionado','Wi-Fi, frigobar, cofre e TV','Café da manhã e estacionamento'];
  $('ul',detalhe).innerHTML=vantagens.map(v=>'<li>'+icone('check')+v+'</li>').join('');
  exibirQuarto(0);abrir(detalhe);
}
$$('.cartao').forEach(c=>c.onclick=()=>mostrarQuarto(quartos.find(q=>q.id===c.dataset.id)));
function exibirFoto(passo){
  indiceAlbum=(indiceAlbum+passo+listaAlbum.length)%listaAlbum.length;
  const k=listaAlbum[indiceAlbum],img=$('img',album);
  img.src=arquivo(k);img.alt=fotos[k];
  $('figcaption',album).textContent=fotos[k]+'  ·  '+(indiceAlbum+1)+' de '+listaAlbum.length;
}
function galeria(lista,pos){listaAlbum=lista;indiceAlbum=pos;exibirFoto(0);abrir(album)}
$$('[data-album]').forEach(b=>b.onclick=()=>galeria(nomes,+b.dataset.album));
$('.zoom').onclick=()=>galeria(atual.photos,naFoto);
album.onclose=()=>{if(detalhe.open){naFoto=indiceAlbum;exibirQuarto(0)}};
$$('[data-pass]').forEach(b=>b.onclick=()=>{const delta=+b.dataset.pass;album.open?exibirFoto(delta):exibirQuarto(delta)});
deslizar($('.foto-quarto'),exibirQuarto);deslizar($('.tela'),exibirFoto);
addEventListener('keydown',e=>{
  if(e.key==='Escape' && cabecalho.classList.contains('aberto')){abrirMenu(false);menu.focus()}
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||reserva.open)return;
  const salto=e.key==='ArrowRight'?1:-1;
  if(album.open)exibirFoto(salto);
  else if(detalhe.open)exibirQuarto(salto);
  else if(document.activeElement.closest('.controle'))avancarCapa(salto);
});

// Datas civis em UTC, com o dia de hoje no fuso de Minas Gerais.
const DIA=86400000;
const hojeLocal=()=>{
  const [dia,mes,ano]=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric'}).format().split('/').map(Number);
  return Date.UTC(ano,mes-1,dia);
};
const mesInicial=t=>{const d=new Date(t);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1)};
const moverMes=(t,n)=>{const d=new Date(t);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)};
function dataBR(t){
  const d=new Date(t);return [dois(d.getUTCDate()),dois(d.getUTCMonth()+1),d.getUTCFullYear()].join('/');
}
const extenso=(t,opts)=>new Date(t).toLocaleDateString('pt-BR',{timeZone:'UTC',...opts});
const periodo=()=>dataBR(est.entrada)+' a '+dataBR(est.saida);
const completo=()=>est.entrada!==null && est.saida>est.entrada;
const est={entrada:null,saida:null,adultos:2,criancas:0};
let hoje=hojeLocal(),mes=mesInicial(hoje),passo='entrada';
const pref=$('#pref');
quartos.forEach(r=>pref.add(new Option(r.name,r.id)));
function preferencia(){return quartos.find(q=>q.id===pref.value)}
function atualizar(){
  const total=est.adultos+est.criancas;
  $('#valor-in').textContent=est.entrada?dataBR(est.entrada):'Selecione a data';
  $('#valor-out').textContent=est.saida?dataBR(est.saida):'Selecione a data';
  $('#valor-total').textContent=est.criancas?numero(total,'hóspede','hóspedes'):numero(est.adultos,'adulto','adultos');
  for(const etapa of ['entrada','saida','pessoas']){
    const el=$('[data-passo="'+etapa+'"]');
    el.classList.toggle('atual',passo===etapa);
    $('span',el).textContent=etapa==='pessoas'?numero(total,'pessoa','pessoas'):(est[etapa]?dataBR(est[etapa]):'Escolher');
  }
  for(const q of ['adultos','criancas'])$('#'+q).textContent=est[q];
  $$('[data-qtd]').forEach(btn=>{
    const chave=btn.dataset.qtd;
    btn.disabled=+btn.dataset.add<0 && est[chave]<=(chave==='adultos'?1:0);
  });
  const r=preferencia();
  $('.aviso').textContent=(r && total>r.capacity)||total>5?'Para este grupo, consulte a recepção sobre a combinação de acomodações.':'';
}
function desenharCalendario(){
  const min=passo==='saida'?est.entrada+DIA:hoje;
  $('.mes strong').textContent=extenso(mes,{month:'long',year:'numeric'});
  $('#anterior').disabled=mes<=mesInicial(min);
  const inicio=new Date(mes).getUTCDay(),fim=moverMes(mes,1);
  const grid=$('.dias');
  grid.replaceChildren();
  for(let dia=mes;dia<fim;dia+=DIA){
    const b=document.createElement('button');
    b.textContent=new Date(dia).getUTCDate();
    if(dia===mes)b.style.gridColumnStart=inicio+1;
    b.disabled=dia<min;
    b.setAttribute('aria-label',extenso(dia,{weekday:'long',day:'numeric',month:'long',year:'numeric'}));
    if(dia===hoje)b.classList.add('hoje');
    if(dia===est.entrada||dia===est.saida){b.classList.add('escolha');b.setAttribute('aria-pressed','true')}
    else if(dia>est.entrada&&dia<est.saida)b.classList.add('meio');
    b.onclick=()=>{
      if(passo==='entrada'){
        est.entrada=dia;
        if(est.saida<=dia)est.saida=null;
        etapa('saida');
      }else if(dia>est.entrada){est.saida=dia;etapa('pessoas')}
    };
    grid.append(b);
  }
  $('#data-info').textContent=passo==='entrada'?'Selecione a data de entrada.':'Selecione a data de saída.';
}
function mostrarResumo(){
  const n=(est.saida-est.entrada)/DIA;
  const pessoas=numero(est.adultos,'adulto','adultos')+(est.criancas?' e '+numero(est.criancas,'criança','crianças'):'');
  const r=preferencia(),noites=numero(n,'noite','noites');
  $('#estadia').textContent=periodo()+' · '+noites;
  $('#detalhes').textContent=pessoas+(r?' · '+r.name:' · Sem preferência de acomodação');
  $('#reservar-online').href=motorDeReservas+[est.entrada,est.saida].map(t=>dataBR(t).replaceAll('/','-')).join('/');
  const pedido='Olá, Village da Serra! Gostaria de consultar valores e disponibilidade de '+periodo()+' ('+noites+') para '+pessoas+'.'+(r?' Tenho preferência por '+r.name+'.':'')+($('.aviso').textContent?' Podem me orientar sobre a divisão das acomodações?':'');
  $('#orcar').href='https://wa.me/'+whatsapp+'?text='+encodeURIComponent(pedido);
}
function etapa(destino){
  if((destino==='resumo'&&!completo())||(destino==='saida'&&!est.entrada))destino=est.entrada?'saida':'entrada';
  passo=destino;
  const calendario=passo==='entrada'||passo==='saida';
  $('#calendario').hidden=!calendario;
  $('#pessoas').hidden=passo!=='pessoas';
  $('#resumo').hidden=passo!=='resumo';
  atualizar();
  if(calendario){
    mes=mesInicial(passo==='entrada'?(est.entrada||hoje):(est.saida||est.entrada+DIA));
    desenharCalendario();
  }else if(passo==='resumo')mostrarResumo();
  reserva.scrollTop=0;
}
function consultar(inicio){
  hoje=hojeLocal();
  if(est.entrada<hoje){est.entrada=null;est.saida=null}
  etapa(inicio);abrir(reserva);
}
pref.onchange=atualizar;
$('#anterior').onclick=()=>{mes=moverMes(mes,-1);desenharCalendario()};
$('#seguinte').onclick=()=>{mes=moverMes(mes,1);desenharCalendario()};
$('#zerar').onclick=()=>{est.entrada=null;est.saida=null;etapa('entrada')};
$$('[data-passo]').forEach(b=>b.onclick=()=>etapa(b.dataset.passo));
$$('[data-etapa]').forEach(b=>b.onclick=()=>consultar(b.dataset.etapa));
$$('[data-qtd]').forEach(b=>b.onclick=()=>{est[b.dataset.qtd]+=Number(b.dataset.add);atualizar()});
$('#prosseguir').onclick=()=>etapa('resumo');
$('#quero').onclick=()=>{pref.value=atual.id;detalhe.close();consultar(completo()?'pessoas':'entrada')};
atualizar();
