# Reading files in Python

# This example shows how to open a text file and read its contents.
# Save a file named 'sample.txt' in the same folder as this script.

file_path = "sample.txt"

try:
    # Open the file for reading with UTF-8 encoding.
    with open(file_path, "r", encoding="utf-8") as file:
        content = file.read()

    print("File content:")
    print(content)

    # Show how many characters were read.
    print()
    print(f"Read {len(content)} characters from '{file_path}'.")

except FileNotFoundError:
    print(f"Error: The file '{file_path}' was not found.")
except UnicodeDecodeError:
    print(f"Error: Could not decode '{file_path}'. Make sure it is a text file.")

print("Reading files")


a = open("demo.txt", "r")
print(a.read())

