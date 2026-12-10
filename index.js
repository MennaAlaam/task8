    // variables
// let can be changed
// const cannot be reassigned
// var used to declare variables
        // data type
// string  
// numders
// Boolean
// null
// undefined
        // typeof
let name="menna";
console.log(typeof name);
let a=10;
let b=20;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a**b);
console.log(a/b);
console.log(a%b);
            //    INCREMENT AND DECREMENT OPERATORS
console.log(a++);
console.log(b--);
console.log(++a);
console.log(--b);
console.log(--a + ++b);
console.log(a++ + b++);
        // assignments operators 
let c=30;
c+=10;
console.log(c);
c-=10;
console.log(c);
c*=10;
console.log(c);
c/=10;
console.log(c);
c%=10;
console.log(c);
            //  comparison operators   
console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a<=b);
// ==  equal to operator
// بيقارن القيمه بس مش النوع
console.log(5 == "5");
// ===  strictly equal to operator
// بيقارن القيمه والنوع مع بعض
console.log(5 === "5");

var grade= prompt("Enter your grade: ");
if(grade>=90){
    document.write("You got an A");
}
else if(grade>=80){
    document.write("You got a B");
}
else if(grade>=70){
    document.write("You got a C");
}
else if(grade>=60){
    document.write("You got a D");
}
else{
    document.write("You got an F");
}

    // loop statement
    let num= Number(prompt("enter a Numder"));
for(let i =1; i<=10 ;i++){
      document.write(num + "x" +i+ "=" + (num*i) +"<br>");
}
let sum=0; 
for( let i=1; i<=100;i++){
    sum=sum+i;
}
document.write(sum +"<br>");

for(let i=1;i<=100;i++){
    if(i % 3 === 0 &&  i % 5 === 0){
        document.writeln("fizzBuzz<b=43 6>")
    }
    else if(i % 3 === 0){
    document.write("fizz<br>");
    }
    else if(i % 5 === 0){
        document.write("buzz<br>");
    }
    else{
        document.write(i + "<br>");
    }
}