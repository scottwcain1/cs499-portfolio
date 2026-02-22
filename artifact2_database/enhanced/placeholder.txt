/*============================================================================
 Name        : Scott_M3_Enh.cpp
 Author      : Scott Cain
 Description : Enhanced Hash Table Project (Milestone Three)
 Enhancements: Improved hash function, alphabetical sorting, input validation,
               and added comments explaining algorithmic complexity.
============================================================================*/

#include <iostream>
#include <fstream>
#include <vector>
#include <sstream>
#include <algorithm>
#include <string>
#include <climits>

using namespace std;

// Structure to hold course information
struct Course {
    string courseNumber;
    string courseTitle;
    vector<string> prerequisites;
};

// Node structure for chaining in the hash table
struct Node {
    Course course;
    unsigned int key;
    Node* next;

    Node() : key(UINT_MAX), next(nullptr) {}
    Node(Course aCourse) : Node() { course = aCourse; }
    Node(Course aCourse, unsigned int aKey) : Node(aCourse) { key = aKey; }
};

// Hash table class
class HashTable {
private:
    vector<Node> nodes;
    unsigned int tableSize;

    // Improved hash function using polynomial rolling hash
    // Time Complexity: O(n) where n = length of key
    unsigned int hash(string key) {
        unsigned int hashValue = 0;
        unsigned int prime = 31;

        for (char ch : key) {
            hashValue = (hashValue * prime + ch) % tableSize;
        }
        return hashValue;
    }

public:
    HashTable();
    HashTable(unsigned int size);
    virtual ~HashTable();
    void Insert(Course course);
    void PrintAll(); // Enhanced with alphabetical sorting
    void Remove(string courseNumber);
    Course Search(string courseNumber);
    size_t Size();
};

HashTable::HashTable() {
    tableSize = 179;
    nodes.resize(tableSize);
}

HashTable::HashTable(unsigned int size) {
    tableSize = size;
    nodes.resize(tableSize);
}

// Destructor to clean up chained nodes
HashTable::~HashTable() {
    for (auto& node : nodes) {
        Node* entry = node.next;
        while (entry != nullptr) {
            Node* prev = entry;
            entry = entry->next;
            delete prev;
        }
    }
}

// Insert a course into the hash table
// Average Time Complexity: O(1), Worst Case: O(n) due to chaining
void HashTable::Insert(Course course) {
    unsigned int key = hash(course.courseNumber);
    Node* prev = nullptr;
    Node* entry = &nodes.at(key);

    while (entry != nullptr && entry->key != UINT_MAX &&
           entry->course.courseNumber != course.courseNumber) {
        prev = entry;
        entry = entry->next;
    }

    if (entry == nullptr || entry->key == UINT_MAX) {
        entry = new Node(course, key);
        if (prev == nullptr) {
            nodes.at(key).next = entry;
        } else {
            prev->next = entry;
        }
    } else {
        entry->course = course;
    }
}

// Enhanced PrintAll: Extracts all courses, sorts alphabetically, prints
// Sorting Time Complexity: O(n log n)
void HashTable::PrintAll() {
    vector<Course> allCourses;

    // Extract all courses from hash table
    for (unsigned int i = 0; i < tableSize; ++i) {
        Node* entry = nodes.at(i).next;
        while (entry != nullptr) {
            allCourses.push_back(entry->course);
            entry = entry->next;
        }
    }

    // Sort alphabetically by course number
    sort(allCourses.begin(), allCourses.end(),
         [](const Course& a, const Course& b) {
             return a.courseNumber < b.courseNumber;
         });

    // Print sorted list
    for (const auto& course : allCourses) {
        cout << course.courseNumber << ", " << course.courseTitle << endl;
    }
}

// Remove a course from the table
void HashTable::Remove(string courseNumber) {
    unsigned int key = hash(courseNumber);
    Node* prev = nullptr;
    Node* entry = nodes.at(key).next;

    while (entry != nullptr && entry->course.courseNumber != courseNumber) {
        prev = entry;
        entry = entry->next;
    }

    if (entry == nullptr) {
        return;
    }

    if (prev == nullptr) {
        nodes.at(key).next = entry->next;
    } else {
        prev->next = entry->next;
    }

    delete entry;
}

// Search for a course by number
// Time Complexity: O(n) worst case due to chaining
Course HashTable::Search(string courseNumber) {
    if (courseNumber.empty()) {
        cerr << "Invalid input." << endl;
        return Course();
    }

    unsigned int key = hash(courseNumber);
    Node* entry = nodes.at(key).next;

    while (entry != nullptr) {
        if (entry->course.courseNumber == courseNumber) {
            return entry->course;
        }
        entry = entry->next;
    }

    return Course();
}

// Load courses from file
void loadCourses(string filename, HashTable& table) {
    ifstream file(filename);

    if (!file.is_open()) {
        cerr << "Error: Could not open file." << endl;
        return;
    }

    string line;
    while (getline(file, line)) {
        istringstream ss(line);
        string courseNumber, courseTitle, prereq;

        getline(ss, courseNumber, ',');
        getline(ss, courseTitle, ',');

        Course course = { courseNumber, courseTitle };

        while (getline(ss, prereq, ',')) {
            if (!prereq.empty()) {
                course.prerequisites.push_back(prereq);
            }
        }

        table.Insert(course);
    }
}

// Display menu
void displayMenu() {
    cout << "1. Load Data Structure.\n";
    cout << "2. Print Course List.\n";
    cout << "3. Print Course.\n";
    cout << "9. Exit\n";
}

// Print course info
void printCourseInfo(HashTable& table, const string& courseNumber) {
    Course course = table.Search(courseNumber);

    if (course.courseNumber.empty()) {
        cerr << "Course not found." << endl;
        return;
    }

    cout << course.courseNumber << ", " << course.courseTitle << "\nPrerequisites: ";
    for (const auto& prereq : course.prerequisites) {
        cout << prereq << " ";
    }
    cout << endl;
}

// Main program loop
int main() {
    int choice;
    HashTable courses;

    cout << "Welcome to the course planner.\n";

    while (true) {
        displayMenu();
        cin >> choice;

        if (choice == 1) {
            string filename;
            cout << "Enter file name: ";
            cin >> filename;
            loadCourses(filename, courses);
            cout << "Data loaded successfully.\n";
        }
        else if (choice == 2) {
            courses.PrintAll();
        }
        else if (choice == 3) {
            string courseNumber;
            cout << "What course do you want to know about? ";
            cin >> courseNumber;
            printCourseInfo(courses, courseNumber);
        }
        else if (choice == 9) {
            cout << "Thank you for using the course planner!\n";
            break;
        }
        else {
            cerr << choice << " is not a valid option.\n";
        }
    }

    return 0;
}
