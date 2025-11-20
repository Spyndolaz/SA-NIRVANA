document.addEventListener('DOMContentLoaded', function () {

  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  const painelTitulo = document.getElementById('painel-titulo');
  const listaFaixas = document.getElementById('lista-faixas');
  const painelMusicas = document.getElementById('painel-musicas');

  const faixas = {
    bleach: [
      'Blew','Floyd the Barber','About a Girl','School','Love Buzz',
      'Paper Cuts','Negative Creep','Scoff','Swap Meet','Mr. Moustache','Sifting'
    ],
    nevermind: [
      'Smells Like Teen Spirit','In Bloom','Come as You Are','Breed','Lithium','Polly',
      'Territorial Pissings','Drain You','Lounge Act','Stay Away','On a Plain','Something in the Way'
    ],
    'in-utero': [
      'Serve the Servants','Scentless Apprentice','Heart-Shaped Box','Rape Me',
      'Frances Farmer Will Have Her Revenge on Seattle','Dumb','Very Ape','Milk It',
      'Pennyroyal Tea','Radio Friendly Unit Shifter','Tourette\'s','All Apologies'
    ]
  };

  let current = 0;
  slides.forEach((s, i) => {
    if (i === 0) s.classList.add('active');
  });

  function updatePanel(index) {
    // atualiza slide ativo
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });

    const active = slides[index];
    const albumKey = active.dataset.album;

    // atualiza titulo e lista de músicas
    painelTitulo.textContent = (active.querySelector('.album-title').textContent) + ' — Faixas';

    // limpa e popula
    listaFaixas.innerHTML = '';
    const arr = faixas[albumKey] || [];
    arr.forEach(track => {
      const li = document.createElement('li');
      li.textContent = track;
      listaFaixas.appendChild(li);
    });

    // atualiza paleta de cores do painel (usa data attributes)
    const primary = active.dataset.primary || '#111';
    const accent = active.dataset.accent || '#fff';
// atualizar o background geral conforme o álbum
    const bgColor = active.dataset.bg || "#000";
    document.body.style.backgroundColor = bgColor;


    // exemplo de aplicação: fundo do painel e cor do titulo
    painelMusicas.style.background = `linear-gradient(180deg, ${hexToRgba(primary,0.05)}, rgba(0,0,0,0.06))`;
    painelTitulo.style.color = accent;
  }

  function hexToRgba(hex, alpha = 1) {
    // simples conversor de hex para rgba
    const h = hex.replace('#','');
    const bigint = parseInt(h, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function goTo(n) {
    current = (n + slides.length) % slides.length;
    updatePanel(current);
  }

  prevBtn.addEventListener('click', () => {
    goTo(current - 1);
  });
  nextBtn.addEventListener('click', () => {
    goTo(current + 1);
  });

  // também permitir keyboard arrows
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'ArrowRight') nextBtn.click();
  });

  // inicializa painel (mostra primeiro)
  updatePanel(0);

  const albuns = [
  {
    nome: "Bleach",
    ano: 1989,
    genero: "Grunge",
    img: "https://lh3.googleusercontent.com/sitesv/AAzXCkcNZ_-tQ-zQEA3BTu7U3IHWltUbWRv5_GTJB4y40lo98b_PIfw4ygbiXQeLDkZcF2VVDX1SpiGUg1gt7rP28QrBoeS-Yg6meVnw-fz7r2KsvWaFzrsHbuYA3bSpslrqqoH2CFZhWNwQSGaffIXXYBWsEWpGei9T2iRHL4CyhtkuQfQyYWyM-GfD=w1280",
    bgColor: "#000000" // fundo preto
  },
  {
    nome: "Nevermind",
    ano: 1991,
    genero: "Grunge",
    img: "https://i.pinimg.com/1200x/74/c7/93/74c793fee053c1fd472b3f20d461ba67.jpg",
    bgColor: "#0c1f39ff" // azul escuro nevermind
  },
  {
    nome: "In Utero",
    ano: 1993,
    genero: "Rock",
    img: "https://i.pinimg.com/736x/29/dc/7d/29dc7d19d576e0736fd971300a002471.jpg",
    bgColor: "#2a1c1c" // vinho/marrom avermelhado da capa
    

}

];

});
