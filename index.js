function validate(){
    var name = document.getElementById("name").value; 
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    if(name===""||email===""||subject===""){
        alert("all fields must be filled out");
        return false;
    }
    if(email.indexof("@")===-1||email.indexof(".")===-1){
        alert("please enter a valid email address");
        return false; 
    }
    return true;
}