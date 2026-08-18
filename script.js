//Learning For Loop
// for(i=0;i<=5;i++){
//     console.log(i);
// }
//Leaning While Loop
// let i =0;
// while(i<=10){
//     console.log(i)
//     i++;
// }
// //learning Do While Loop
// let i = 0;
// do{
//     console.log(i)
//     i++
// }while(i<=19)
//Loop to print odd number between 10 to 50
// for(i=10; i<=50; i++){
//     if( i % 2 !==0){
// console.log(i)
//     }

//     }
//Loop to print multiplication table from 2 to 12

// for(let table = 2; table<=20; table++){
//     console.log("Table of 2" + table)
//     for(let i =1; i <=12; i++){
//         console.log(table +"x" + i + "=" + (table * i));
//     }
//     console.log("-----------")
// }
// Loop to print out only the odd numbers of the 2 times multiplication table fron 2 to 20
// for(i = 2; i <= 20; i++){
//     for(x =1; x <= 12; x++){
//         let y = i * x;
//         if(y % 2 !==0){
//             console.log(i + "x" + x + "="+ y)
//         }
//     }
// // }
// // Program for general formula
// let a =parseInt(prompt("Enter the value of a"))
// let b = parseInt(prompt("Enter the value of b"))
// let c = parseInt(prompt("Enter the value of c"))
// let D = (b *b) - (4 * a * c)
// let X1 =(-b + Math.sqrt(D)) / (2 * a);
// let X2 =(-b - Math.sqrt(D)) / (2 *a);
// console.log("First of X =" + X1);
// console.log("First of X =" + X2);
// //Area of a Trapezium
// let x =parseInt(prompt("Enter the value of x"))
// let y = parseInt(prompt("Enter the value of y"))
// let h = parseInt(prompt("Enter the value h"))
// let w = x + y
// let Area = 0.5 * w * h
// console.log("Area of Trapezium =" + Area);
//Area of a cirlce
// function CircleRadius(r){
//     console.log(Math.PI * r*r);
// }
// CircleRadius(7)
let CircleRadius =(r) =>{
    console.log(Math.PI * r * r);
    
} 
CircleRadius(14);