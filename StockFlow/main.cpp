#include <iostream>
#include <string>
using namespace std;

int main() {

   string productName;
    int price;
    int stock;
    int choice = 0;

    cout << "Nama product: ";
    getline(cin, productName);

    cout << "Harga: ";
    cin >> price;

    cout << "Stock: ";
    cin >> stock;

    while (choice != 4) {

    cout << "\n====================\n";
    cout << "      STOCKFLOW\n";
    cout << "====================\n";
    cout << "1. Data Produk\n";
    cout << "2. Status Stok\n";
    cout << "3. Status Harga\n";
    cout << "4. Keluar\n";
    cout << "\nPilih menu: ";
    cin >> choice;
    
    switch (choice) {

        case 1:
            cout << "\n=== DATA PRODUK ===\n";
            cout << "Nama  : " << productName << endl;
            cout << "Harga : Rp" << price << endl;
            cout << "Stock : " << stock << endl;
            break;

        case 2:
            if (stock == 0) {
                cout << "Stock habis" << endl;
            } 
            else if (stock <= 5) {
                cout << "Stock menipis" << endl;
            } 
            else {
                cout << "Stock aman" << endl;
            }
            break;

        case 3:
            if (price >= 100000) {
                cout << "Harga mahal" << endl;
            } 
            else if (price >= 10000) {
                cout << "Harga sedang" << endl;
            } 
            else {
                cout << "Harga murah" << endl;
            }
            break;

        case 4:
            cout << "Program selesai." << endl;
            break;

        default:
            cout << "Pilihan tidak valid." << endl;
        }
    }
}