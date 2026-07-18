#operator in python are special symbols that perform operations on variables and values. Python supports a wide range of operators, which can be categorized into several types:
#1. Arithmetic Operators: Used for performing mathematical operations.
a = 10
b = 3
print(a + b)  # Addition: Output: 13
print(a - b)  # Subtraction: Output: 7
print(a * b)  # Multiplication: Output: 30
print(a / b)  # Division: Output: 3.333333333333333
print(a // b)  # Floor Division: Output: 3
print(a % b)  # Modulus: Output: 1
print(a ** b)  # Exponentiation: Output: 1000
#2. Comparison Operators: Used for comparing values.
x = 5
y = 10
print(x == y)  # Equal to: Output: False
print(x != y)  # Not equal to: Output: True
print(x > y)  # Greater than: Output: False
print(x < y)  # Less than: Output: True
print(x >= y)  # Greater than or equal to: Output: False
print(x <= y)  # Less than or equal to: Output: True
#3. Logical Operators: Used for combining conditional statements.
p = True
q = False
print(p and q)  # Logical AND: Output: False
print(p or q)  # Logical OR: Output: True
print(not p)  # Logical NOT: Output: False
#4. Assignment Operators: Used for assigning values to variables.
num = 10
num += 5  # Equivalent to num = num + 5
print(num)  # Output: 15
num -= 3  # Equivalent to num = num - 3
print(num)  # Output: 12
num *= 2  # Equivalent to num = num * 2
print(num)  # Output: 24
num /= 4  # Equivalent to num = num / 4
print(num)  # Output: 6.0
num %= 5  # Equivalent to num = num % 5
print(num)  # Output: 1.0       

#5. Bitwise Operators: Used for performing bit-level operations.
m = 5  # Binary: 0101
n = 3  # Binary: 0011
print(m & n)  # Bitwise AND: Output: 1 (Binary: 0001)
print(m | n)  # Bitwise OR: Output: 7 (Binary: 0111)
print(m ^ n)  # Bitwise XOR: Output: 6 (Binary: 0110)
print(~m)  # Bitwise NOT: Output: -6 (Binary: 1010, two's complement representation)
print(m << 1)  # Left Shift: Output: 10 (Binary: 1010)
print(m >> 1)  # Right Shift: Output: 2 (Binary: 0010)      

#6. Membership Operators: Used to test if a value is present in a sequence (like a list, tuple, or string).
fruits = ["apple", "banana", "cherry"]
print("banana" in fruits)  # Output: True
print("grape" not in fruits)  # Output: True    

#7. Identity Operators: Used to compare the memory locations of two objects.
a = [1, 2, 3]
b = [1, 2, 3]
print(a is b)  # Output: False (different memory locations)
c = a
print(a is c)  # Output: True (same memory location)    
