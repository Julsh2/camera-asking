let video
let bodyPose;
let nose
let noseX;

let tamTexto = 30

let body = []
let widthCanva = 640
let heighCanva = 480

let userAnswer = true

let pergunta;
let dados;
let perguntaAtual
let resultado

let timerPergConfirmado = false;
let timerPerg;
let timerPergIniciado = false
let timerPergPassado = 0



async function setup (){
    console.log("ml5 version:", ml5.version);

createCanvas(widthCanva, heighCanva)
video = createCapture(VIDEO)
video.size(widthCanva, heighCanva)
bodyPose = await ml5.bodyPose();

bodyPose.detectStart(video, gotNose)
  video.hide();

    dados = await loadJSON("perguntas.json");


perguntasTela()



}

function perguntasTela() {
    console.log(dados);
    console.log(dados.perguntas);



perguntaAtual = int(random(dados.perguntas.length));

pergunta = createDiv(
        dados.perguntas[perguntaAtual].pergunta
    );

pergunta.addClass("pergunta");
}


function gotNose(results) {
    body = results
}

function mirrorX(x) {
    return widthCanva - x;
}


function draw (){

    push();
    translate(widthCanva, 0);
    scale(-1, 1);
    image(video, 0, 0, widthCanva, heighCanva);
    pop();    

    if (body.length > 0) {
     nose = body[0].keypoints.find(
        point => point.name === "nose"
    );
    
noseX = mirrorX(nose.x);

    }


stroke('#fff')
strokeWeight(5)
line(widthCanva/2, 0, widthCanva/2, heighCanva)

noStroke()
textSize(tamTexto)
textAlign(CENTER)

if (timerPergIniciado) {
    timerPergPassado = millis() - timerPerg;

    let segundos = min(timerPergPassado / 1000, 5);

    text(floor(segundos), 20, 50);

     if (timerPergPassado >= 5000 && !timerPergConfirmado) {
        console.log("5 segundos!");
    }

    if (userAnswer === dados.perguntas[perguntaAtual].resposta) {
        resultado = "ACERTOU!";
    } else {
        resultado = "ERROU!";
    }
}

if (nose && noseX< widthCanva/2 && !timerPergIniciado) {
    timerPerg = millis();
    timerPergIniciado = true;
    
    userAnswer = true
    text("VERDADEIRO",  widthCanva/4, 50
    )
}

else if (nose && noseX > widthCanva/2 && !timerPergIniciado) {
    timerPerg = millis();
    timerPergIniciado = true;

    userAnswer = false
    text("FALSO", (widthCanva/4)*3, 50
    )
}

if (resultado) {
    textSize(50);
    text(resultado, widthCanva / 2, 100);
}

}