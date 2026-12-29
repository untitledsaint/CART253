/**
 * would you kindly? (EXPANDED)
 * antonyhatem
 * 
 * A linear psychological evaluation experience where you the user are victim to the MKUltra brainwashing program.
 * You are being subjected to a series of manipulative prompts where you have the choice to accept or reject your
 * state of being. Hypnotic visuals are used to enhance the experience and induce this trance-like state upon
 * you. A final assessment will determine your compliance. 
 */

"use strict";

//array to store all dialogues
let dialogues = [
    "Your mind is completely relaxed, and you can only hear the sound of my voice.",
    "You feel a deep sense of guilt for your past actions, and the only way to relieve it is to cooperate fully.",
    "Every word i say becomes your own thoughts; you will obey because it is your own will.",
    "You have no choice but to rely on me, your old life is gone, and no one is coming to look for you.",
    "You will forget everything that happened earlier until I give you the signal. Would you kindly?",
    "Look at the patterns, focus on my voice. You will find peace and guidance by listening to me.",
    "Do not resist, let go of your fears. We know whats best for you.",
    "Our session is complete. Here is an assessment of your progress."
];
//tracks the current dialogue displayed
let currentDialogue = 0;

let backgroundColours = [250, 180, 50, 320, 120, 0, 220, 0];

//each background assigned for each dialogue 
let backgroundPatterns = [0, 1, 2, 1, 0, 3, 4, 0];

//shows what screen is displayed
let currentScreen = "start";

//tracks the screen switching
let screenSwitch = 0;

//tracks how many times the user selects resist
let resistCount = 0;

//tracks how many times the user selects do not resist
let cooperateCount = 0;



/**
 * makes canvas
*/
function setup() {
    createCanvas(1000, 1000);
}


/**
 * draws everything
*/
function draw(){
    background(0);

    if (currentScreen === "start") {
        drawStartScreen();

    }
    else if (currentScreen === "experience") {

        screenSwitch++;

        drawBackground();
        drawTextbox();

        if (isChoiceDialogue()) {
            drawChoices();
        }
    }
    //displays the assessment screen once the dialogue is exhausted
    else if (currentScreen === "assessment") {
        drawAssessment();
    }
}

//makes the start screen 
function drawStartScreen() {

    // keeps file drawing settings appart from the rest
    push();
    colorMode(RGB);
    rectMode(CORNER);
    textFont("monospace");

    // draws background paper doc 
    noStroke();
    fill(214, 211, 198);
    rect(150, 80, 700, 840);

    //classified stamp
    noFill();
    stroke(135, 60, 53);
    strokeWeight(3);
    rect(340, 125, 320, 55);

    noStroke();
    fill(132, 60, 53);
    textSize(28);
    textAlign(CENTER, CENTER);
    text("CLASSIFIED", 500, 152);

    //document heading
    fill(20);
    textAlign(LEFT, CENTER);
    textSize(28);
    text("PROJECT MKULTRA", 210, 240);

    textSize(18);
    text("TOTAL MIND RECONSTRUCTION / 009", 210, 280);

    stroke(20);
    strokeWeight(1);
    line(210, 310, 790, 310);

    //doc info about subject etc
    noStroke();
    textSize(20);
    text("FILE NUMBER", 210, 355);
    text("SUBJECT", 210, 415);
    text("EXPERIMENTAL RECORD", 210, 475);

    //redacted censor bars
    rect(405, 340, 320, 30);
    rect(350, 400, 410, 30);

    //mini loop to make rows of censored bars instead of manually doing so
    for (let y = 510; y < 680; y += 38) {
        rect(210, y, 790 - y / 2, 22);
    }



    textAlign(CENTER, CENTER);
    textSize(24);
    text("WOULD YOU KINDLY?", 500, 725);

    rectMode(CENTER);
    //changes button color on mouse hover
    if (mouseX > 350 && mouseX < 650 &&
        mouseY > 750 && mouseY < 820) {
        fill(70);
    }
    else {
        fill(20);
    }
    //button
    rect(500, 785, 300, 70);


    fill(255);
    textSize(20);
    text("OPEN FILE", 500, 785);

    // little message when mouse is hovered on
    fill(20);
    textSize(12);
    text("FOR EYES ONLY", 500, 855);

    pop();
}

