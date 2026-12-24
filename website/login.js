
let username = localStorage.getItem("username")

if(username){
    document.getElementById("navend").innerHTML=`<span class="avatar">${username}</span>
    <button type="button" class="btn-solid theme-inverse" onclick="logout()" >Logout</button>`
}
else {
    document.getElementById("navend").innerHTML=`<button type="button" class="btn-solid theme-inverse"
             data-bs-toggle="dialog" 
             data-bs-target="#loginDialog">
              Login
            </button>`
}

function login(){
    let username = document.getElementById("username").value
    let password = document.getElementById("password").value

    localStorage.setItem("username", username)
}

function logout(){

    localStorage.removeItem("username");
    window.location.reload();
}