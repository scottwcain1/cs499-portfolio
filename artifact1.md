---
title: Artifact 1 — Software Engineering Enhancement
layout: default
---

# Artifact 1 — Software Engineering Enhancement

## Overview
This artifact represents my work in **Software Design and Engineering**. The original version was a C++ encryption utility that performed a basic XOR transformation on user data. While functional, the code was written in a flat, procedural style and lacked the structure, safety, and maintainability expected in professional software development. This enhancement demonstrates my ability to refactor legacy code, apply object‑oriented design principles, and implement secure, reliable error handling.

## Original Artifact
The original artifact can be found here:  
**[Link to original folder]**

The initial version included:
- A single procedural file  
- Hardcoded strings and keys  
- Assert‑based error handling  
- Stubbed file I/O functions that returned placeholder values  
- No modularity or separation of concerns  

## Enhanced Artifact
The enhanced version can be found here:  
**[Link to enhanced folder]**

The improved version includes:
- A full **Encryptor class** with encapsulated logic  
- Real file I/O for reading and writing encrypted data  
- Robust **try/catch exception handling**  
- Input validation and safer error messages  
- Cleaner structure and improved maintainability  

## Enhancement Summary
The goal of this enhancement was to transform a simple procedural script into a professional‑grade software component. I focused on improving:
- **Modularity** through object‑oriented design  
- **Security** by removing asserts and adding proper error handling  
- **Functionality** by implementing real file operations  
- **Maintainability** through cleaner structure and documentation  

## What I Improved

### **1. Procedural Code → Object‑Oriented Design**
**Weakness:**  
The original code stored all logic in the main function and a single helper function, making it difficult to extend or maintain.

**Fix:**  
I created an `Encryptor` class that encapsulates the encryption key, data, and all related operations. This improves modularity and aligns with industry‑standard design practices.

---

### **2. Assert Statements → Exception Handling**
**Weakness:**  
The program relied on `assert()` for validation. If something went wrong, the program crashed immediately with no explanation.

**Fix:**  
I replaced asserts with structured `try/catch` blocks and meaningful error messages. This allows the program to fail gracefully and guide the user toward fixing the issue.

---

### **3. Stubbed File Functions → Real File I/O**
**Weakness:**  
The original `read_file()` and `save_data_file()` functions returned hardcoded strings and did not interact with the file system.

**Fix:**  
I implemented full file reading and writing using standard C++ file streams. The program can now encrypt and decrypt real files, making it a functional utility rather than a demonstration script.

---

### **4. Hardcoded Values → Configurable Inputs**
**Weakness:**  
The original artifact used hardcoded strings and keys, limiting usability and flexibility.

**Fix:**  
I added support for user‑provided file paths and dynamic keys, making the tool more practical and secure.

---

## CS Program Outcomes Demonstrated

### **Outcome 1 — Software Engineering and Design**
Refactoring into an object‑oriented structure demonstrates my ability to design modular, maintainable software.

### **Outcome 4 — Security**
Replacing asserts with exception handling and removing hardcoded values improves the safety and reliability of the application.

### **Outcome 5 — Professional Communication**
Documenting the code, structuring the class, and presenting the enhancement clearly shows my ability to communicate technical decisions effectively.

## Professional Impact
This enhancement shows that I can take an existing piece of code, analyze its weaknesses, and transform it into a secure, maintainable, and professional‑quality software component. These are the same skills required in real‑world engineering environments, where legacy code must often be refactored to meet modern standards.
