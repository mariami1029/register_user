function compareNumbers(m, n) {
    if (m > n) return m * m;
    if (n > m) return n * n;
    return m * n;
}

console.log(compareNumbers(5, 3));

function sumBetween(a, b) {
    let start = Math.min(a, b);
    let end = Math.max(a, b);
    let sum = 0;

    for (let i = start; i <= end; i++) {
        sum += i;
    }

    return sum;
}

console.log(sumBetween(5, 9));

function helloWorld() {
    console.log("hello world");
}

helloWorld();

function fullName(firstname, lastname) {
    return `${firstname}-ს გვარია ${lastname}`;
}

console.log(fullName("გიორგი", "გიორგაძე"));

function sumOdd(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        if (i % 2 !== 0) {
            sum += i;
        }
    }

    return sum;
}

console.log(sumOdd(3));

const car = {
    make: "Toyota",
    model: "Corolla",
    age: 5,
    owners: [
        { სახელი: "გიორგი", გვარი: "გიორგაძე", ასაკი: 21 },
        { სახელი: "ანა", გვარი: "ანიძე", ასაკი: 34 },
        { სახელი: "ია", გვარი: "იაძე", ასაკი: 18 },
        { სახელი: "დოდო", გვარი: "დოდეშვილი", ასაკი: 57 }
    ],

    getOwnerCount: function () {
        return this.owners.length;
    }
};

console.log(car.getOwnerCount());

function addOwner(name, surname, age) {
    car.owners.push({
        სახელი: name,
        გვარი: surname,
        ასაკი: age
    });
}

addOwner("მარიამი", "მასურაშვილი", 22);

car.owners.forEach(owner => {
    console.log(owner.სახელი, owner.ასაკი);
});