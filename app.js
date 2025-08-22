// Q1
// alert('Welcome');

// Q2
// alert('Error! Please enter a valid password.');

// Q3
// alert('Welcome to JS Land...\nHappy Coding');

// Q4
// console.log('Hello... I can run JS through my web browser console');

// Q5
// var username;

// Q6
// var myName = 'Asad';

// Q7
// var message = 'Hello World';
// alert(message);

// Q8
// var studentName = 'Kazuma Kiryu';
// var studentAge = '32';
// var studentCourse = 'Web Dev';

// Q9
// alert('pizza\npizz\npiz\npi\np');

// Q10
// var email = 'kaz@email.com';
// alert('My email is '+email);

// Q11
// document.write('Yeah! I can write HTML content through JavaScript');

// Q12
// var des = '▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬';
// alert(des);

// Q13
// var age = 21;
// alert('I am '+21+' years old.');

// Q14
// var timesVisited = 14;
// alert('You have visited this site '+timesVisited+' times');

// Q15
// var $name = 'John';
// var product = 'T-shirts';
// var quantity = 3;
// var message = $name+' ordered '+quantity+' '+product+' on XYZ Store.'
// document.write(message)

// Q16
// var num1 = 10;
// var num2 = 5;
// var add = num1+num2;
// var sub = num1-num2;
// var multi = num1*num2;
// var div = num1/num2;
// var mod = num1%num2;
// document.write('Sum of '+num1+' and '+num2+' is '+add);
// document.write('<br>Subtraction of '+num1+' and '+num2+' is '+sub);
// document.write('<br>Multiplication of '+num1+' and '+num2+' is '+multi);
// document.write('<br>Division of '+num1+' and '+num2+' is '+div);
// document.write('<br>Modulus of '+num1+' and '+num2+' is '+mod);

// Q17
// var ctemp = 25;
// var convertedCTemp = 77;
// var ftemp = 70;
// var convertedFTemp = 21.11;
// document.write(ctemp+'°C is '+convertedCTemp+'°F <br>');
// document.write(ftemp+'°F is '+convertedFTemp+'°C');

// Q18
// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = marksObtained/totalMarks*100;
// document.write('Total Marks: '+totalMarks);
// document.write('<br>Marks Obtained: '+marksObtained);
// document.write('<br>Percentage: '+percentage.toFixed(2)+'%');

// Q19
// var city = prompt('Enter your city name');
// if(city === 'karachi' || city === 'Karachi'){
//     alert('Welcome to city of lights');
// }else{
//     alert('Welcome');
// }

// Q20
// var gender = prompt('Male or Female?');
// if(gender === 'male' || gender === 'Male'){
//     alert('Good Morning Sir');
// }else if(gender === 'female' || gender === 'Female'){
//     alert("Good Morning Ma'am");
// }else{
//     alert('Invalid Response');
// }

// Q21
// var signal = prompt('Whats the color of traffic signal?');
// if(signal === 'red'){
//     alert('STOP')
// }else if(signal === 'yellow'){
//     alert('ready to move')
// }else if(signal === 'green'){
//     alert('GO!')
// }else{
//     alert('Invalid Response')
// }

// Q22
// var fuel = +prompt('Whats the fuel in your car? (write in liters)');
// if(fuel < 0.25){
//     alert('please refill the fuel in your car')
// }else{
//     alert('you have enough fuel.')
// }

// Q23
// var divisible = +prompt('Enter a num to check if its divisible by 3');
// if(divisible % 3 === 0){
//     alert('Divisible by 3')
// }else{
//     alert('Not Divisible by 3')
// }

// Q24
// var num = +prompt('Enter a num to check if its even or odd');
// if(num % 2 === 0){
//     alert('the num is even')
// }else{
//     alert('the num is odd')
// }

// Q25
// var num1 = +prompt('Write first number');
// var num2 = +prompt('Write second number');
// var operator = prompt('Write operator (+, -, *, / or %)');
// if(operator === '+'){
//     alert(num1+num2);
// }else if(operator === '-'){
//     alert(num1-num2);
// }else if(operator === '*'){
//     alert(num1*num2);
// }else if(operator === '/'){
//     alert(num1/num2);
// }else if(operator === '%'){
//     alert(num1%num2);
// }else{
//     alert('Invalid Response')
// }

// Q26
// var num1 = +prompt('Write first number');
// var num2 = +prompt('Write second number');
// var result = Math.max(num1,num2);
// alert(result)

// Q27
// var num = +prompt('Enter a num');
// if(num > 0){
//     alert('num is positive');
// }else if(num < 0){
//     alert('num is negative');
// }else if(num === 0){
//     alert('num is zero');
// }else{
//     alert('Invalid Response');
// }

// Q28
// var char = prompt('Write a letter to check if its vowel (lowercase)');
// if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
//     alert(true);
// }else{
//     alert(false);
// }

// Q29
// var correctPass = 'pass123';
// var userPass = prompt('Please enter your password');
// if(userPass === "" || userPass === null){
//     alert('Please enter your password');
// }else if(userPass===correctPass){
//     alert('Correct!');
// }else{
//     alert('Incorrect');
// }

