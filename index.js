//activity 1
a=10;
b=20;
c=30;
console.log("a=",a,"b=",b,"c=",c);
temp=a;
a=b;
b=temp;

temp=a;
a=c;
c=temp;
console.log("a=",a,"b=",b,"c=",c);

//activity 2
count=0;
marks=40;
 if(marks>=35)
{
    console.log("pass");
    count++;
}
console.log("Number of students who passed:", count);




for( i=-10;i<0;i++)
{
    
    console.log(i);
}

abes : for(a=0;a<5;a++){
    for(b=0;b<3;b++){
        console.log("Hello");
        continue abes;
    }
    console.log("Hi");
}

function calculate(){
  console.log("Inside java Function");
  return "Helloji";
}
console.log(calculate());


let cities=["Delhi","Noida","Gurgaon","Bangalore"];
console.log(cities);
cities.push("Kanpur");
console.log(cities);
for( c of cities){
    console.log(c);
}
console.log(typeof cities);

let employees = [
    { name: "anshiki",age: 21},
    { name: "avantika",age: 21},
    { name: "anshu",age: 22},
    { name: "lavanya",age: 19},
    { name: "sanvi",age: 18},
];
console.log(employees);