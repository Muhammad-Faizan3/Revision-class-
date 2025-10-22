// let names = ["ali", "KhIzEr" , "musTaFa" , "mOIZ", "IrFaN"];
// let fullName = "";

// for (let i = 0; i <names.length; i++) {
//     let name = names[i];
//     let firstLetter = name.charAt(0).toUpperCase();
//     let rest = name.slice(1).toLowerCase();
//     fullName += firstLetter+ rest + " ";
// }
// console.log(fullName);

// let message = "this is stupid product. you guys are stupid";
// message = message.replace(/stupid/g, "****");
// console.log(message);

// let para = "a quick world war II brown fox jumps over the lazy dog.a quick world war II brown fox jumps over the lazy dog.a quick world war II brown fox jumps over the lazy dog.a quick world war II brown fox jumps over the lazy dog.a quick world war II brown fox jumps over the lazy dog.a quick world war II brown fox jumps over the lazy dog."
// let message = prompt("Enter your text");

// let textToReplaceWith = message;
// for (let i = 0; i < para.length; i++) {
//     let char = para.slice(i,i+12);
//     if (char === "world war II") {
//         para = para.slice(0,i) + textToReplaceWith + para.slice(i +12);
//     }  
//     console.log(para);    
// }
// let textToReplaceWith = "The sceond world war";
//  textToReplaceWith= para.replace(/world war II/g, "afzal dfghg")
// console.log(textToReplaceWith);

// let str = "alsafadfadfa asdf adafAS"

// for (let i = 0; i<str.length; i++) {
//     let chr = str[i];
//     if (chr >= "a" && chr <= "z") {
//         console.log("This is in lower case ", chr)        
//     }
//     else if (chr >= "A" && chr <= "Z") {
//         console.log("This is in upper case ", chr)        
//     }
//     else{
//         console.log("This is not an alphabat ", chr);
        
//     }
// }

// let password = "Faizan@123";
// let number = false;
// let upperPass = false

// for (let i = 0; i < password.length; i++) {
//     let char = password[i];
// if (char>= "A" && char <= "Z") {
//     upperPass = true;
// }
// if (char >= "0" && char <= "12") {
//     number = true;
// }
// }
// if (password.length>= 6 && upperPass && number) {
//  console.log("Password is valid");
// }
// else{
//     console.log("Password is not valid")
// }
