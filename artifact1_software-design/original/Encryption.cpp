#include <fstream>
#include <iomanip>
#include <iostream>
#include <sstream>
#include <stdexcept>
#include <ctime>

// Encrypt or decrypt a string using XOR with the provided key
std::string encrypt_decrypt(const std::string& source, const std::string& key)
{
    if (key.empty() || source.empty()) {
        throw std::runtime_error("Key or source string cannot be empty.");
    }

    std::string output = source;
    const size_t key_length = key.length();
    const size_t source_length = source.length();

    // XOR each character with the key
    for (size_t i = 0; i < source_length; ++i) {
        output[i] = source[i] ^ key[i % key_length];
    }

    return output;
}

// Read entire file into a string
std::string read_file(const std::string& filename)
{
    std::ifstream file(filename);
    if (!file.is_open()) {
        throw std::runtime_error("Unable to open file: " + filename);
    }

    std::stringstream buffer;
    buffer << file.rdbuf();
    return buffer.str();
}

// Extract student name (first line of file)
std::string get_student_name(const std::string& string_data)
{
    size_t pos = string_data.find('\n');
    if (pos != std::string::npos) {
        return string_data.substr(0, pos);
    }
    return "";
}

// Save encrypted or decrypted data to a file
void save_data_file(const std::string& filename, const std::string& student_name,
    const std::string& key, const std::string& data)
{
    std::ofstream file(filename);
    if (!file.is_open()) {
        throw std::runtime_error("Unable to write to file: " + filename);
    }

    // Create timestamp
    time_t now = time(nullptr);
    tm* local_time = localtime(&now);

    file << student_name << "\n";
    file << std::put_time(local_time, "%Y-%m-%d") << "\n";
    file << key << "\n";
    file << data << "\n";
}

int main()
{
    std::cout << "Encryption / Decryption Test" << std::endl;

    const std::string file_name = "inputdatafile.txt";
    const std::string encrypted_file_name = "encrypteddatafile.txt";
    const std::string decrypted_file_name = "decrypteddatafile.txt";
    const std::string key = "password";

    try {
        // Read input file
        const std::string source_string = read_file(file_name);

        // Extract student name
        const std::string student_name = get_student_name(source_string);

        // Encrypt
        const std::string encrypted_string = encrypt_decrypt(source_string, key);
        save_data_file(encrypted_file_name, student_name, key, encrypted_string);

        // Decrypt
        const std::string decrypted_string = encrypt_decrypt(encrypted_string, key);
        save_data_file(decrypted_file_name, student_name, key, decrypted_string);

        std::cout << "Read File: " << file_name
            << " | Encrypted To: " << encrypted_file_name
            << " | Decrypted To: " << decrypted_file_name << std::endl;
    }
    catch (const std::exception& ex) {
        std::cerr << "Error: " << ex.what() << std::endl;
    }

    return 0;
}
