let total = 0;

function addClient() {

let name = document.getElementById("name").value;

let email = document.getElementById("email").value;

let source = document.getElementById("source").value;

let status = document.getElementById("status").value;

let notes = document.getElementById("notes").value;

if(name==="" || email===""){

alert("Please fill Name and Email");

return;

}

let date = new Date().toLocaleDateString();

let clientList = document.getElementById("clientList");

clientList.innerHTML += `

<div class="card">

<h3>${name}</h3>

<p>📧 ${email}</p>

<p>🌐 ${source}</p>

<p>📌 ${status}</p>

<p>📝 ${notes}</p>

<p>🕒 ${date}</p>

<button onclick="this.parentElement.remove()">

Delete

</button>

</div>

`;

total++;

document.getElementById("totalClients").innerText = total;

document.getElementById("name").value="";

document.getElementById("email").value="";

document.getElementById("source").value="";

document.getElementById("notes").value="";

}

document.getElementById("darkModeBtn").onclick = function(){

document.body.classList.toggle("dark-mode");

};