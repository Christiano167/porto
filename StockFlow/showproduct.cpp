#include <vector>
#include <iostream>
using namespace std;

struct product {
    string name;
    int price;
    int stock;
};

void showProduct(product p) {
    cout << "Nama product: " << p.name << endl;
    cout << "Harga: Rp" << p.price << endl;
    cout << "Stock: " << p.stock << endl;
}

int calculateTotal(int price, int stock) {
    return price * stock;
}
int main () {
    showProduct("Laptop", 15000000, 10);

    showProduct("Mouse", 150000, 50);
    
    showProduct("Keyboard", 200000, 30);

    int calculatedtotal = calculateTotal(15000000, 10);
    cout << "Total value of Laptop stock: Rp" << calculatedtotal << endl;
return 0;
}