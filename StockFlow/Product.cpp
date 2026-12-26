#include <vector>
#include <iostream>
using namespace std;

struct product {
    string name;
    int price;
    int stock;
};

int main() {
    product newProduct;
    int choice = 0;
    vector<string> products;
    string searchName;
    
    
    while (choice != 4) {

        cout << "\n=== MENU ===" << endl;
        cout << "1. Lihat Produk" << endl;
        cout << "2. Tambah Produk" << endl;
        cout << "3. Cari Produk" << endl;
        cout << "4. Keluar" << endl;
        cout << "Pilih menu: ";
        cin >> choice;

        switch (choice) {
            case 1:
                cout << "\n=== DAFTAR PRODUK ===" << endl;
                for (size_t i = 0; i < products.size(); ++i) {
                    cout << i + 1 << ". " << products[i] << endl;
                }

                cout << "Total produk: " << products.size() << endl;
                break;

            case 2:
                cout << "mau masukin berapa item?? " << endl;
                int jumlah;
                cin >> jumlah;
                cin.ignore(); // Clear the newline character from the input buffer
                for (int i = 0; i < jumlah; i++) {
                    cout << "Masukkan nama produk baru: ";
                    
                    getline(cin, newProduct.name);
                    cout << "Masukkan harga produk: ";
                    cin >> newProduct.price;
                    cout << "Masukkan stock produk: ";
                    cin >> newProduct.stock;
                    cin.ignore(); // Clear the newline character from the input buffer
                    products.push_back(newProduct.name);
                }
                break;

            case 3: {
                cout << "Cari produk: ";
                cin.ignore();
                getline(cin, searchName);

                bool found = false;
                for (size_t i = 0; i < products.size(); ++i) {
                    if (products[i] == searchName) {
                            cout << "Produk ditemukan: " << products[i] << endl;
                            found = true;
                            cout << "Nomor: " << i + 1 << endl;
                            break;
                        }
                    }
                    if (!found) {
                    cout << "Produk tidak ditemukan." << endl;
                    }
                }
                break;

            case 4:
                cout << "Keluar dari program." << endl;
                break;

            default:
                cout << "Pilihan tidak valid." << endl;
       } 
    }
}