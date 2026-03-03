let students = [
    { id: "S01", name: "Nguyen Van A", age: 19, gpa: 8.9, status: "active" },
    { id: "S02", name: "Tran Thi B", age: 18, gpa: 7.5, status: "active" },
    { id: "S03", name: "Le Van C", age: 21, gpa: 6.2, status: "active" },
    { id: "S04", name: "Pham Thi D", age: 20, gpa: 0, status: "inactive" },
    { id: "S05", name: "Hoang Van E", age: 22, gpa: 2.8, status: "active" },
    { id: "S06", name: "Do Thi F", age: 17, gpa: 9.1, status: "active" },
    { id: "S07", name: "Bui Van G", age: 25, gpa: 4.9, status: "inactive" },
    { id: "S08", name: "Vu Thi H", age: 23, gpa: 8.4, status: "active" },
    { id: "S09", name: "Dang Van I", age: 28, gpa: 7.0, status: "active" },
    { id: "S10", name: "Nguyen Thi K", age: 16, gpa: 5.5, status: "active" },
];


// Case1
const createStudent = () => {
    let id;
    while (true) {
        let input = prompt("Enter ID:");

        if (input === null || input.trim() === "") {
            alert(" ID không được để trống hoặc Cancel!");
            continue;
        }

        id = input.trim();

        if (students.some(student => student.id === id)) {
            alert(" ID đã tồn tại. Nhập lại!");
            continue;
        }

        break;
    }

    let name;
    while (true) {
        let input = prompt("Enter name:");

        if (input === null || input.trim() === "") {
            alert(" Tên không được để trống!");
            continue;
        }

        name = input.trim();
        break;
    }

    let age;
    while (true) {
        let input = prompt("Enter age:");

        if (input === null || input.trim() === "") {
            alert(" Tuổi không được để trống!");
            continue;
        }

        age = Number(input);

        if (isNaN(age) || age < 16 || age > 60) {
            alert(" Tuổi phải là số từ 16–60!");
            continue;
        }

        break;
    }

    let gpa;
    while (true) {
        let input = prompt("Enter GPA:");

        if (input === null || input.trim() === "") {
            alert(" GPA không được để trống!");
            continue;
        }

        gpa = Number(input);

        if (isNaN(gpa) || gpa < 0 || gpa > 10) {
            alert(" GPA phải là số từ 0–10!");
            continue;
        }

        break;
    }

    let status;
    while (true) {
        let input = prompt("Enter status (active/inactive):");

        if (input === null || input.trim() === "") {
            alert(" Status không được để trống!");
            continue;
        }

        status = input.trim().toLowerCase();

        if (!["active", "inactive"].includes(status)) {
            alert(" Chỉ nhập 'active' hoặc 'inactive'!");
            continue;
        }
        break;
    }
    const newStudent = {
        id,
        name,
        age,
        gpa,
        status,
        createdAt: new Date(),
        updatedAt: null,
        deletedAt: null
    };

    students.push(newStudent);
    alert(` Thêm mới thành công: ${newStudent.id} - ${newStudent.name}`);
};


