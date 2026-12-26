#include <iostream>
using namespace std;

int main() {
    int choice;

    cout << "=== MENU ===" << endl;
    cout << "1. Lihat Produk" << endl;
    cout << "2. Tambah Produk" << endl;
    cout << "3. Stock in" << endl;
    cout << "4. Stock out" << endl;
    cout << "5. keluar" << endl;
    cout << "Pilih menu : ";
    cin >> choice;

    switch (choice) {
    case 1:
        cout << "Anda memilih Lihat Produk";
        break;

    case 2:
        cout << "Anda memilih Tambah Produk";
        break;

    case 3:
        cout << "Anda memilih Stock In";
        break;

    case 4:
        cout << "Anda memilih Stock Out";
        break;

    case 5:
        cout << "doneee";
        break;

    default:
        cout << "gaada pilihan nya boi";
    }
}