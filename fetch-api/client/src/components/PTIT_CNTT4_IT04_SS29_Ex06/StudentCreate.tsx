import axios from "axios";

interface Student {
    id: number;
    student_name: string;
    email: string;
    address: string;
    phone: string;
    status: boolean;
    created_at: string;
}

function StudentCreate() {
    const createStudent = async () => {

        const newStudent: Student = {
            id: Math.floor(Math.random() * 10000),
            student_name: "Nguyễn Văn B",
            email: "nguyenvanb@example.com",
            address: "Hà Nội",
            phone: "0987654321",
            status: true,
            created_at: new Date().toISOString(),
        };

        try {
            const res = await axios.post<Student>(
                "http://localhost:3000/students",
                newStudent
            );
            console.log("Kết quả trả về từ server:", res.data);
        } catch (error) {
            console.error("Lỗi khi thêm mới sinh viên:", error);
        }
    };

    createStudent();

    return (
        <div>
            <h2>Thêm mới sinh viên (xem console)</h2>
        </div>
    );
}

export default StudentCreate;
