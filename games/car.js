let carX=100; 
let carY=100;
let carSpeed=5;
let carH=100;
let carW=50;

//Mötande bil
let oppositeCarX=100;
let oppositeCarY=100;

let rivalCarX=100;
let rivalCarY=100;

let score=0;
let oppositeCarPassed=false;

speedLevel=0;


let gameState="START";

function setup() {
    createCanvas(400, 600);
    // Help blind or low-vision users understand your sketch
    describe("A 400 by 400 pixel gray canvas.");

    oppositeCarX=random(40,width-40-carW);
  }
  
function draw() {
   background(220);

   if(gameState==="START"){
    fill(`darkgreen`);
    textAlign(CENTER);
    textSize(60);
    text("Traffic", width/2, height/3);
    textSize(20);
    text("Tryck SPACE för att starta", width/2, height/2+40);
   
   } else if (gameState=="PLAY") {

  
     


    background(`gray`);
    fill('darkblue');
    rect(0, 0, 40, height);        
    rect(width - 40, 0, 40, height); 
   
    fill (`white`);
    textSize(24);
    text("Score"+score, width/3-10, 30);
   
 // Linje i mitten av vägen
    stroke(`white`);
    strokeWeight(5);
    line(width/2,0,width/2,height);

   


    // Bil
    noStroke(0);
    fill(`black`);
    rect(carX,475,carW,carH);

    noStroke(0);
    fill(`red`);
    rect(oppositeCarX,oppositeCarY,carW,carH);
    noStroke(0);
    fill(`purple`);
    rect(rivalCarX,rivalCarY,carW,carH);

    if(keyIsDown(RIGHT_ARROW)){
        carX=carX+carSpeed/2;
    }
    if(keyIsDown(LEFT_ARROW)){
        carX=carX-carSpeed/2;
    }
    carX= constrain(carX,40,width-40-carW);

    oppositeCarY= oppositeCarY+carSpeed;

    if(oppositeCarY>height){
        oppositeCarY=-500;
        oppositeCarX=floor(random(200+20,400-40-carW));
        oppositeCarPassed= false;
        score+=1;
    }
    rivalCarY= rivalCarY+carSpeed;
 

    if(rivalCarY>height){
      rivalCarY=-1000;
      rivalCarX=floor(random(carW,160+40-carW));
      rivalCarPassed= false;
      score+=1;
    }

   if(score >=(speedLevel + 1) * 4){
    speedLevel++;
    carSpeed+=1;
   } 
 
    if(carX<oppositeCarX+carW && carX+carW>oppositeCarX && 475<oppositeCarY+carH && 475+carH>oppositeCarY){
        gameState="GAMEOVER";
        oppositeCarY=0
    }
    if(carX<rivalCarX+carW && carX+carW>rivalCarX && 475<rivalCarY+carH && 475+carH>rivalCarY){
      gameState="GAMEOVER";
      rivalCarY=0
  }
  
  } else if (gameState=="GAMEOVER"){
    //Rita upp "GAMEOVER"
    textSize(40)
    text("Game Over!",width/2,height/2)
    textSize(20);
    text("Press Spacebar To Start",width/2,height-height/3);
    textSize(20);
    text("Score: "+score,width/2,height/2+40);
}}

  function keyPressed(){
    if(keyCode==32){
        score=0;
        carSpeed=5
        speedLevel=0;
        gameState="PLAY";
       
    }
  }

