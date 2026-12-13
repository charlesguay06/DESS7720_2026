//projet final charles guay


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

  // Créer le bouton
  button = createButton("...");

  button.size(buttonW, buttonH);
  button.position(
    width / 2 + buttonX - buttonW / 2,
    height / 2 + buttonY - buttonH / 2
  );

  button.mousePressed(buttonClicked);

  button.style("background-color", "#c0c0c0");
  button.style("color", "#000000");
  button.style("font-family", "Arial, sans-serif");
  button.style("font-size", "14px");
  button.style("font-weight", "bold");

  // 3D embossed effect
  button.style("border-top", "2px solid #ffffff");
  button.style("border-left", "2px solid #ffffff");
  button.style("border-right", "2px solid #404040");
  button.style("border-bottom", "2px solid #404040");

  button.style("border-radius", "0px");
  button.style("box-shadow", "1px 1px 0px #000000");
  button.style("cursor", "pointer");

for (let i = 0; i < 10; i++) {

  boutons.push({
    x: random(50, 550),
    y: random(50, 550),
    vitesseX: random(-3, 3),
    vitesseY: random(-3, 3)
  });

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


function debut() {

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
    button.html("...");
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


 function milieu() {

    for (let i = 0; i < boutons.length; i++) {

    ellipse(boutons[i].x, boutons[i].y, 30, 30);

    

}
  


}
  



function fin() {



}


function buttonClicked() {
state = "transition";

  setTimeout(() => {
        button.hide();
  state = "milieu";
  }, 2000);
  console.log("Bouton cliqué!");
  button.html("BRAVO!");
}