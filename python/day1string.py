# string in python is a sequence of characters enclosed in single quotes, double quotes, or triple quotes. Strings are used to represent text data in Python. You can create a string by assigning it to a variable, and you can perform various operations on strings, such as concatenation, slicing, and formatting.

# Example usage of strings in Python:
#1. Creating a string
greeting = "Hello, World!"  # String
print(greeting)
print(type(greeting))  # Output: <class 'str'>  


#2. String concatenation
first_name = "John"
last_name = "Doe"
full_name = first_name + " " + last_name  # Concatenation
print(full_name)  # Output: John Doe
print(type(full_name))  # Output: <class 'str'> 

title = "Python Programming"
language = "is fun!"
sentence = title + " " + language  # Concatenation
print(sentence)  # Output: Python Programming is fun!  

#3. String slicing
text = "Python Programming"
print(text[0:6])  # Output: Python (slicing from index 0 to 5)
print(text[7:18])  # Output: Programming (slicing from index 7 to 17)
print(text[-11:])  # Output: Programming (slicing from index -11 to the end)
print(text[:6])  # Output: Python (slicing from the start to index 5)
print(text[::2])  # Output: Pto rgamn (slicing with a step of 2)        

#4. String formatting
name = "Alice"
age = 30
# Using f-string formatting (Python 3.6+)
formatted_string = f"My name is {name} and I am {age} years old."
print(formatted_string)  # Output: My name is Alice and I am 30 years old.

# Using str.format() method
formatted_string2 = "My name is {} and I am {} years old.".format(name, age)
print(formatted_string2)  # Output: My name is Alice and I am 30 years old.         
 #5. String methods
text = "hello, world!"
print(text.upper())  # Output: HELLO, WORLD! (converts to uppercase)
print(text.lower())  # Output: hello, world! (converts to lowercase)
print(text.capitalize())  # Output: Hello, world! (capitalizes the first letter)   

#6. String length
text = "Python"
print(len(text))  # Output: 6 (returns the length of the string)    
#7. String membership
text = "Python Programming"
print("Python" in text)  # Output: True (checks if "Python" is in the string)
print("Java" not in text)  # Output: True (checks if "Java" is not in the string)

#8. String stripping
text = "   Hello, World!   "
print(text.strip())  # Output: Hello, World! (removes leading and trailing whitespace)  

#9. String replacement
text = "I love Python programming."
new_text = text.replace("Python", "Java")  # Replaces "Python" with "Java"
print(new_text)  # Output: I love Java programming.     

#10. String splitting
text = "Python,Java,C++,JavaScript"
languages = text.split(",")  # Splits the string into a list using comma as the delimiter
print(languages)  # Output: ['Python', 'Java', 'C++', 'JavaScript'] 
#11. String joining
words = ["Python", "is", "awesome"]
sentence = " ".join(words)  # Joins the list of words into a single string
print(sentence)  # Output: Python is awesome    
#12. String indexing
text = "Python"
print(text[0])  # Output: P (first character)
print(text[1])  # Output: y (second character)
print(text[-1])  # Output: n (last character)  
#13. String repetition
text = "Hello! "
repeated_text = text * 3  # Repeats the string 3 times
print(repeated_text)  # Output: Hello! Hello! Hello!    
