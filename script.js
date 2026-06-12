
let num1,num2, ans; 
let stat1 = false;

try {

        console.log("Division of 2 numbers");
         num1 = prompt("Enter the numerator number");
         num2 = prompt("Enter the denominator number")

         if (num2 != 0){
         ans = num1/num2;
         stat1 = true;
         }
         else {

                throw new Error ( "Division by Zero NOT allowed")
                stat1 = false; 
        } 
           
        }

catch (Error) {

        console.log(Error)
       
}   

finally {

        if (stat1){
        console.log( num1, " divided by ", num2, " answer is = ", ans)
}}