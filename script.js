// Question-1 Age 18 + or not !!

let age = Number(prompt("Enter Your age :-"))
if(age < 18)
{
    alert("You Are Not Eligble !!!")
}
else
{
    alert("YES ! ,, You Are A Eligble !!")
}


// Question-2 Student score pass or fail

let score = Number(prompt("Enter Your Score :- "))

if (score < 34)
{
    alert("SORRY !! YOU ARE A FAIL PLEASE TRY AGAIN ")
}
else
{
    alert("CONGRATULATION YOU ARE A PASS ")
}


// Question-3 

let pr = Number(prompt("Enetr your percentage :-"))

if (pr > 90)
{
    alert("WOW YOU GET A GRADE A ")
}
else if ( pr > 75)
{
    alert("GOOD YOU GET A GRADE B")
}
else if ( pr > 59)
{
    alert("HMM YOU GET A GRADE C YOU INCRASE YOUR STUDY TIME ")
}
else if ( pr > 33)
{
    alert(" YOU GET A GRADE D YOU NEED A EXTRA STUDY TIME IN SCHOOL")
}
else 
{
    alert(" SORRY YOU ARE A FAIL !!!")
}


// Question - 4 THREE NUMBER FIND THE LARGEST 

let num1 = Number(prompt("Enter the num 1 :-"))
let num2 = Number(prompt("Enter the num 2 :-"))
let num3 = Number(prompt("Enter the num 3 :-"))

if ( num1 > num2)
{
    if (num1 > num3)
    {
        alert(" NUM 1 IS THE LARGEST ")
    }
}
else if ( num2 > num3)
{
    alert(" NUM 2 IS THE LARGEST")
}
else
{
    alert("NUM 3 IS THE LARGEST ")
}


// Question - 5 Ask THE LEAP YEAR CONDITION 

let year = Number(prompt("Enter a year:"));

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) 
{
    alert(`${year} is a Leap Year.`)
} else {
    alert(`${year} is Not a Leap Year.`)
}


// Question - 6 3 Number postivie zero or nagitive

let number = Number(prompt("Enter any number:"));

if (number > 0) 
{
    alert("The number is Positive.")
} else if (number < 0) 
{
    alert("The number is Negative.")
} else {
    alert("The number is Zero.")
}


// Question - 7 even or odd

let check = Number(prompt("Enter a Number :-"))
if (check % 2 == 0)
{
    alert(" YES A THIS IS A EVEN NUMBER ")
}
else
{
    alert("NO THIS IS ODD NUMBER ")
}


// Question - 8 Usernae or password

let username = prompt("Enter username:")
let password = prompt("Enter password:")

if (username === "admin" && password === "1234") 
{
  alert("Login Successful");
} else {
  alert("Login Failed");
}


// Question - 9 Traingle 

let a = Number(prompt("Enter side a:"))
let b = Number(prompt("Enter side b:"))
let c = Number(prompt("Enter side c:"))

if (a + b > c && a + c > b && b + c > a) 
{
  alert("The triangle is valid.");
} else 
{
  alert("The triangle is NOT valid.");
}


// Question - 10 day wise 

let dayNumber = Number(prompt("Enter a number (1–7):"));


if (dayNumber === 1) 
{
  alert("Monday");
} else if (dayNumber === 2) 
{
  alert("Tuesday");
} else if (dayNumber === 3) 
{
  alert("Wednesday");
} else if (dayNumber === 4) 
{
  alert("Thursday");
} else if (dayNumber === 5) 
{
  alert("Friday");
} else if (dayNumber === 6) 
{
  alert("Saturday");
} else if (dayNumber === 7) 
{
  alert("Sunday");
} else 
{
  alert("Invalid");
}
