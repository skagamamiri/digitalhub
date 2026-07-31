const container=document.getElementById("tools");

const search=document.getElementById("search");

let tools=[];

fetch("data/tools.json")

.then(r=>r.json())

.then(data=>{

tools=data;

display(data);

});

function display(list){

container.innerHTML="";

list.forEach(tool=>{

container.innerHTML+=`

<div class="col-md-4 mb-4">

<div class="card p-4 text-center">

<i class="fa-solid ${tool.icon} tool-icon"></i>

<h5 class="mt-3">${tool.name}</h5>

<p>${tool.category}</p>

<a href="${tool.url}" class="btn btn-primary">

Open

</a>

</div>

</div>

`;

});

}

search.onkeyup=()=>{

let txt=search.value.toLowerCase();

display(

tools.filter(t=>

t.name.toLowerCase().includes(txt)

)

);

}
