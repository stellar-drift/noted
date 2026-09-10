/***
 * Allison R.
 * script.js
 ***/


$(document).ready(function () {

    var hasSubmitted = false;   // flag for output area display


    /*** INPUT FUNCTIONALITY ***/
    // submit button functionality
    $("#submit").click(function () {
        var noteText = $("#input").val().trim();    // capture user input

        if (!noteText) return;    // ensure note is not empty

        if (!hasSubmitted) {
            $("#outputArea").show();    // show outputArea
            $(".divider").show();   // show divider
            hasSubmitted = true;    // update flag to true
        }

        var note = $(`<div class="note">
            <span class="note-text"></span>
            <button class="delete"><b>x</b></button>
        </div>`);       // create and capture a note element, include space for text and a delete button

        note.find(".note-text").text(noteText); // return all elements descendent of note

        $("#outputArea").append(note);  // add captured note to output area

        $("#input").val("");    // clear textArea
    });

    // clear button functionality
    $("#clear").click(function () {
        $("#input").val("");
    });


    /*** OUTPUT FUNCTIONALITY ***/
    $("#outputArea").on("click", ".delete", function () {
        $(this).parent().remove();

        // if no notes remain, hide the outputArea and the divider
        if ($("#outputArea .note").length === 0) {
            $("#outputArea").hide();
            $(".divider").hide();
            hasSubmitted = false;
        }
    });


    /*** DRAW BACKGROUND ***/
    drawBackground();
    $(window).on("resize", drawBackground);
});



/** BACKGROUND FUNCTIONS ***/
function drawBackground() {
    const canvas = document.getElementById("bgCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0,0,canvas.width, canvas.height);
    ctx.strokeStyle = "#FFC14DBF";
    ctx.lineWidth = 1.5;

    var centerX = canvas.width/2;
    var centerY = canvas.height/2;

    var scale = window.innerWidth < 800 ? 0.6 : 1;  // condition ? valueIfTrue : vallueIfFalse

    // draw lines
    for (var i=16; i<60; i++){
        drawOrganicCurves(ctx,centerX, centerY, i*40*scale);
    }
}


function drawOrganicCurves(ctx, cx, cy, offset) {
    ctx.beginPath();

    var points = 120;   // how many segments the circles are drawn with
    var radius = 38 + offset;   // base radius

    for (let i = 0; i <= points; i++) {
        const t = (i / points) * Math.PI * 2;

        // base circle
        var x = cx + Math.cos(t) * radius;
        var y = cy + Math.sin(t) * radius;

        // add distortion
        const noise = Math.sin(t * 2 + offset * 0.5) * 12;

        x += Math.cos(t) * noise;
        y += Math.sin(t) * noise;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();
    ctx.stroke();
}


