
function go(){
    location.href = "index2.html"
}



   
function sign(){
 let names = document.getElementById("names").value;
    let pass = document.getElementById("password").value;
    
   localStorage.setItem("NAME", names)
   localStorage.setItem('password', pass)
location.href = "index3.html"
}

function local(){
    let useroutput = document.getElementById("name_output")
    let passwordoutput = document.getElementById('pass-output')
let getname = localStorage.getItem("NAME")
let getpass = localStorage.getItem('password')

useroutput.innerHTML=`Name: ${getname}`
passwordoutput.innerHTML=`password: ${getpass}`

}
local()


