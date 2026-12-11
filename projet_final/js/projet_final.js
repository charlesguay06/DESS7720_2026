//projet final charles guay


let button;
let buttonX = 300;
let buttonY = 300;

let buttonW = 120;
let buttonH = 50;

let hoverDistance = 100;
let buttonSpeed = 8;

function setup() {
  createCanvas(600, 600);

  // Créer le bouton
  button = createButton("CLIQUE-MOI");

  button.size(buttonW, buttonH);
  button.position(
    width / 2 + buttonX - buttonW / 2,
    height / 2 + buttonY - buttonH / 2
  );

  button.mousePressed(buttonClicked);


}

function draw() {
  background(0);

  // Distance entre curseur et bouton
  let d = dist(mouseX, mouseY, buttonX, buttonY);

  if (d < hoverDistance) {
    let angle = atan2(buttonY - mouseY, buttonX - mouseX);

    buttonX += cos(angle) * buttonSpeed;
    buttonY += sin(angle) * buttonSpeed;
    
  }

  if (d < 110) 
    
    {
    button.html("haha");

  }
 else {
    button.html("CLIQUE-MOI");
  }


  // Garder le bouton dans le canvas
  buttonX = constrain(buttonX, buttonW / 2, width - buttonW / 2);
  buttonY = constrain(buttonY, buttonH / 2, height - buttonH / 2);

  // Actualiser sa position
  button.position(
    (windowWidth - 600) / 2 + buttonX - buttonW / 2,
    (windowHeight - 600) / 2 + buttonY - buttonH / 2
  );
}

function buttonClicked() {
  console.log("Bouton cliqué!");
  button.html("BRAVO!");
}
