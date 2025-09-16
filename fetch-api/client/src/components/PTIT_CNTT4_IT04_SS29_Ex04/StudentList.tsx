import { useEffect } from "react";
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

function StudentList() {
    const getAllStudent = async () => {
        try {
            const res = await axios.get<Student[]>("http://localhost:3000/students");
            console.log("Danh sách sinh viên:", res.data);
        } catch (error) {
            console.error("Lỗi khi gọi API:", error);
        }
    };

    useEffect(() => {
        getAllStudent();
    }, []);

    return (
        <div>
            <h2>Danh sách sinh viên (kiểm tra console)</h2>
        </div>
    );
}

export default StudentList;
