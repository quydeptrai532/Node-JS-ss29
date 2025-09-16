import type { Student } from "./StudentTable";

interface Props {
    student: Student;
    onDelete: (id: number) => void;
}

const StudentRow = ({ student, onDelete }: Props) => {
    return (
        <tr>
            <td><input type="checkbox" /></td>
            <td>{student.student_name}</td>
            <td>{student.email}</td>
            <td>{student.address}</td>
            <td>{student.phone}</td>
            <td>
                <button style={{ marginRight: "8px", color: "orange" }}>✏️</button>
                <button
                    style={{ color: "red" }}
                    onClick={() => onDelete(student.id)}
                >
                    🗑️
                </button>
            </td>
        </tr>
    );
};

export default StudentRow;