//case2:
const updateStudent = () => {


    let student;

    while (true) {
        let id = prompt("Nhập ID cần cập nhật:");

        if (id === null || id.trim() === "") {
            alert(" ID không được để trống!");
            continue;
        }

        id = id.trim();
        student = students.find(s => s.id === id);

        if (!student) {
            alert(" Không tồn tại ID này. Nhập lại!");
            continue;
        }

        break;
    }

    while (true) {
        let newName = prompt("Nhập tên mới:");

        if (newName === null || newName.trim() === "") {
            alert(" Tên không được để trống!");
            continue;
        }

        student.name = newName.trim();
        break;
    }

    while (true) {
        let input = prompt("Nhập tuổi mới:");

        if (input === null || input.trim() === "") {
            alert(" Tuổi không được để trống!");
            continue;
        }

        let age = Number(input);

        if (isNaN(age) || age < 16 || age > 60) {
            alert(" Tuổi phải từ 16–60!");
            continue;
        }

        student.age = age;
        break;
    }

    while (true) {
        let input = prompt("Nhập GPA mới:");

        if (input === null || input.trim() === "") {
            alert(" GPA không được để trống!");
            continue;
        }

        let gpa = Number(input);

        if (isNaN(gpa) || gpa < 0 || gpa > 10) {
            alert(" GPA phải từ 0–10!");
            continue;
        }

        student.gpa = gpa;
        break;
    }

    while (true) {
        let input = prompt("Nhập status (active/inactive):");

        if (input === null || input.trim() === "") {
            alert(" Status không được để trống!");
            continue;
        }

        input = input.trim().toLowerCase();

        if (!["active", "inactive"].includes(input)) {
            alert(" Chỉ nhập active hoặc inactive!");
            continue;
        }

        student.status = input;
        break;
    }

    student.updatedAt = new Date();

    alert(" Cập nhật thành công!");


    //case 3:
    const softDeleteStudent = () => {

        let id = prompt("Nhập mã sinh viên cần xóa:");

        let student = students.find(s => s.id === id);

        if (!student) {
            alert("Không tìm thấy sinh viên!");
            return;
        }

        if (!confirm("Bạn có chắc muốn xóa sinh viên này không?")) return;

        student.status = "inactive";
        student.deletedAt = new Date();
        student.updatedAt = new Date();

        alert("Đã xóa mềm thành công!");
    };

    //case 4:

    const restoreStudent = () => {

        let id = prompt("Nhập mã sinh viên cần phục hồi:");

        let student = students.find(s => s.id === id);

        if (!student) return alert("Không tìm thấy sinh viên!");

        if (student.status !== "inactive" || student.deletedAt === null)
            return alert("Sinh viên này không thể phục hồi!");

        student.status = "active";
        student.deletedAt = null;
        student.updatedAt = new Date();

        alert("Phục hồi sinh viên thành công!");
    };

    //case 5:
    const viewPipeline = () => {

        let search = prompt("Nhập tên cần tìm (bỏ trống để bỏ qua):").toLowerCase();
        let statusFilter = prompt("Lọc theo trạng thái (active/inactive/bỏ trống):");
        let sortOption = prompt("Sắp xếp GPA (asc/desc/bỏ trống):");
        let pageSize = Number(prompt("Nhập số bản ghi mỗi trang:"));
        let pageNumber = Number(prompt("Nhập số trang cần xem:"));

        let data = [...students];

        if (search) {
            data = data.filter(s =>
                s.name.toLowerCase().includes(search)
            );
        }

        if (statusFilter) {
            data = data.filter(s => s.status === statusFilter);
        }

        if (sortOption === "asc") {
            data = [...data].sort((a, b) => a.gpa - b.gpa);
        } else if (sortOption === "desc") {
            data = [...data].sort((a, b) => b.gpa - a.gpa);
        }

        let totalPages = Math.ceil(data.length / pageSize);

        let start = (pageNumber - 1) * pageSize;
        let end = start + pageSize;

        let pageData = data.slice(start, end);

        console.log("Trang:", pageNumber, "/", totalPages);
        console.log("Tổng số bản ghi:", data.length);
        console.table(pageData);
    };

    //case 6:
    const analyticsDashboard = () => {

        let result = students.reduce((acc, s) => {
            acc.total++;
            if (s.status === "active") acc.active++;
            if (s.status === "inactive") acc.inactive++;
            return acc;
        }, { total: 0, active: 0, inactive: 0 });

        console.log(result);
    };

};
const showMenu = () => {
    let choice = +prompt(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Update Student
3. Soft Delete Student
4. Restore Student
5. View Students (Pipeline Mode)
6. Analytics Dashboard
0. Exit
=====================================
Enter your choice:`)
    return choice;
};
const main = () => {
    let condition = true;
    while (condition) {

        switch (showMenu()) {
            case 1:
                createStudent();
                break;
            case 2:
                updateStudent();
                break;
            case 3:
                softDeleteStudent();
                break;
            case 4:
                restoreStudent();
                break;
            case 5:
                viewStudents();
                break;
            case 6:
                analyticsDashboard();
                break;
            case 0:
                alert("Tạm biệt!");
                condition = false;
                break;
            default:
                alert(" Lựa chọn không hợp lệ. Vui lòng thử lại.");
                break;
        }
    }
}
main();
