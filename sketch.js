// Simulador Interativo de Propagação de Ondas - Versão Completa e Corrigida
// Projeto Integrador Científico Experimental - ENIAC
// Autores: Fausto Eusébio da Cruz e Vinicius Luiz Marculino Gomes
// Linguagem: JavaScript (p5.js)

let amplitudeSlider, freqSlider, velSlider;
let meioSelect, tipoSelect, equacaoSelect;
let amplitude = 50;
let freq = 1;
let vel = 2;
let t = 0;
let rodando = true;

function setup() {
  createCanvas(1200, 600);
  textFont('Arial');
  textAlign(CENTER);
  textSize(14);

  // === SLIDERS ===
  amplitudeSlider = createSlider(10, 100, 50, 1);
  amplitudeSlider.position(100, height + 20);
  freqSlider = createSlider(0.5, 5, 1, 0.1);
  freqSlider.position(300, height + 20);
  velSlider = createSlider(1, 5, 2, 0.1);
  velSlider.position(500, height + 20);

  // === SELEÇÃO DE MEIO ===
  meioSelect = createSelect();
  meioSelect.position(890, height + 35);
  meioSelect.option('Ar (v≈340 m/s)');
  meioSelect.option('Água (v≈1500 m/s)');
  meioSelect.option('Aço (v≈5100 m/s)');
  meioSelect.selected('Ar (v≈340 m/s)');

  // === SELEÇÃO DE TIPO DE ONDA ===
  tipoSelect = createSelect();
  tipoSelect.position(900, height + 55);
  tipoSelect.option('Transversal');
  tipoSelect.option('Longitudinal');
  tipoSelect.selected('Transversal');

  // === SELEÇÃO DE EQUAÇÃO ===
  equacaoSelect = createSelect();
  equacaoSelect.position(940, height + 75);
  equacaoSelect.option('Senoidal (A·sen(...))');
  equacaoSelect.option('Cossenoidal (A·cos(...))');
  equacaoSelect.option('Superposição de Senos');
  equacaoSelect.option('Onda Amortecida');
  equacaoSelect.selected('Senoidal (A·sen(...))');

  // === BOTÃO DE PAUSA ===
  let pauseBtn = createButton('⏯ Pausar / Retomar');
  pauseBtn.position(100, height + 90);
  pauseBtn.mousePressed(() => rodando = !rodando);
}

function draw() {
  background(245);
  fill(0);
  textSize(20);
  text("Simulador Interativo de Propagação de Ondas", width / 2, 30);
  textSize(14);
 
  amplitude = amplitudeSlider.value();
  freq = freqSlider.value();
  vel = velSlider.value();

  // === AJUSTE DE VELOCIDADE CONFORME MEIO (sem travar o slider) ===
  let meio = meioSelect.value();
  let fator = 1; // fator multiplicador baseado no meio

  if (meio.includes('Ar')) fator = 1;
  if (meio.includes('Água')) fator = 1.5;
  if (meio.includes('Aço')) fator = 2.5;

  // A velocidade final é o valor do slider multiplicado pelo fator do meio
  let velFinal = vel * fator;

  // === DESENHO DA ONDA ===
  stroke(50, 100, 200);
  noFill();
  beginShape();

  for (let x = 0; x < width; x++) {
    let argumento = (TWO_PI * freq * (x / width)) - velFinal * t;
    let y;

    // Seleção da equação
    switch (equacaoSelect.value()) {
      case 'Senoidal (A·sen(...))':
        y = amplitude * sin(argumento);
        break;
      case 'Cossenoidal (A·cos(...))':
        y = amplitude * cos(argumento);
        break;
      case 'Superposição de Senos':
        y = amplitude * (sin(argumento) + 0.5 * sin(2 * argumento));
        break;
      case 'Onda Amortecida':
        y = amplitude * exp(-0.01 * x) * sin(argumento);
        break;
    }

    // Desenho conforme o tipo de onda
    if (tipoSelect.value() === 'Transversal') {
      vertex(x, height / 2 + y);
    } else {
      // Onda longitudinal (movimento na direção da propagação)
      stroke(200, 50, 50);
      line(x, height / 2, x + y / 5, height / 2);
    }
  }

  endShape();

  // === INFORMAÇÕES NA TELA ===
  fill(0);
  textAlign(LEFT);
  text(`Amplitude: ${amplitude.toFixed(1)} px`, 85, height - 50);
  text(`Frequência: ${freq.toFixed(1)} Hz`, 285, height - 50);
  text(`Velocidade: ${velFinal.toFixed(1)} m/s`, 485, height - 50);
  text(`Meio: ${meio}`, 700, height - 50);
  text(`Tipo de Onda: ${tipoSelect.value()}`, 700, height - 30);
  text(`Equação: ${equacaoSelect.value()}`, 700, height - 10);

  // === EQUAÇÃO DINÂMICA EXIBIDA ===
  textAlign(CENTER);
  textSize(20);
    text(
    `y(x,t) = ${amplitude.toFixed(1)} × f(2π × ${freq.toFixed(1)} × x − ${velFinal.toFixed(1)} × t)`,
    width / 2,
    height - 110
  );

  // Atualiza tempo
  if (rodando) t += 0.02;
}