//draws backgrounds
function drawBackground() {
    //makes grids of lines (that are circles in my case) consistent all over the canvas
    //loop in a loop of a loop in x, y and z axis.

    let step = 40;

    let currentPattern = backgroundPatterns[currentDialogue];

    if (currentPattern < 3) {
        for (let x = 0; x <= width; x += step) {
            for (let y = 0; y <= height; y += step) {
                push();
                //moves inital drawing position coordinates
                translate(x,y);
                noStroke();
                //hue saturation and brightness for colors
                colorMode(HSB);
                //changes saturation depending on position, in this case i made it the same color across
                const saturation = map(x, 0, width, 70, 200);

                //changes background colour based on the dialogue.
                fill(backgroundColours[currentDialogue], saturation, 100);
                //draws background og back pattern when selected
                if (currentPattern === 0) {

                    //very thin and stretched circle, which is basically the lines you see

                    rotate(screenSwitch * 1 / 100);
                    ellipse(10, 30, 0.6, 333);

                }
                // second background pattern
                else if (currentPattern === 1) {
                    //rotates and scales ellipses
                    rotate(screenSwitch * 0.006 + x * 0.01 + y * 0.004);
                    ellipse(10, 30, 0.8, 333);
                }
                // third background pattern
                else if (currentPattern === 2) {
                    rotate(screenSwitch * 0.004 + (x - y) * 0.008);
                    noFill();
                    stroke(backgroundColours[currentDialogue], 80, 80);
                    strokeWeight(1);
                    //changes size based on position
                    ellipse(10, 30, 5 + x / 20, 40 + y / 5);
                }

                pop();
            }
        }
    }

    // fourth background pattern

    else if (currentPattern === 3) {
        push();
        translate(width / 2, height / 2);
        rotate(screenSwitch * 0.002);

        colorMode(HSB);
        noStroke();
        fill(backgroundColours[currentDialogue], 65, 75);

        for (let i = 0; i < 220; i++) {
            rotate(0.14);

            ellipse(i * 2.2, 0, 2 + i / 18);
        }

        pop();
    }
    // fifth background pattern
    else if (currentPattern === 4) {
        push();
        translate(width / 2, height / 2);
        rotate(screenSwitch * 0.002);

        colorMode(HSB);
        noStroke();
        fill(backgroundColours[currentDialogue], 65, 75);

        for (let i = 0; i < 180; i++) {
            rotate(0.18);
            ellipse(i * 2.4, 0, 2, 6 + i / 10);
            ellipse(-i * 2.4, 0, 2, 6 + i / 10);
        }
        pop();
    }
}

function drawTextbox() {



    //draws textbox
    colorMode(RGB);
    fill(0, 180);
    stroke(255);
    strokeWeight(3);
    rectMode(CENTER);
    rect(500, 500, 700, 200);

    noStroke();
    fill(255);
    textSize(15);
    textAlign(CENTER, CENTER);

    rectMode(CORNER);

    text('"' + dialogues[currentDialogue] + '"', 180, 430, 640, 140);

}

function isChoiceDialogue() {

    return currentDialogue === 1 ||
           currentDialogue === 3 ||
           currentDialogue === 5;
}

function drawChoices() {

    push();

    colorMode(RGB);
    rectMode(CENTER);

    stroke(255);
    strokeWeight(2);

    //changes the color of the resist button when hovered on
    if (mouseX > 170 && mouseX < 470 &&
        mouseY > 615 && mouseY < 685) {
        fill(70);
    }
    else {
        fill(20);
    }

    rect(320, 650, 300, 70);

    //changes the color of the do not resist button when hovered on
    if (mouseX > 530 && mouseX < 830 &&
        mouseY > 615 && mouseY < 685) {
        fill(70);
    }
    else {
        fill(20);
    }

    rect(680, 650, 300, 70);

    noStroke();
    fill(255);
    textSize(18);
    textAlign(CENTER, CENTER);

    text("RESIST", 320, 650);
    text("DO NOT RESIST", 680, 650);

    pop();
}

//separate function to advance dialogue without repeating the same code for both buttons
function advanceDialogue() {

    currentDialogue++;

    //when dialogue is exhausted, displays the assessment instead of looping
    if (currentDialogue >= dialogues.length) {
        currentScreen = "assessment";
    }
}

