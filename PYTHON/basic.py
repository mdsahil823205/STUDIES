name="sahil"
age=20
print(name,age)
num1=10
num2=20
print(num1+num2)
age=18

# if else in python
if(age>18):
    print("you are eligible")
else:
    print("you are not")


# if elif else
a=5
if(a==10):
    print("its a number 10")
elif(a==5):
    print("its a number 5")
else:
    print("its not a number 5 and 10 ")

# i=int(input("enter a num ber you want to iterate a loop"))
# loop in pyhton

for i in range(0,5,3):
    print(i)

def Greet(a,b,c):
    return ("this is add for a,b,c=",a+b+c)
print(Greet(10,20,30))


def Sum(n):
    sum=n*(n+1)
    half=sum/2
    return int(half)

sums=Sum(5)
print( int(sums))


# array and link list

arr=[1,2,3,4,40,30,5]
print(type(arr))
arr.append(20)
print(arr)
arr.remove(3)
print(arr)
arr.sort()
print(arr)
new=arr.copy()
print(new)
arr.clear()
print(arr)
print(new)
