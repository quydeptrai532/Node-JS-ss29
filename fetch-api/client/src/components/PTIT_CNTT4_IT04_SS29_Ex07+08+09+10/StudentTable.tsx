import { useEffect, useState } from "react";
import axios from "axios";
import StudentRow from "./StudentRow";
import StudentHeader from "./StudentHeader";
import Loading from "./Loading";

export interface Student {
    id: number;
    student_name: string;
    email: string;
    address: string;
    phone: string;
    status: boolean;
    created_at: string;
}

const StudentTable = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10; // số bản ghi mỗi trang

    // Lấy dữ liệu phân trang
    const getStudents = async (page: number) => {
        setLoading(true);
        try {
            const res = await axios.get<Student[]>(
                `http://localhost:3000/students?_page=${page}&_limit=${limit}`
            );
            setStudents(res.data);

            // Lấy tổng số bản ghi từ header
            const totalCount = parseInt(res.headers["x-total-count"] || "0", 10);
            setTotal(totalCount);
        } catch (error) {
            console.error("Lỗi khi gọi API:", error);
        } finally {
            setLoading(false);
        }
    };

    // Xóa sinh viên theo id
    const deleteStudent = async (id: number) => {
        const confirmDelete = window.confirm("Bạn có chắc muốn xóa sinh viên này?");
        if (!confirmDelete) return;

        setLoading(true);
        try {
            await axios.delete(`http://localhost:3000/students/${id}`);
            console.log(`Đã xóa sinh viên có id = ${id}`);
            getStudents(page); // reload lại trang hiện tại
        } catch (error) {
            console.error("Lỗi khi xóa sinh viên:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getStudents(page);
    }, [page]);

    const totalPages = Math.ceil(total / limit);

    return (
        <div style={{ border: "1px solid #ddd", borderRadius: "6px", overflow: "hidden", margin: "20px" }}>
            <StudentHeader />

            {loading ? (
                <Loading />
            ) : (
                <>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ background: "#f5f5f5", textAlign: "left" }}>
                                <th><input type="checkbox" /></th>
                                <th>Tên sinh viên</th>
                                <th>Email</th>
                                <th>Địa chỉ</th>
                                <th>Số điện thoại</th>
                                <th>Lựa chọn</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student) => (
                                <StudentRow
                                    key={student.id}
                                    student={student}
                                    onDelete={deleteStudent}
                                />
                            ))}
                        </tbody>
                    </table>

                    <div style={{ padding: "10px", fontSize: "14px" }}>
                        Hiển thị {students.length}/{total} bản ghi
                    </div>

                    {/* Phân trang */}
                    <div style={{ display: "flex", justifyContent: "center", gap: "8px", padding: "10px" }}>
                        <button
                            onClick={() => setPage((p) => Math.max(p - 1, 1))}
                            disabled={page === 1}
                        >
                            Trước
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                            <button
                                key={num}
                                onClick={() => setPage(num)}
                                style={{
                                    fontWeight: num === page ? "bold" : "normal",
                                    textDecoration: num === page ? "underline" : "none",
                                }}
                            >
                                {num}
                            </button>
                        ))}

                        <button
                            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                            disabled={page === totalPages}
                        >
                            Sau
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default StudentTable;
