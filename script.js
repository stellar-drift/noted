/***
 * Allison R.
 * script.js
 ***/


$(document).ready(function () {

    var hasSubmitted = false;   // flag for output area display
    var notesArr = JSON.parse(localStorage.getItem("storedNotes")) || [];    // initialize array for notes storage; retrieve stored notes OR initialize empty array


    //*** RENDER NOTE FUNCTION ***//
    function displayNote(note) {   
        var noteElement = $(`<div class="noteElement">
            <span class="note-content"></span>
            <button class="done"><b>[done]</b></button>
            <button class="delete">[x]</button>
            </div>`);       // create and capture a note element, include space for text and a delete button
            
        noteElement.attr("data-id", note.id); // attach the note's unique id to the HTML element

        noteElement.find(".note-content").text(note.content); // return all elements descendent of note

        $("#outputArea").prepend(noteElement);  // add captured note to output area, to the top (prepend) instead of the bottom (append)
        
        // check whether note was previously marked done and restores formatting upon page load
        if (note.done) {
            noteElement.find(".note-content").addClass("is-done");
        }
    }
    
    // if there are notes already saved, display them
    if (notesArr.length > 0){
        $("#outputArea").show();
        $(".divider").show();
        hasSubmitted = true;
        $("#clearAll").show();
    }
    
    
    notesArr.forEach(displayNote);  // call the display function when the page loads, upon initial render

    

    /*** INPUT FUNCTIONALITY ***/
    // submit button functionality 
    $("#submit").click(function () {
        var note = $("#input").val().trim();    // capture user input

        if (!note) return;    // ensure note is not empty

        if (!hasSubmitted) {
            $("#outputArea").show();    // show outputArea
            $(".divider").show();   // show divider
            hasSubmitted = true;    // update flag to true
            $("#clearAll").show();
        }
        
        
        // push input to notes array
        notesArr.push({
            id: Date.now(),
            content: note,
            done: false
        });
        
        console.log(notesArr);  // check array is capturing input
        
        localStorage.setItem("storedNotes", JSON.stringify(notesArr));    // connects array to localStorage; setItem(key,value)



        displayNote(notesArr[notesArr.length - 1]); // display most recently added notes
        
        $("#input").val("");    // clear textArea
        
    });

    // clear button functionality
    $("#clear").click(function () {
        $("#input").val("");
    });


    /*** OUTPUT FUNCTIONALITY ***/
    
    /*** delete button ***/
    $("#outputArea").on("click", ".delete", function () {
        var noteElement = $(this).closest(".noteElement");
        var noteId = Number(noteElement.attr("data-id"));
        
        notesArr = notesArr.filter(note => note.id !== noteId);     // remove note from array
        
        localStorage.setItem("storedNotes", JSON.stringify(notesArr));      // update local storage
        
        noteElement.remove();       // remove note from page

        // if no notes remain, hide the outputArea and the divider
        if (notesArr.length === 0) {
            $("#outputArea").hide();
            $(".divider").hide();
            hasSubmitted = false;
        }
    });
    
    /*** done button ***/
    $("#outputArea").on("click", ".done", function () {
        var noteElement = $(this).closest(".noteElement");
        var noteId = Number(noteElement.attr("data-id"));
        var note = notesArr.find(note => note.id === noteId);
        
        if (!note) return;
        
        note.done = !note.done;
        
        noteElement.find(".note-content").toggleClass("is-done");
        
        localStorage.setItem("storedNotes", JSON.stringify(notesArr));
        
    });
    
    /*** clear all items button ***/
    $("#clearAll").click(function () {
       
       notesArr = [];   // clear out array by re-initializing
       
       localStorage.removeItem("storedNotes");  // delete saved notes associated with key
       
       $("#outputArea").empty().hide();         // .empty() removes all note elements inside the output area
       $("#clearAll").hide();        // .hide() hides the relevant elements
       $(".divider").hide();
       
       hasSubmitted = false;        // resets display flag to false
        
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

