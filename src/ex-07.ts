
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


const student1 = new Student(1, "สมชาย", [
  new Course("คณิตศาสตร์", 90),
  new Course("ภาษาอังกฤษ", 85),
]);

student1.printInfo(); 

student1.addCourse(new Course("วิทยาศาสตร์", 88)); 

console.log("=== หลังเพิ่มรายวิชา ===");
student1.printInfo(); 
