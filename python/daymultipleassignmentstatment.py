#working with multiple assignment statements
a, b, c = 5, 10, 15
print(a)  # Output: 5
print(b)  # Output: 10
print(c)  # Output: 15

# using formating strings to print the values of a, b, and c
print(f"a: {a}, b: {b}, c: {c}")  # Output: a: 5, b: 10, c: 15  

#using multiple assignment statements with for loops
for x, y in [(1, 2), (3, 4), (5, 6)]:
    print(f"x: {x}, y: {y}")    
    