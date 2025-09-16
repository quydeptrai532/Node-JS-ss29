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

function StudentDetail() {

    const getStudentById = async (id: number) => {
        try {
            const res = await axios.get<Student>(`http://localhost:3000/students/${id}`);

            if (res.data) {
                console.log("Thông tin sinh viên:", res.data);
            } else {
                console.log("Không tìm thấy bản ghi");
            }
        } catch (error: any) {
            if (error.response && error.response.status === 404) {
                console.log("Không tìm thấy bản ghi");
            } else {
                console.error("Lỗi khi gọi API:", error);
            }
        }
    };

    getStudentById(3);

    return (
        <div>
            <h2>Chi tiết sinh viên (xem console)</h2>
        </div>
    );
}

export default StudentDetail;
