


let font;
let number = 0;

function preload() {

}
function setup() {

    createCanvas(640, 640);

    setTimeout(showNumber, 3000); // Wait 3 seconds before starting the loop
    setInterval(showNumber, 1000); // Call showNumber every 1 second
}

function draw() {
    textFont("Bitcount Single");
    fill(0,255,0);
    textSize(200);
    textAlign(CENTER, CENTER);





}

function showNumber() {
    background(0);
    text(number, width / 2, height / 2);
    number = number + 1;

    console.log("WOW");
}

function mousePressed() {
}
