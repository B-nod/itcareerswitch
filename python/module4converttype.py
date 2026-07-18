# convert type in python is the process of changing the data type of a variable or value from one type to another. Python provides built-in functions to perform type conversion, allowing you to convert between different data types as needed. Here are some common type conversions in Python:

#1. Converting to Integer (int)
# You can convert a float or string to an integer using the int() function.
float_value = 3.14
int_value = int(float_value)  # Converts float to int (truncates decimal part)
print(int_value)  # Output: 3 

2
# Converting to Float (float)
# You can convert an integer or string to a float using the float() function.
int_value = 10
float_value = float(int_value)  # Converts int to float         
print(float_value)  # Output: 10.0  

#3. Converting to String (str)
# You can convert an integer, float, or other data types to a string using the str() function.
int_value = 42  
str_value = str(int_value)  # Converts int to string
print(str_value)  # Output: "42"    

#4. Converting to Boolean (bool)
# You can convert an integer, float, or string to a boolean using the bool() function.
int_value = 0
bool_value = bool(int_value)  # Converts int to bool (0 is False, non-zero is True)
print(bool_value)  # Output: False  

#5. Converting to List (list)
# You can convert a string or other iterable to a list using the list() function.
string_value = "Hello"
list_value = list(string_value)  # Converts string to list of characters
print(list_value)  # Output: ['H', 'e', 'l', 'l', 'o']

#6. Converting to Tuple (tuple)
# You can convert a list or other iterable to a tuple using the tuple() function.
list_value = [1, 2, 3]
tuple_value = tuple(list_value)  # Converts list to tuple
print(tuple_value)  # Output: (1, 2, 3)

#7. Converting to Set (set)
# You can convert a list or other iterable to a set using the set() function.
list_value = [1, 2, 2, 3, 4]
set_value = set(list_value)  # Converts list to set (removes duplicates)
print(set_value)  # Output: {1, 2, 3, 4

#8. Converting to Dictionary (dict)
# You can convert a list of tuples or other iterable to a dictionary using the dict() function.
list_of_tuples = [("a", 1), ("b", 2), ("    c", 3)]
dict_value = dict(list_of_tuples)  # Converts list of tuples to dictionary
print(dict_value)  # Output: {'a': 1, 'b': 2, 'c': 3}

#9. Converting to Complex (complex)
# You can convert a float or integer to a complex number using the complex() function.
real_value = 2.5
imaginary_value = 3.5
complex_value = complex(real_value, imaginary_value)  # Converts to complex number
print(complex_value)  # Output: (2.5+3.5j)

