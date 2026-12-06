let weight= +prompt("Enter your weight");
let age= +prompt("Enter your age");

if ((weight >=50 && weight <=80) && (age >=20 && age <=35)){
    alert("Please follow this plan your weight is high")
}
else if (weight <50 && age >30){
    alert("Please follow this diet plan because your weight is not according to your age")
}
else if (weight >50 && age <20){
    alert("Please follow this diet plan because your weight is high and not according to your age")
}
else if (weight >80 && age >45){
    alert("Congrats your weight is according to your age")
}
else if (weight <50 && age <20){
    alert("Congratulation you looks fit!")
}
else{
    alert("Please fill the correct information so we assist you!")
}