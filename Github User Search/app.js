let login = document.getElementById("login");
let publicRepos = document.getElementById("public_repos");
let card = document.querySelector("div.card");
let errormsg = document.querySelector("p#errormsg");


function getUser(){
    let userName = document.querySelector("input").value;
    // let user = fetch(`https://api.github.com/users/${userName}`).then(response => response.json())
    
    fetch(`https://api.github.com/users/${userName}`).then(response => response.json()).then((data) => {displayResults(data); console.log(data); }  )
    console.log(userName);

}

function displayResults(data){

    
    if(data.status == 404){

        login.innerText = "";
        publicRepos.innerText = "";
        card.classList.remove("results");
        errormsg.classList.add("errormsg");
        errormsg.innerText = "Invalid User";

    }
    else{
    
    card.classList.add("results");
    login.innerText = `Login: ${data.login}`
    publicRepos.innerText = `Public Repos: ${data.public_repos}`
    errormsg.classList.remove("errormsg");
    errormsg.innerText = "";

    }


}