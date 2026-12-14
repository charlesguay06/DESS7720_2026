
// Projet final Charles Guay

let button;
let buttonX = 300;
let buttonY = 300;

let buttonW = 120;
let buttonH = 40;

let state = "debut";

let hoverDistance = 100;
let buttonSpeed = 8;

let boutons = [];


function setup() {

  createCanvas(600, 600);

  // Créer le bouton initial
  button = createButton("...");

  button.size(buttonW, buttonH);

  button.position(
    (windowWidth - 600) / 2 + buttonX - buttonW / 2,
    (windowHeight - 600) / 2 + buttonY - buttonH / 2
  );

  button.mousePressed(buttonClicked);

  // Style Windows 95
  button.style("background-color", "#c0c0c0");
  button.style("color", "#000000");
  button.style("font-family", "Arial, sans-serif");
  button.style("font-size", "14px");
  button.style("font-weight", "bold");

  button.style("border-top", "2px solid #ffffff");
  button.style("border-left", "2px solid #ffffff");
  button.style("border-right", "2px solid #404040");
  button.style("border-bottom", "2px solid #404040");

  button.style("border-radius", "0px");
  button.style("box-shadow", "1px 1px 0px #000000");
  button.style("cursor", "pointer");


  // Créer les 10 autres boutons
  for (let i = 0; i < 10; i++) {

    let btn = createButton("...");

    btn.size(80, 40);

    btn.style("background-color", "#c0c0c0");
    btn.style("color", "#000000");
    btn.style("font-family", "Arial, sans-serif");
    btn.style("font-size", "14px");
    btn.style("font-weight", "bold");

    btn.style("border-top", "2px solid #ffffff");
    btn.style("border-left", "2px solid #ffffff");
    btn.style("border-right", "2px solid #404040");
    btn.style("border-bottom", "2px solid #404040");

    btn.style("border-radius", "0px");
    btn.style("box-shadow", "1px 1px 0px #000000");
    btn.style("cursor", "pointer");

    let nouveauBouton = {

      x: random(50, 550),
      y: random(50, 550),

      vitesseX: random(-3, 3),
      vitesseY: random(-3, 3),

      element: btn

    };

    boutons.push(nouveauBouton);

    btn.mousePressed(() => mauvaisBouton(nouveauBouton));

    // Cacher au début
    btn.hide();

  }

}


function draw() {

  background(0, 128, 128);

  if (state === "debut") {
    debut();
  }

  else if (state === "milieu") {
    milieu();
  }

  else if (state === "fin") {
    fin();
  }

  else if (state === "transition") {
    fin();
  }

}


// PREMIÈRE ÉTAPE : BOUTON FUYANT

function debut() {

  // Distance entre curseur et bouton
  let d = dist(mouseX, mouseY, buttonX, buttonY);

  if (d < hoverDistance) {

    let angle = atan2(
      buttonY - mouseY,
      buttonX - mouseX
    );

    buttonX += cos(angle) * buttonSpeed;
    buttonY += sin(angle) * buttonSpeed;

  }

  if (d < 110) {
    button.html("haha");
  }

  else {
    button.html("...");
  }

  // Garder le bouton dans le canvas
  buttonX = constrain(
    buttonX,
    buttonW / 2,
    width - buttonW / 2
  );

  buttonY = constrain(
    buttonY,
    buttonH / 2,
    height - buttonH / 2
  );

  // Actualiser sa position
  button.position(
    (windowWidth - 600) / 2 + buttonX - buttonW / 2,
    (windowHeight - 600) / 2 + buttonY - buttonH / 2
  );

}


// DEUXIÈME ÉTAPE : LES 10 BOUTONS

function milieu() {

  for (let i = 0; i < boutons.length; i++) {

    // Déplacement
    boutons[i].x += boutons[i].vitesseX;
    boutons[i].y += boutons[i].vitesseY;

    // Rebondir sur les murs
    if (boutons[i].x < 40 || boutons[i].x > 560) {
      boutons[i].vitesseX *= -1;
    }

    if (boutons[i].y < 20 || boutons[i].y > 580) {
      boutons[i].vitesseY *= -1;
    }

    // Actualiser la position HTML
    boutons[i].element.position(
      (windowWidth - 600) / 2 + boutons[i].x - 40,
      (windowHeight - 600) / 2 + boutons[i].y - 20
    );

  }

}


// DERNIÈRE ÉTAPE

function fin() {



}


// CLIC SUR LE PREMIER BOUTON

function buttonClicked() {

  state = "transition";

  button.html("BRAVO!");

  setTimeout(() => {

    button.hide();

    // Faire apparaître les 10 boutons
    for (let i = 0; i < boutons.length; i++) {
      boutons[i].element.show();
    }

    state = "milieu";

  }, 2000);

}


// CLIC SUR UN MAUVAIS BOUTON

function mauvaisBouton(b) {

  // Afficher haha
  b.element.html("haha");

  // Faire disparaître après 2 secondes
  setTimeout(() => {

    b.element.html("...");

  }, 2000);

}
