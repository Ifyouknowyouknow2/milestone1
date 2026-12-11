/*
1. Start
2.  Input a no;
3. initialize a count variable with 0
4. while modulus of the no is not equal to 0
5. increment count with 1
6. divide the no by 10
7. repeat step 4 to 6 until the no is greater than 0
8. print the count
9. end
*/

a=12345;
count =0;
while(a%10!=0)
{
    count++;
    a=parseInt(a/10);
}
console.log(count);


/*
1. Start
2.  Input a no;
3. iniialize sum =0;
4. initialize rev =0;
5. while modulus of the no is not equal to 0
6. add the modulus to sum
7. multiply rev with 10 and add the modulus to rev
8. divide the no by 10
9. repeat step 5 to 8 until the no is greater than 0
10. print the sum
11. print the reverse
12. end
*/
 

a=12345;
sum=0;
rev=0;
while(a%10!=0)
{
    sum+=a%10;
    rev=rev*10+a%10;
    a=parseInt(a/10);
    
}
console.log(sum);
console.log(rev);


/* 2(l+b)=12*(8/60)
l+b=0.8
l/b=3/2
2l=3b
l=1.5b

*/
 
 