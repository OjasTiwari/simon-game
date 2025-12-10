var gp=[];
var up=[];
var start=false;
var level=0;

$(document).keydown(function(){
    if(!start){
    
     newSequence();
     start=true;
}
}); 

function newSequence(){
    up=[];
    level++;
    var a=["blue","yellow","green","red"];
    var randomNumber=Math.floor(Math.random()*4);
    var chosenColor=a[randomNumber];
    gp.push(chosenColor);
    var audio=new Audio("./sounds/"+chosenColor+".mp3");
    audio.play();
    $("#"+chosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    $("h1").text("Level - "+level);
};


$(".btn").click(function(e){
    var tar=e.target.id;
    up.push(tar);
    var aud=new Audio("./sounds/"+tar+".mp3");
    aud.play();
    $("#"+tar).addClass("pressed");
    setTimeout(function(){
        $("#"+tar).removeClass("pressed");

    },100);

    checkAnswer(up.length-1);


});
function checkAnswer(index){
    if(up[index]==gp[index]){
        if(up.length===gp.length){
            setTimeout(function(){
                newSequence();
            },1000);
        }
    }
    else{
        $("h1").text("Game Over");
        $("body").addClass("game-over");
        setTimeout(function(){
            $("body").removeClass("game-over");

        },100);
        var au=new Audio("./sounds/wrong.mp3");
        au.play();
        startOver();
    }
  function startOver(){
    level=0;
    start=false;
    gp=[];
  }

}

