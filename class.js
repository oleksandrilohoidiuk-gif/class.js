class Student {
    name;
    weight;
    hight;
    age;  

    constructor(a, b, c, d) {
        this.hight = a
        this.weight = b
        this.age = c
        this.name = d
    }
}

const Student1 = new Student(170, 65, 17,'Sasha')
console.log(Student1)