const TOPICS = {
    bubbleSort: {
        title: "Bubble Sort (C++)",
        complexity: "Time: O(n²) | Space: O(1)",
        type: "array",
        needsTarget: false,
        notes: "<strong>কীভাবে কাজ করে:</strong> পাশাপাশি দুটি সংখ্যার তুলনা করে বড় সংখ্যাটিকে ধীরে ধীরে ডানপাশে (শেষে) পাঠিয়ে দেওয়া হয়। প্রতি ধাপে একটি করে বড় সংখ্যা সঠিক জায়গায় বসে।",
        cppCode: [
            "void bubbleSort(int arr[], int n) {",
            "    for (int i = 0; i < n - 1; i++) {",
            "        for (int j = 0; j < n - i - 1; j++) {",
            "            if (arr[j] > arr[j + 1]) {",
            "                swap(arr[j], arr[j + 1]);",
            "            }",
            "        }",
            "    }",
            "}"
        ],
        generateSteps: (inputArr) => {
            let arr = [...inputArr], n = arr.length, steps = [], sorted = [];
            steps.push({ arr: [...arr], compare: [], swap: [], sorted: [], line: 0, msg: "Bubble Sort শুরু হলো।" });

            for (let i = 0; i < n - 1; i++) {
                for (let j = 0; j < n - i - 1; j++) {
                    steps.push({ arr: [...arr], compare: [j, j + 1], swap: [], sorted: [...sorted], line: 3, msg: `তুলনা হচ্ছে: arr[${j}] (${arr[j]}) এবং arr[${j+1}] (${arr[j+1]})` });
                    if (arr[j] > arr[j + 1]) {
                        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                        steps.push({ arr: [...arr], compare: [], swap: [j, j + 1], sorted: [...sorted], line: 4, msg: `${arr[j+1]} > ${arr[j]} হওয়ায় Swap করা হলো।` });
                    }
                }
                sorted.push(n - 1 - i);
            }
            sorted.push(0);
            steps.push({ arr: [...arr], compare: [], swap: [], sorted, line: 8, msg: "সম্পূর্ণ অ্যারেটি Sorted হয়ে গেছে!" });
            return steps;
        }
    },

    selectionSort: {
        title: "Selection Sort (C++)",
        complexity: "Time: O(n²) | Space: O(1)",
        type: "array",
        needsTarget: false,
        notes: "<strong>কীভাবে কাজ করে:</strong> পুরো আনসর্টেড অংশ থেকে সবচেয়ে ছোট সংখ্যাটি খুঁজে বের করে একদম সামনের সংখ্যার সাথে Swap করা হয়।",
        cppCode: [
            "void selectionSort(int arr[], int n) {",
            "    for (int i = 0; i < n - 1; i++) {",
            "        int minIdx = i;",
            "        for (int j = i + 1; j < n; j++) {",
            "            if (arr[j] < arr[minIdx]) minIdx = j;",
            "        }",
            "        swap(arr[i], arr[minIdx]);",
            "    }",
            "}"
        ],
        generateSteps: (inputArr) => {
            let arr = [...inputArr], n = arr.length, steps = [], sorted = [];
            steps.push({ arr: [...arr], compare: [], swap: [], sorted: [], line: 0, msg: "Selection Sort শুরু হলো।" });

            for (let i = 0; i < n - 1; i++) {
                let minIdx = i;
                for (let j = i + 1; j < n; j++) {
                    steps.push({ arr: [...arr], compare: [minIdx, j], swap: [], sorted: [...sorted], line: 4, msg: `বর্তমান ছোট সংখ্যা ${arr[minIdx]}-এর সাথে ${arr[j]} তুলনা হচ্ছে।` });
                    if (arr[j] < arr[minIdx]) minIdx = j;
                }
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                sorted.push(i);
                steps.push({ arr: [...arr], compare: [], swap: [i, minIdx], sorted: [...sorted], line: 6, msg: `সবচেয়ে ছোট সংখ্যা ${arr[i]}-কে ইনডেক্স ${i}-এ বসানো হলো।` });
            }
            sorted.push(n - 1);
            steps.push({ arr: [...arr], compare: [], swap: [], sorted, line: 8, msg: "Selection Sort সম্পন্ন হয়েছে!" });
            return steps;
        }
    },

    insertionSort: {
        title: "Insertion Sort (C++)",
        complexity: "Time: O(n²) | Space: O(1)",
        type: "array",
        needsTarget: false,
        notes: "<strong>কীভাবে কাজ করে:</strong> তাস খেলার কার্ড সাজানোর মতো—একটি করে সংখ্যা নিয়ে বামপাশের সাজানো অংশের সঠিক জায়গায় বসিয়ে দেওয়া হয়।",
        cppCode: [
            "void insertionSort(int arr[], int n) {",
            "    for (int i = 1; i < n; i++) {",
            "        int key = arr[i], j = i - 1;",
            "        while (j >= 0 && arr[j] > key) {",
            "            arr[j + 1] = arr[j];",
            "            j--;",
            "        }",
            "        arr[j + 1] = key;",
            "    }",
            "}"
        ],
        generateSteps: (inputArr) => {
            let arr = [...inputArr], n = arr.length, steps = [];
            steps.push({ arr: [...arr], compare: [], swap: [], sorted: Array.of(0), line: 0, msg: "প্রথম সংখ্যাটি ইতিমধ্যে সাজানো ধরা হলো।" });

            for (let i = 1; i < n; i++) {
                let key = arr[i], j = i - 1;
                steps.push({ arr: [...arr], compare: [i], swap: [], sorted: [], line: 2, msg: `Key হিসেবে ${key} নেওয়া হলো।` });
                while (j >= 0 && arr[j] > key) {
                    arr[j + 1] = arr[j];
                    steps.push({ arr: [...arr], compare: [j], swap: [j + 1], sorted: [], line: 4, msg: `${arr[j]} > ${key}, তাই ${arr[j]}-কে ডানে সরানো হলো।` });
                    j--;
                }
                arr[j + 1] = key;
                steps.push({ arr: [...arr], compare: [], swap: [j + 1], sorted: Array.from({length: i + 1}, (_, k) => k), line: 7, msg: `${key}-কে তার সঠিক জায়গায় বসানো হলো।` });
            }
            steps.push({ arr: [...arr], compare: [], swap: [], sorted: Array.from({length: n}, (_, k) => k), line: 9, msg: "Insertion Sort সম্পন্ন হয়েছে!" });
            return steps;
        }
    },

    linearSearch: {
        title: "Linear Search (C++)",
        complexity: "Time: O(n) | Space: O(1)",
        type: "array",
        needsTarget: true,
        notes: "<strong>কীভাবে কাজ করে:</strong> অ্যারের শুরু (index 0) থেকে শেষ পর্যন্ত একটি একটি করে প্রতিটি সংখ্যা চেক করা হয় যতক্ষণ না Target পাওয়া যায়।",
        cppCode: [
            "int linearSearch(int arr[], int n, int target) {",
            "    for (int i = 0; i < n; i++) {",
            "        if (arr[i] == target) {",
            "            return i;",
            "        }",
            "    }",
            "    return -1;",
            "}"
        ],
        generateSteps: (inputArr, target) => {
            let arr = [...inputArr], steps = [];
            for (let i = 0; i < arr.length; i++) {
                steps.push({ arr: [...arr], compare: [i], swap: [], sorted: [], line: 2, msg: `ইনডেক্স ${i}-এ চেক করা হচ্ছে: ${arr[i]} == ${target}?` });
                if (arr[i] === target) {
                    steps.push({ arr: [...arr], compare: [], swap: [], sorted: [i], line: 3, msg: `পাওয়া গেছে! ইনডেক্স ${i}-এ ${target} আছে।` });
                    return steps;
                }
            }
            steps.push({ arr: [...arr], compare: [], swap: [], sorted: [], line: 6, msg: `${target} সংখ্যাটি অ্যারেতে পাওয়া যায়নি।` });
            return steps;
        }
    },

    binarySearch: {
        title: "Binary Search (C++)",
        complexity: "Time: O(log n) | Space: O(1)",
        type: "array",
        needsTarget: true,
        notes: "<strong>কীভাবে কাজ করে:</strong> অ্যারেটি অবশ্যই Sorted হতে হবে। প্রতি ধাপে মাঝখানের (mid) সংখ্যাটি দেখে অর্ধেক অংশ বাদ দিয়ে খোঁজা হয়।",
        cppCode: [
            "int binarySearch(int arr[], int n, int target) {",
            "    int low = 0, high = n - 1;",
            "    while (low <= high) {",
            "        int mid = low + (high - low) / 2;",
            "        if (arr[mid] == target) return mid;",
            "        else if (arr[mid] < target) low = mid + 1;",
            "        else high = mid - 1;",
            "    }",
            "    return -1;",
            "}"
        ],
        generateSteps: (inputArr, target) => {
            let arr = [...inputArr].sort((a, b) => a - b), steps = [], low = 0, high = arr.length - 1;
            steps.push({ arr: [...arr], compare: [], swap: [], sorted: [], line: 1, msg: `অ্যারেটি ছোট থেকে বড় সাজানো হলো। Target: ${target}` });

            while (low <= high) {
                let mid = Math.floor((low + high) / 2);
                steps.push({ arr: [...arr], compare: [mid], swap: [], sorted: [], line: 3, msg: `মাঝখানের ইনডেক্স mid = ${mid} (মান: ${arr[mid]}) চেক করা হচ্ছে।` });
                if (arr[mid] === target) {
                    steps.push({ arr: [...arr], compare: [], swap: [], sorted: [mid], line: 4, msg: `সফল! ইনডেক্স ${mid}-এ ${target} পাওয়া গেছে।` });
                    return steps;
                } else if (arr[mid] < target) {
                    low = mid + 1;
                    steps.push({ arr: [...arr], compare: [mid], swap: [], sorted: [], line: 5, msg: `${arr[mid]} < ${target}, তাই বাম পাশ বাদ দিয়ে ডান পাশে খোঁজা হবে।` });
                } else {
                    high = mid - 1;
                    steps.push({ arr: [...arr], compare: [mid], swap: [], sorted: [], line: 6, msg: `${arr[mid]} > ${target}, তাই ডান পাশ বাদ দিয়ে বাম পাশে খোঁজা হবে।` });
                }
            }
            steps.push({ arr: [...arr], compare: [], swap: [], sorted: [], line: 8, msg: `${target} সংখ্যাটি পাওয়া যায়নি।` });
            return steps;
        }
    },

    stackOps: {
        title: "Stack Operations - LIFO (C++)",
        complexity: "Push: O(1) | Pop: O(1)",
        type: "stack",
        needsTarget: false,
        notes: "<strong>LIFO (Last In, First Out):</strong> যে ডেটা সবার শেষে Stack-এ ঢুকবে (Push), সেটিই সবার আগে বের হবে (Pop)। সর্বোচ্চ ৫টি ডেটা রাখা যাবে।",
        cppCode: [
            "stack<int> st;",
            "",
            "// নতুন ডেটা যোগ করতে:",
            "st.push(value);",
            "",
            "// উপরের ডেটা সরাতে:",
            "if (!st.empty()) {",
            "    st.pop();",
            "}"
        ]
    }
};
