function showdata(){
    let name = document.getElementById("name").value ;
    let password =document.getElementById("password").value;
    let email = document.getElementById("email").value;
    let age =document.getElementById("age").value;
    let dob = document.getElementById("dob").value;
    let file = document.getElementById("file").value;
    let colour = document.getElementById("colour").value;
    let range = document.getElementById("range").value;

    let gender = "";
    if(document.getElementById("male").checked)
    {
        gender = "Male";
    }
    else if(document.getElementById("female").checked)
    {
        gender ="Female";
    }
    else{
        gender = "Invaild Data";
    }

    let term = document.getElementById("terms").checked ? "accepted": "Not accepted";

    document.getElementById("result").innerHTML = 
    "Name" + name + "<br>" + 
    "password "+ password + "<br>"+
    "Email " + email + "<br>" + 
    "Age " + age + "<br>" + 
    "DOB " + dob + "<br>" + 
    "Gender " + gender + "<br>" + 
    "Terms" + term + "<br>"+ 
    "Colour " + colour + "<br>" + 
    "Range " + range + "<br>"+
    "File "  + file ;

}