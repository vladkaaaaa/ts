
#include <iostream>
using namespace std;

//int main() {
//    srand(time(0));
//
//    int n;
//    cout << "Enter the size of an array: ";
//    cin >> n;
//
//    int* arr = new int[n];
//
//    cout << "Array: ";
//    for (int i = 0; i < n; i++) {
//        arr[i] = rand() % 100 - 50;
//        cout << arr[i] << " ";
//    }
//    cout << endl;
//
//    int minEl = arr[0];
//    int maxEl = arr[0];
//
//    for (int i = 1; i < n; i++) {
//        if (arr[i] < minEl) {
//            minEl = arr[i];
//        }
//        if (arr[i] > maxEl) {
//            maxEl = arr[i];
//        }
//    }
//
//    cout << "Min element: " << minEl << endl;
//    cout << "Max element: " << maxEl << endl;
//
//}

//int main() {
//    double profit[12];
//    cout << "Enter profit for 12 months:\n";
//    for (int i = 0; i < 12; i++) {
//        cout << "Month " << (i + 1) << ": ";
//        cin >> profit[i];
//    }
//
//    int start, end;
//    cout << "\nEnter the range (start month): ";
//    cin >> start;
//    cout << "Enter the range (end month): ";
//    cin >> end;
//
//    if (start < 1 || start > 12 || end < 1 || end > 12 || start > end) {
//        cout << "Invalid range!" << endl;
//    }
//    int minMonth = start - 1;
//    int maxMonth = start - 1;
//
//    for (int i = start - 1; i < end; i++) {
//        if (profit[i] < profit[minMonth]) {
//            minMonth = i;
//        }
//        if (profit[i] > profit[maxMonth]) {
//            maxMonth = i;
//        }
//    }
//
//    cout << "\nIn the range from " << start << " to " << end << " month:\n";
//    cout << "Maximum profit in month " << (maxMonth + 1)
//        << ": " << profit[maxMonth] << endl;
//    cout << "Minimum profit in month " << (minMonth + 1)
//        << ": " << profit[minMonth] << endl;
//
//}


int main() {
    int n;
    cout << "Enter the number of array elements: ";
    cin >> n;

    double* arr = new double[n];

    cout << "Enter array elements:\n";
    for (int i = 0; i < n; i++) {
        cout << "Element " << (i + 1) << ": ";
        cin >> arr[i];
    }

    double sumNegative = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] < 0) {
            sumNegative += arr[i];
        }
    }

    int minIndex = 0, maxIndex = 0;
    for (int i = 1; i < n; i++) {
        if (arr[i] < arr[minIndex]) minIndex = i;
        if (arr[i] > arr[maxIndex]) maxIndex = i;
    }

    double productBetween = 1;
    int start = (minIndex < maxIndex) ? minIndex : maxIndex;
    int end = (minIndex < maxIndex) ? maxIndex : minIndex;

    if (end - start > 1) {
        for (int i = start + 1; i < end; i++) {
            productBetween *= arr[i];
        }
    }
    else {
        productBetween = 0;
    }

    double productEvenIndex = 1;
    bool hasEvenIndex = false;
    for (int i = 1; i < n; i += 2) {
        productEvenIndex *= arr[i];
        hasEvenIndex = true;
    }
    if (!hasEvenIndex) productEvenIndex = 0;

    int firstNeg = -1, lastNeg = -1;
    for (int i = 0; i < n; i++) {
        if (arr[i] < 0) {
            if (firstNeg == -1) firstNeg = i;
            lastNeg = i;
        }
    }

    double sumBetweenNeg = 0;
    if (firstNeg != -1 && lastNeg != -1 && lastNeg - firstNeg > 1) {
        for (int i = firstNeg + 1; i < lastNeg; i++) {
            sumBetweenNeg += arr[i];
        }
    }
    cout << "1. Sum of negative elements: " << sumNegative << endl;
    cout << "2. Product of elements between min and max: " << productBetween << endl;
    cout << "3. Product of elements with even indices: " << productEvenIndex << endl;
    cout << "4. Sum between first and last negative: " << sumBetweenNeg << endl;
}
