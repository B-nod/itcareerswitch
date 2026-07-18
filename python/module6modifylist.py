#list methods in python are built-in functions that allow you to perform various operations on lists. These methods provide a convenient way to manipulate and modify lists without having to write custom code. Here are some commonly used list methods in Python:
#
#1. append(): Adds an item to the end of the list.
fruits = ["apple", "banana", "cherry"]      
fruits.append("orange")  # Appends "orange" to the list
print(fruits)  # Output: ['apple', 'banana', 'cherry', 'orange']

#2. extend(): Adds all items from another list (or any iterable) to the end of the list.
numbers = [1, 2, 3]
more_numbers = [4, 5, 6]
numbers.extend(more_numbers)  # Extends the list with more_numbers
print(numbers)  # Output: [1, 2, 3, 4, 5, 6]

#3. insert(): Inserts an item at a specified index in the list.
fruits = ["apple", "banana", "cherry"]
fruits.insert(1, "orange")  # Inserts "orange" at index 1
print(fruits)  # Output: ['apple', 'orange', 'banana', 'cherry']

#4. remove(): Removes the first occurrence of a specified item from the list.
fruits = ["apple", "banana", "cherry", "banana"]
fruits.remove("banana")  # Removes the first occurrence of "banana"
print(fruits)  # Output: ['apple', 'cherry', 'banana']  

#5. pop(): Removes and returns the item at a specified index (or the last item if no index is provided).
fruits = ["apple", "banana", "cherry"]
removed_item = fruits.pop(1)  # Removes and returns the item at index 1
print(removed_item)  # Output: banana
print(fruits)  # Output: ['apple', 'cherry']    

#6. clear(): Removes all items from the list, making it empty.
fruits = ["apple", "banana", "cherry"]
fruits.clear()  # Clears the list       

print(fruits)  # Output: [] (empty list)

#7. index(): Returns the index of the first occurrence of a specified item in the list.
fruits = ["apple", "banana", "cherry"]
index_of_banana = fruits.index("banana")  # Gets the index of "banana"
print(index_of_banana)  # Output: 1 

#8. count(): Returns the number of occurrences of a specified item in the list.
fruits = ["apple", "banana", "cherry", "banana"]
count_of_banana = fruits.count("banana")  # Counts occurrences of "banana"
print(count_of_banana)  # Output: 2

#9. sort(): Sorts the items of the list in ascending order (or descending order if specified).
numbers = [3, 1, 4, 2, 5]
numbers.sort()  # Sorts the list in ascending order
print(numbers)  # Output: [1, 2, 3, 4, 5]
numbers.sort(reverse=True)  # Sorts the list in descending order
print(numbers)  # Output: [5, 4, 3, 2, 1]   

#10. reverse(): Reverses the order of the items in the list.
fruits = ["apple", "banana", "cherry"]
fruits.reverse()  # Reverses the order of the list
print(fruits)  # Output: ['cherry', 'banana', 'apple']  

#11. copy(): Returns a shallow copy of the list.
fruits = ["apple", "banana", "cherry"]
fruits_copy = fruits.copy()  # Creates a shallow copy of the list
print(fruits_copy)  # Output: ['apple', 'banana', 'cherry'] 

#12. len(): Returns the number of items in the list.
fruits = ["apple", "banana", "cherry"]
length_of_fruits = len(fruits)  # Gets the length of the list
print(length_of_fruits)  # Output: 3

#13. del: Deletes an item at a specified index or the entire list.
fruits = ["apple", "banana", "cherry"]
del fruits[1]  # Deletes the item at index 1 ("banana")
print(fruits)  # Output: ['apple', 'cherry']

#14. slicing: Returns a new list that is a subset of the original list, based on specified start and end indices.
fruits = ["apple", "banana", "cherry", "date", "elderberry"]
sliced_fruits = fruits[1:4]  # Slices the list from index 1 to 3 (end index is exclusive)
print(sliced_fruits)  # Output: ['banana', 'cherry', 'date']

#15. list comprehension: A concise way to create lists based on existing lists or iterables, using a single line of code.
numbers = [1, 2, 3, 4, 5]
squared_numbers = [x**2 for x in numbers]  # Creates a new list with the squares of the numbers
print(squared_numbers)  # Output: [1, 4, 9, 16, 25]

#16. any(): Returns True if any element of the list is true. If the list is empty, returns False.
bool_list = [False, False, True]
result_any = any(bool_list)  # Checks if any element is True
print(result_any)  # Output: True

#17. all(): Returns True if all elements of the list are true (or if the list is empty).
bool_list = [True, True, True]
result_all = all(bool_list)  # Checks if all elements are True
print(result_all)  # Output: True   
