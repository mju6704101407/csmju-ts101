class Course {
  constructor(public name: string, public grade: number) {}
}


class Student {
  courses: Course[] = [];

  constructor(public studentID: number, public name: string, courses?: Course[]) {
    if (courses) this.courses = courses;
  }

 
  addCourse(course: Course) {
    this.courses.push(course);
  }

  
  getAverage(): number {
    if (this.courses.length === 0) return 0;
    const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
    return total / this.courses.length;
  }

  
  printInfo() {
    console.log(`StudentID: ${this.studentID}, Name: ${this.name}`);
    this.courses.forEach(c => console.log(`  วิชา: ${c.name}, เกรด: ${c.grade}`));
    console.log(`  เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}\n`);
  }
}


const students: Student[] = [
  new Student(1, "สมชาย", [
    new Course("คณิตศาสตร์", 3.00),
    new Course("ภาษาอังกฤษ", 3.25),
    new Course("วิทยาศาสตร์", 3.25),
    new Course("ประวัติศาสตร์", 3.00),
  ]),
  new Student(2, "สมหญิง", [
    new Course("คณิตศาสตร์", 3.50),
    new Course("ภาษาอังกฤษ", 4.00),
    new Course("วิทยาศาสตร์", 3.25),
    new Course("ประวัติศาสตร์", 3.25),
  ]),
  new Student(3, "กิตติ", [
    new Course("คณิตศาสตร์", 2.50),
    new Course("ภาษาอังกฤษ", 2.75),
    new Course("วิทยาศาสตร์", 2.00),
    new Course("ประวัติศาสตร์", 2.25),
  ]),
];


console.log("=== ข้อมูลนักศึกษาก่อนเพิ่มรายวิชา ===");
students.forEach(s => s.printInfo());


const newGrades = [4.00, 3.75, 3.50];
students.forEach((s, i) => {
  const grade = newGrades[i];
  if (grade !== undefined) {
    s.addCourse(new Course("ศิลปะ", grade));
  }
});


console.log("=== ข้อมูลนักศึกษาหลังเพิ่มรายวิชา ===");
students.forEach(s => s.printInfo());