// Q30
// var time = +prompt('Enter time in 24-hour format (e.g. 1900 for 7pm)');
// if(time >= 0 && time < 1200){
//     alert('Good morning!');
// }else if(time >= 1200 && time < 1700){
//     alert('Good afternoon!');
// }else if(time >= 1700 && time < 2100){
//     alert('Good evening!');
// }else if(time >= 2100 && time <= 2359){
//     alert('Good night!');
// }else{
//     alert('Invalid Response');
// }

// Q31
// var studentNames = [];

// Q32
// var studentNames2 = new Array();

// Q33
// var colors = ['Red','Blue','Green'];

// Q34
// var numbers = [1, 2, 3];

// Q35
// var boolean = [true, false];

// Q36
// var mixed = ['Red', 2, true];

// Q37
// var edu = ['SSC','HSC','BCS'];
// document.write(edu[0]+'<br>'+edu[1]+'<br>'+edu[2]);

// Q38
// var colors = ['red','blue','green'];
// alert(colors)
// var add = prompt('What color do you want to add in the beginning?');
// colors.unshift(add);
// alert(colors)
// add = prompt('What color do you want to add at the end?');
// colors.push(add);
// alert(colors)
// add = prompt('Add one more color in the beginning');
// colors.unshift(add);
// add = prompt('Another one');
// colors.unshift(add);
// alert(colors)
// colors.shift();
// alert(colors)
// colors.pop();
// alert(colors)
// var index = +prompt('At which index do you want to add the new color?');
// var newColor = prompt('Color name?');
// colors[index] = newColor;
// alert(colors);
// index = +prompt('At which index do you want to delete colors?');
// var count = +prompt('How many colors do you want to delete?');
// colors.splice(index, count);
// alert(colors);

// Q39
// var scores = [320, 230, 480, 120];
// document.write('Scores of students: '+scores+'<br>');
// scores.sort();
// document.write('Ordered scores of students: '+scores);

// Q40
// var cities = ['Karachi','Islamabad','Lahore','Faisalabad','Multan'];
// var selectedCities = cities.slice(0,3);
// document.write(cities);
// document.write('<br>'+selectedCities);

// Q41
// var arr = ['This',' is ',' my ',' cat'];
// var result = arr.join('');
// document.write(result);

// Q42
// var manufacturers = ['Apple', 'Samsung', 'Motorola', 'Nokia', 'Sony', 'Haier'];
// document.write('<select>');
// document.write('<option>'+manufacturers[0]+'</option>');
// document.write('<option>'+manufacturers[1]+'</option>');
// document.write('<option>'+manufacturers[2]+'</option>');
// document.write('<option>'+manufacturers[3]+'</option>');
// document.write('<option>'+manufacturers[4]+'</option>');
// document.write('<option>'+manufacturers[5]+'</option>');
// document.write('</select>');

// Q43
// var arr = [[],[],[]];

// Q44
// var arr = [[0,1,2,3],[1,0,1,2],[2,1,0,1]];
// document.write(arr[0][0],arr[0][1],arr[0][2],arr[0][3],'<br>');
// document.write(arr[1][0],arr[1][1],arr[1][2],arr[1][3],'<br>');
// document.write(arr[2][0],arr[2][1],arr[2][2],arr[2][3]);

// Q45
// for(i=1;i<=10;i++){
//     console.log(i);
// }

// Q46
// var tableNumber = +prompt('Enter a table number');
// var tableLength = +prompt('Enter table length');
// for(i = 1;i<=tableLength;i++){
//     console.log(tableNumber+" x "+i+" = "+(tableNumber*i))
// }

// Q47
// var fruits = ['apple','banana','mango','orange','strawberry'];
// for(i=0;i<fruits.length;i++){
//     console.log(fruits[i]);
// }
// for(i=0;i<fruits.length;i++){
//     console.log('Element at index '+i+' is '+fruits[i]);
// }

// Q48
// counting
// for(i=1;i<=15;i++){
//     document.write(i+', ');
// }
// document.write('<br>');

// reverse
// for(i=15;i>=1;i--){
//     document.write(i+', ');
// }
// document.write('<br>');

// even
// for(i=0;i<=20;i+=2){
//     document.write(i+', ');
// }
// document.write('<br>');

// odd
// for(i=1;i<=19;i+=2){
//     document.write(i+', ');
// }
// document.write('<br>');

// series
// for(i=2;i<=20;i+=2){
//     document.write(i+'k, ');
// }

// Q49
// var bakery = ['cake','apple pie','cookie','chips','patties'];
// var search = prompt('What do you want to order?')
// var found = false;
// for(i=0;i<bakery.length;i++){
//     if(bakery[i]===search){
//         found = true;
//         break
//     }
// }
// if(found){
//     document.write(search+' is <b>available</b> at index '+i+' in our bakery')
// }else{
//     document.write('Sorry, '+search+' is not available in our bakery.')
// }

// Q50
// var a = [24, 53, 78, 91, 12];
// var max = a[0];
// for(i=1;i<a.length;i++){
//     if(a[i]>max){
//         max = a[i];
//     }
// }
// console.log("The largest number is "+max);

// Q51
// var a = [24, 53, 78, 91, 12];
// var min = a[0];
// for(i=1;i<a.length;i++){
//     if(a[i]<min){
//         min = a[i];
//     }
// }
// console.log("The smallest number is "+min);

// Q52
// for(i=5;i<=100;i+=5){
//     document.write(i+', ');
// }