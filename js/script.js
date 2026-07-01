//re-assignment re-declaration scope must be initialized
//let const and var(declaring variables)
//var student = "Manu";
//student="kiptoo";//reassigned
//console.log("var:student", student);

//let course="html" ;
//course="javascript";//reassigned   
//console.log("let:course", course);

//const university="strathmore";
//university="university of nairobi";//reassigned
//console.log("const:university", university);    
//re-declaration

//var student="Manu";
//console.log("var:",student);

//let course="html";
//console.log("let:",course);

//const university="strathmore";
//console.log("const: ",university)

/*

if (true) {
    var age = 20;
    let grade = "A";
    const subject = "maths";

    console.log("-----inside the block----");
    console.log("var:age", age);
    console.log("let:grade", grade);
    console.log("const:subject", subject)
}
console.log("-----inside the block----");
console.log("var:age", age);
//console.log("let:grade",grade);
//console.log("const:subject",subject)
//function expression
const calculateAreacircle = function (radius) {
    return Math.PI * radius * radius;
}
const calculateAreaTriangle = function (base, height) {
    return 0.5 * base * height;
}
//no types
//single responsibility
/**
 * 
 * @param number width 
 * @param number height 
 * @returns number
 
function calculateArea(width, height) {
    let area = 0;
    if (width == null && height == null) {
        console.error("where is the width and height")
        // return;
    } else if (width == null) {
        console.error("where is the width")
        // return;
    } else if (height == null) {
        console.error("where is the height")
        // return;
    } else {
        area = width * height;
    }
    return area;

    //printing out and returning are not the same
    console.log("function calculateArea  ");

}
//anonymous function
//function  expression



//call it
let radius = 5;

console.log("the circle area is: ", calculateAreacircle(5));

let area1 = calculateArea(3, 4);
console.log("area: ", area1);

let area2 = calculateArea(3, 3);
console.log("area: ", area2);

let area3 = calculateArea(4, 6);
console.log("area: ", area3);

let base = 10;
let height = 5;
console.log("the triangle area is: ", calculateAreaTriangle(base, height));
calculateAreaTriangle();
calculateArea();
calculateAreacircle();






//js arrays
//1.array definition
const scores = [10, 25, 7, 42, 18];
scores[0];
console.log("scores: ", scores[0]);
console.log("scores: ", scores[1]);
console.log("scores: ", scores[2]);
console.log("scores: ", scores[3]);
console.log("scores: ", scores[4]);

let governors = [
    "addison",
    "magoha",
    "mutua",
    "sonko",
    "kivutha"
]
console.log("governors: ", governors[0]);
console.log("governors: ", governors[1]);
console.log("governors: ", governors[2]);
console.log("governors: ", governors[3]);
console.log("governors: ", governors[4]);

let senators = [
    [1, "mohamed", "odm"],
    [2, "martha", "jubilee"],
    [3, "margaret", "wiper"]
];
console.log(senators[2][1]);
let sample_3d = [
    ["one", ["two"]],
    ["three", ["four"]]
];
//size or length of an array
//kenya has b governors
console.log("number of governors: ", governors.length);


//kenya has c senators
console.log("number of senators: ", senators.length);
//map
let double_scores = scores.map(score => score * 2);
console.log(double_scores);
//filter(get scores above 30)
let above_30 = scores.filter(score => score > 30);
console.log(above_30);
//loop
governors.forEach(function (governor) {
    console.log(governor);

});
senators.forEach(function (senator) {
    console.log(senator[1]);
})
*/
//objects
let students = {
    name: "manu",
    "adm_no": 1,
    course: "BBIT",
    Group: "B",
    gender: "male",
    fees_paid: true,
    unit: "web dev",
    attendance: 20,
    updateattendance: function () {
        this.attendance += 1;
    },
    clubs: [
        'math club',
        'science club',
        'drama club'
    ]
}
//access
console.log("student name: ", students.name);
console.log("student admission number: ", students.adm_no);
console.log("student course: ", students.course);
console.log("student group: ", students.Group);
console.log("student gender: ", students.gender);
console.log("student fees paid: ", students.fees_paid);
console.log("student unit: ", students.unit);
console.log("student attendance: ", students.attendance);
console.log("student clubs: ", students.clubs);

// functiion call
students.updateattendance();
console.log("student attendance after update: ", students.attendance);




// loop
let students_keys = Object.keys(students);

// keys of an object ,values of an object
let students_values = Object.values(students);

let students_entries = Object.entries(students);




console.log("students keys: ", students_keys);
console.log("students values: ", students_values);
console.log("students entries: ", students_entries);

students_keys.forEach(function (key, value, entries) {
    // console.log(key);
    console.log(students[key]);
    //console.log(entries);


});
/*
students_values.forEach(function(value){
    console.log(value);
});
 
students_entries.forEach(function(entry){

    console.log(entry[0],entry[1]);
});
*/
//dom
console.log("document1: ", document);
console.log("document2: ", typeof (document));

