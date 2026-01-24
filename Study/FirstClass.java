// Ques 1)

/*
 * import java.util.*;
 * 
 * public class FirstClass {
 * 
 * public static void main(String[] args) {
 * 
 * 
 * Scanner sc = new Scanner(System.in);
 * int n = sc.nextInt();
 * if(n>=0){
 * System.out.println("Positive Number");
 * }
 * else{
 * System.out.println("Negative number");
 * 
 * }
 * }
 * 
 * 
 * }
 */

// Ques 2)

/*
 * import java.util.*;
 * public class FirstClass {
 * public static void main(String[]args){
 * Scanner sc = new Scanner (System.in);
 * int n= sc.nextInt();
 * if(n%2==0){
 * System.out.println("Even Number");
 * }
 * else{
 * System.out.println("Odd Number");
 * }
 * }
 * }
 */

// Ques 3)

/* 
import java.util.*;
public class FirstClass{
  public static void main(String[]args){
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    int sum=0;
    for(int i=1; i<=n; i++){
      sum= sum+i;
    }
      System.out.println(sum);
    
  }
}
*/


// Ques 4)

 /*
 import java.util.*;
public class FirstClass{
 public static void main(String[]args){
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
   int  sum = 0;
   for(int i=0; i<=n; i++){
    sum = sum +i;
  
   }
   System.out.println(sum);


  }
 }
  */

 // Ques 5)

 /*import java.util.*;
 public class FirstClass{
  public void main(String[]args){
    Scanner sc = new Scanner(System.in);
    int n= sc.nextInt();
    if(n<=0&&n<10){
      System.out.println("Invalid Input");
    }else if(n>=10&&n<=20){
      int sum=10;
      for(int i =10; i<=20; i++){
        sum= sum+i;
      }System.out.println(sum);
      
      System.out.println("valid input");}
      else {
        System.out.println("Invalid Input");
      }
    
  }
 }*/

  /* public class FirstClass
{
  public static void main (String[]args)
  {
    int a = 5;
    int b = 10;

    int sum = 0;

    for (int i = a; i <= b; i++)
        sum = sum + i;
      System.out.println ("The sum is " + sum);
  }
} */
			/*
      import java.util.*;

   public class FirstClass{
public static void main(String args[]){
 
  int n = 4 ;
  int m =5;
  
  // outer loop 
for(int i=1; i<=n; i++)
{
  // inner loop
   for(int j=1; j<=m; j++)
  {
    // cell -- (i,j)
    if(i==1 || i==n || j==1 || j==m){
    
    System.out.print("*");
  }
  else{
    System.out.print(" ");

  }
}
  System.out.println();
}
}
  } */

/* import java.util.*;
 public class FirstClass{
  public static void main(String args[]){
    int n=4;
    // outer loop
    for(int i =1; i<=n; i++){
      // inner loop
      for(int j=1; j<=i; j++){
        System.out.print("*");
      }
      System.out.println();
    }
  }
}
  */

/*
import java.util.*;
public class FirstClass{
  public static void main(String args[]){
    int n =4;
    // outer loop 
    for(int i =n; i>=1; i--){
      // inner loop 
      for(int j=1; j<=i; j++){
        System.out.print("*");
      }
System.out.println();

    }
  }
}
  */

/*import java.util.*;
 public class FirstClass{
  public static void main(String args[]){
    int n=4;
    // outer loop
    for(int i =1; i<=n; i++){

      // spaces
      for(int j =1; j <= n-i; j++){
        System.out.print(" ");
      }
      // inner loop
      for(int j=1; j<=i; j++){
        System.out.print("*");
      }
      System.out.println();
    }
  }
}*/

/*
import java.util.*;
 public class FirstClass{
  public static void main(String args[]){
    int n=5;
    // outer loop
    for(int i =1; i<=n; i++){

      // inner loop
      for(int j=1; j<=i; j++){
        System.out.print(j+" ");
      }
      System.out.println();
    }
  }
}
  */


/* import java.util.*;
 public class FirstClass{
  public static void main(String args[]){
    int n=5;
    // outer loop
    for(int i =n; i>=1; i--){

      // inner loop
      for(int j=1; j<=i; j++){
        System.out.print(j+" ");
      }
      System.out.println();
    }
  }
}
  */

/*
import java.util.*;
 public class FirstClass{
  public static void main(String args[]){
    int n=5;
    // outer loop
    for(int i =1; i<=n; i++){

      // inner loop
      for(int j=1; j<=i; j++){
        System.out.print(j+" ");
      }
      System.out.println();
    }
  }
}*/


/* import java.util.*;
 public class FirstClass{
  public static void main(String args[]){
    int n=5;
    int number = 1;

    // outer loop
    for(int i =1; i<=n; i++){

      // inner loop
      for(int j=1; j<=i; j++){
        System.out.print(number+" ");
        number++;
      }
      System.out.println();
    }
  }
}
  */


import java.util.*;
 public class FirstClass{
  public static void main(String args[]){
    int n=5;
    // outer loop
    for(int i =1; i<=n; i++){

      // inner loop
      for(int j=1; j<=i; j++){
        int sum= i+j;
       if(sum%2==0){
        System.out.print("1 ");
       }
       else {
        System.out.print("0 ");
       }
      }
      System.out.println();
    }
  }
}