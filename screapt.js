function data() {
let a = document.getElementById("n1").value;
let b = document.getElementById("n2").value;
let c = document.getElementById("n3").value;
let d = document.getElementById("n4").value;
let e = document.getElementById("n5").value;
let f = document.getElementById("n6").value;
let g = document.getElementById("n7").value;
let h = document.getElementById("n8").value;
 if (a === "" || b === "" || c === "" || d === "" || e === "" || f === "" || g === "" || h === "") {
        alert("Please fill in all fields");
    } else {
        alert("Form submitted successfully");
    }
    if(b.length < 10) {
        alert("Please enter a valid phone number");
        return false;
    }
    else if(isNaN(b)) {
        alert("Only numbers are allowed for phone number");
        return false;
    }
    else if (g !== h) {
        alert("Passwords do not match");
          return false;
    }
  
else{
    return true;
}
}
