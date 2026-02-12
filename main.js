var userInput=document.getElementById("userInput");
var searchInput=document.getElementById("searchInput");
varhomeContent=document.getElementById("homeContent");

// local storage
if(localStorage.getItem("alltasks")){
    allitems=JSON.parse(localStorage.getItem("alltasks"));
    displayitems();
}


var allitems=[];

// add

function addItem(){
    allitems.push(userInput.value);
    localStorage.setItem("alltasks",JSON.stringify(allitems));
    userInput.value="";
    console.log(allitems);
   displayitems();
}
// display

function displayitems(){
    var cartona=``;
    for(let item=0;item<allitems.length;item++){

    cartona+= `
    <div
        class="home-item mb-2 rounded-pill text-dark mx-auto w-50 bg-danger d-flex justify-content-between align-items-center">
        <p id="itemContent" class="m-0 p-0">Content: ${allitems[item]}</p>
        <i  onclick="deleteitem(${item})" class="fa-sharp fa-solid fa-trash"></i>
      </div>
    `;
    }
    homeContent.innerHTML=cartona;
}

// delete
function deleteitem(ind){
    allitems.splice(ind,1);
    localStorage.getItem("alltasks",JSON.stringify(allitems))
    displayitems();
}

// search
searchInput.addEventListener("input",function(event){
    searchitem(event.target.value);
})
function searchitem(term){
   var cartona=``
    for (let item = 0; item <allitems.length; item++) {
       if(allitems[item].toLowercase().includes(term.toLowercase())){

           cartona+= `
               <div
                   class="home-item mb-2 rounded-pill text-dark mx-auto w-50 bg-danger d-flex justify-content-between align-items-center">
                   <p id="itemContent" class="m-0 p-0">Content: ${allitems[item],replace(searchInput,  `<span class="text-white"></span>`)}</p>
                   <i  onclick="deleteitem(${item})" class="fa-sharp fa-solid fa-trash"></i>
                 </div>
               `;
       }
    }
    homeContent.innerHTML=cartona;
}






