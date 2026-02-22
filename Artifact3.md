---
title: Artifact 3 — Security Enhancement (Animal Shelter CRUD Module)
layout: default
---

# Artifact 3 — Security Enhancement (Animal Shelter CRUD Module)

## Overview
This artifact represents my work in **Security**, focusing on improving the safety, reliability, and integrity of a Python-based CRUD module used to interact with a MongoDB database. The original artifact was created in CS‑340 and provided basic create, read, update, and delete operations for the AAC animal shelter dataset. While functional, it lacked secure authentication handling, input validation, and defensive programming practices.

The enhanced version demonstrates my ability to apply secure coding principles, improve data handling, and strengthen the overall robustness of the system.

## Original Artifact
[Original animal_shelter.py](https://github.com/scottwcain1/cs499-portfolio/tree/main/artifact3_security/original)

## Enhanced Artifact
[Enhanced animal_shelter_enchanced.py](https://github.com/scottwcain1/cs499-portfolio/tree/main/artifact3_security/enhanced)

## Enhancement Summary
The goal of this enhancement was to transform the original CRUD module into a more secure and reliable component. The original version used hardcoded credentials, lacked input validation, and did not properly handle exceptions. These weaknesses could lead to security vulnerabilities, data corruption, or system crashes.

The enhanced version introduces:
- **Secure authentication handling** using encoded credentials  
- **Input validation** to prevent malformed queries  
- **Exception handling** to avoid crashes and provide meaningful error messages  
- **Improved CRUD logic** with safer update and delete operations  
- **Cleaner structure and maintainable code**  
- **Support for sorted queries** to improve data retrieval flexibility  

These changes align with secure software development practices and demonstrate my ability to strengthen existing systems.

## What I Improved

### 1. Hardcoded Credentials → Secure Credential Handling
**Weakness:**  
The original module used hardcoded username and password values, which is a major security risk.

**Fix:**  
The enhanced version accepts credentials as parameters and safely encodes them using `urllib.parse.quote_plus()`. This prevents injection issues and removes sensitive data from the source code.

---

### 2. No Input Validation → Safe, Validated Operations
**Weakness:**  
The original CRUD methods accepted any input, including empty or malformed queries.

**Fix:**  
I added validation checks to ensure that:
- `create()` only inserts valid data  
- `update()` requires both a query and new values  
- `delete()` requires a valid query  
- `read()` handles empty or custom queries safely  

This prevents accidental data corruption and improves reliability.

---

### 3. No Error Handling → Structured Exception Management
**Weakness:**  
The original code relied on implicit behavior and lacked error handling, which could cause crashes.

**Fix:**  
I added explicit exceptions with clear messages, allowing the application to fail gracefully and making debugging easier.

---

### 4. Limited Functionality → Enhanced Query Support
**Weakness:**  
The original `read()` method returned unsorted results and lacked flexibility.

**Fix:**  
I added support for sorted queries, allowing users to specify sorting fields and directions. This improves usability and aligns with real-world data retrieval needs.

---

### 5. Unstructured Code → Cleaner, Maintainable Design
**Weakness:**  
The original file was functional but not organized for long-term maintenance.

**Fix:**  
I improved formatting, naming, and structure to make the module easier to understand and extend.

---

## Skills Demonstrated

### Secure Coding Practices
This enhancement demonstrates my ability to identify and mitigate security risks, including credential exposure, unsafe input handling, and missing validation.

### Software Engineering & Maintainability
By restructuring the code and adding clear validation and error handling, I improved the maintainability and reliability of the module.

### Database Interaction & CRUD Logic
The enhanced version shows my understanding of MongoDB operations, safe update/delete patterns, and efficient data retrieval.

### Defensive Programming
The improved module anticipates invalid input, handles errors gracefully, and ensures consistent behavior — all key aspects of secure, professional software development.

## Professional Impact
This enhancement demonstrates my ability to take an existing system and significantly improve its security posture, reliability, and maintainability. These skills are essential in real-world engineering environments, where protecting data and ensuring system stability are top priorities.
