function reverseString(str) {
    // Base case: string has 0 or 1 character, just return it
    if (str.length <= 1) {
        return str;
    }

    // Recursive case using template literals
    return `${str[str.length - 1]}${reverseString(str.slice(0, -1))}`;
}

// Test the function
console.log(reverseString("hello"));      // "olleh"
console.log(reverseString("recursion"));  // "noisrucer"
console.log(reverseString("a"));          // "a"
console.log(reverseString(""));           // ""
