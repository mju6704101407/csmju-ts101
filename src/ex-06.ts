
interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}


const employees: Employee[] = [
  { id: 1, name: "สมชาย", position: "ผู้จัดการ", salary: 50000 },
  { id: 2, name: "สมหญิง", position: "นักพัฒนา", salary: 40000 },
  { id: 3, name: "กิตติ", position: "นักออกแบบ", salary: 35000 },
];


function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name === name);
}


console.log("=== รายชื่อพนักงานทั้งหมด ===");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, ชื่อ: ${emp.name}, ตำแหน่ง: ${emp.position}, เงินเดือน: ${emp.salary}`);
});


const searchName = "สมหญิง"; 
const found = findEmployeeByName(searchName);
if (found) {
  console.log(`\nพบพนักงาน: ID: ${found.id}, ชื่อ: ${found.name}, ตำแหน่ง: ${found.position}, เงินเดือน: ${found.salary}`);
} else {
  console.log(`\nไม่พบพนักงานชื่อ "${searchName}"`);
}

console.log(`\nจำนวนพนักงานทั้งหมด: ${employees.length}`);
