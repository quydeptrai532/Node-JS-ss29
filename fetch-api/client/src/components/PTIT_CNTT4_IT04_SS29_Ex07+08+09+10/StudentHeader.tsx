const StudentHeader = () => {
    return (
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#3b5998",
            color: "white",
            padding: "10px"
        }}>
            <h2>Quản lý <b>sinh viên</b></h2>
            <button style={{ background: "green", color: "white", padding: "6px 12px", borderRadius: "4px" }}>
                + Thêm mới sinh viên
            </button>
        </div>
    );
};

export default StudentHeader;