//accessing elements
let headings = document.getElementById("mainHeading");
let form_row = document.getElementsByClassName("form_row");
//modern
let interactive_Lab_section = document.querySelector("#interactive-lab");
let form_row_v2 = document.querySelectorAll(".form_row");
let interactive_lab_paragraphs = document.querySelector("#interactive-lab p");
//query selector all returns all the elements that match the selector in a node list
let sections = document.querySelectorAll("section");


console.log("==== DOM ACCESS  THING FROM THE PAGE====");


console.log("headings: ", headings);
console.log("form_row: ", form_row);
console.log("interactive_Lab_section: ", interactive_Lab_section);
console.log("form_row_v2: ", form_row_v2);
console.log("interactive_lab_paragraphs: ", interactive_lab_paragraphs);
console.log("sections: ", sections);

console.log("==== DOM ACCESS  THING FROM THE PAGE====");
interactive_lab_paragraphs.textContent = "text content changed";

let previewImage = document.querySelector("img");
previewImage.setAttribute("title","new image title");
console.log("previewImage: ", previewImage);

//we can change the css
interactive_lab_paragraphs.style.color = "green";

console.log("=== event handling====");
let changeTextBtn = document.querySelector("#changeTextBtn");
changeTextBtn.addEventListener("click", function (event) {
    //1c) do smth
    console.log("someone clicked me!");
    let demotext= document.querySelector("#demoText");
    demotext.textContent="text changed by clicking the button";
});
// case 2 - highlighting sections
let hightlightSectionsBtn=document.querySelector("#hightlightSectionsBtn");


// case 2 - highliting sections on click
let highlightSectionsBtn=document.querySelector("#highlightSectionsBtn");
let allSections=document.querySelectorAll("section");

highlightSectionsBtn.addEventListener("click" ,event=>{

    //console.log("button was clicked ");
    //console.log(allSections);
allSections.forEach(section=>{
section.classList.toggle("section-highlight");
});
}
);
let nameInput=document.querySelector("#nameInput")//text box

let nameOutput=document.querySelector("#nameOutput");//paragraph

nameInput.addEventListener("input",event=>{
    //console.log("typing...");
    nameOutput.textContent="hello"+nameInput.value;


});
//case 4-character counter
let commentInput=document.querySelector("#commentInput");//text area
let charCount=document.querySelector("#charCount");//paragraph

commentInput.addEventListener("input",event=>{
let totalchars=commentInput.value.length;

charCount.textContent="Characters"+totalchars;


});
let keyOutput=document.querySelector("#keyOutput");
document.addEventListener("keydown",event=>{
keyOutput.textContent="key pressed:"+event.key;



    
});
let wishlistInput=document.querySelector("#wishlistInput");
let addWishlistButton=document.querySelector("#wishlistForm button");
let wishlistItems=document.querySelector("#wishlistItems");

addWishlistButton.addEventListener("click",event=>{
    event.preventDefault();
    if(wishlistInput.value!=""){
console.log("you typed a wish:",wishlistInput.value);

//dynamic create elements
let li=document.createElement("li");
let button=document.createElement("button");
li.textContent=wishlistInput.value;
button.textContent="delete";
button.addEventListener("click",event=>{
li.remove();


});
//add button to the  li
li.appendChild(button);
//<li>textcontent<button>delete</button></li>
wishlistItems.appendChild(li);

wishlistInput.value="";
    }else{
        alert("please type a wish");
    }


});

//case 6 - delete wishlist item
let deleteButtons=document.querySelectorAll("#wishlistItems button");
console.log("deleteButtons: ", deleteButtons);

let firstdeleteButton=document.querySelector("#wishlistItems button");
console.log("firstdeleteButton: ", firstdeleteButton);
//deletebuttons is a node list of buttons
deleteButtons.forEach(button=>{
//one button at a time
button.addEventListener("click",event=>{
    //console.log("delete button clicked");
    button.parentElement.remove();

});


});

//case 7 - form submission
let feedbackForm=document.querySelector("#feedbackForm");
let feedbackOutput=document.querySelector("#feedbackOutput");

feedbackForm.addEventListener("submit",event=>{
    event.preventDefault();
// console.log("form submitted");
 let nameInput=document.querySelector("#fanName");
 let emailInput=document.querySelector("#fanEmail");
 let messageInput=document.querySelector("#fanMessage");


 let name=nameInput.value;
 let email=emailInput.value;
 let message=messageInput.value;

 feedbackOutput.innerHTML=
 "<b>Feedback received from:</b><br>"+
 "<p>"+name+"</p>"+
 "<p>"+email+"</p>"+
 "<p>"+message+"</p>";
 //clear the fields
 nameInput.value="";
emailInput.value="";
messageInput.value="";
//bonus
feedbackOutput.classList.add("success-text");

});

//forgotten case
let resetBtn=document.querySelector("#resetBtn");
let demoText=document.querySelector("#demoText");
resetBtn.addEventListener("click",event=>{
    //undo changes
    demoText.textContent="Click the button to change this using javascript";\
    //highlighting sections
    

});

