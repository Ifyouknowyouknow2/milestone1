let response=fetch("https://jsonplaceholder.typicode.com/posts");
console.log(response);
response
.then((res)=>res.json())
.then((data)=>{
    data.forEach((element) => {
        console.log(element.title);
    });  
    
})
.catch((error)=>{
    console.error("Error:", error);
});