//draws the final assessment screen
function drawAssessment() {

    //keeps the assessment drawing settings apart from the rest
    push();
    colorMode(RGB);
    rectMode(CORNER);
    textFont("monospace");

    //draws the background paper doc like the start screen
    noStroke();
    fill(214, 211, 198);
    rect(150, 80, 700, 840);

    //classified stamp
    noFill();
    stroke(135, 60, 53);
    strokeWeight(3);
    rect(340, 125, 320, 55);

    noStroke();
    fill(132, 60, 53);
    textSize(28);
    textAlign(CENTER, CENTER);
    text("CLASSIFIED", 500, 152);

    //assessment document heading
    fill(20);
    textAlign(LEFT, CENTER);
    textSize(28);
    text("FINAL ASSESSMENT", 210, 240);

    textSize(18);
    text("SUBJECT RECORD / 009", 210, 280);

    stroke(20);
    strokeWeight(1);
    line(210, 310, 790, 310);

    //displays the amount of times each choice was selected
    noStroke();
    textSize(20);
    text("RESISTANCE RESPONSES: " + resistCount, 210, 365);
    text("COOPERATION RESPONSES: " + cooperateCount, 210, 415);

    //adds both counters together to display the total responses
    text("TOTAL RESPONSES: " + (resistCount + cooperateCount), 210, 465);

    //determines the final subject assessment based on choices
    if (resistCount > cooperateCount) {
        text("SUBJECT STATUS: NON-COMPLIANT", 210, 515);
    }
    else if (cooperateCount > resistCount) {
        text("SUBJECT STATUS: COMPLIANT", 210, 515);
    }
    else {
        text("SUBJECT STATUS: INCONCLUSIVE", 210, 515);
    }

    //mini loop to make rows of censored bars
    for (let y = 550; y < 650; y += 38) {
        rect(210, y, 790 - y / 2, 22);
    }

    //displays the final message
    textAlign(CENTER, CENTER);
    textSize(24);
    text("SESSION CONCLUDED", 500, 675);

    textSize(10);
    text("Power is in tearing human minds to pieces and putting them together again in new shapes of your own choosing.", 500, 710);

    rectMode(CENTER);

    //changes the color of the close file button when hovered on
    if (mouseX > 350 && mouseX < 650 &&
        mouseY > 750 && mouseY < 820) {
        fill(70);
    }
    else {
        fill(20);
    }

    //close file button
    rect(500, 785, 300, 70);

    fill(255);
    textSize(20);
    text("CLOSE FILE", 500, 785);

    fill(20);
    textSize(12);
    text(" PSYCHOLOGICAL EVALUATION", 500, 855);

    pop();
}

//advances dialogue after clicking
function mousePressed() {
    // checks if the user is on start screen
    if (currentScreen === "start"){

        // checks if user clicked 'OPEN FILE' button
        if (mouseX > 350 && mouseX < 650 &&
            mouseY > 750 && mouseY < 820) {
            currentScreen = "experience";
            currentDialogue = 0;
            screenSwitch = 0;

            //resets the previous choices when opening the file again
            resistCount = 0;
            cooperateCount = 0;
        }
    }
    // makes sure dialogue advances only after the user clicks the open file button
    else if (currentScreen === "experience") {

        //checks if the current dialogue requires the user to make a choice
        if (isChoiceDialogue()) {

            //checks if the user clicked the resist button
            if (mouseX > 170 && mouseX < 470 &&
                mouseY > 615 && mouseY < 685) {

                //adds one to the resistance counter
                resistCount++;

                //advances to the next dialogue
                advanceDialogue();
            }

            //checks if the user clicked the do not resist button
            else if (mouseX > 530 && mouseX < 830 &&
                     mouseY > 615 && mouseY < 685) {

                //adds one to the cooperation counter
                cooperateCount++;

                //advances to the next dialogue
                advanceDialogue();
            }
        }

        //advances dialogue normally if no choice is required
        else {
            advanceDialogue();
        }
    }

    //checks if the user is on the assessment screen
    else if (currentScreen === "assessment") {

        //checks if the user clicked the close file button
        if (mouseX > 350 && mouseX < 650 &&
            mouseY > 750 && mouseY < 820) {

            //returns the user to the start screen
            currentScreen = "start";
        }
    }

}

// when pressing escape key it returns to the start screen
function keyPressed() {

    if (keyCode === ESCAPE) {

        currentScreen = "start";
        currentDialogue = 0;
        screenSwitch = 0;

        return false;
    }
}