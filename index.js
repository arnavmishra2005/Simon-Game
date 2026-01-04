var list = ["red", "blue", "green", "yellow"];
var level = 1, play = 0;
var answer = [];
var i = 0;
$(document).on("keydown", function () {
    if (!play) {
        game();
        play = 1;
    }
});

function game() {
    i = 0;
    $("h1").text("Level " + level);
    var num = Math.floor(Math.random() * 4);
    playSound(list[num]);
    $("." + list[num]).fadeOut(100).fadeIn(100);
    answer.push(list[num]);
}

$(".btn").click(function () {
    if (play === 0) {
        return;
    }
    var name = $(this).attr("id");
    animate(name);
    playSound(name);
    checkAnswer(name, i);
    i++;
});

function checkAnswer(name, i) {
    if (name === answer[i]) {
        if (i + 1 === answer.length) {
            setTimeout(function () {
                level++;
                game();
            }, 1000);
        }
    }
    else {
        fail();
    }
}

function playSound(name) {
    var d = new Audio("./sounds/" + name + ".mp3");
    d.play();
}

function animate(name) {
    $("." + name).addClass("pressed");
    setTimeout(function () {
        $("." + name).removeClass("pressed");
    }, 100);
}

function fail() {
    playSound("wrong");
    $("body").addClass("game-over");
    $("#level-title").text("Game Over, Press Any Key to Restart");
    setTimeout(function () {
        $("body").removeClass("game-over");
    }, 200);
    level = 1;
    play = 0;
    answer = [];
    i = 0;
}