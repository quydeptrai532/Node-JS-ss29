import { useEffect } from "react";

interface Product {
    id: number;
    product_name: string;
    image: string;
    price: number;
    quantity: number;
    created_at: string;
}

function ProductList() {
    const getAllProduct = async () => {
        try {
            const res = await fetch("http://localhost:3000/products");
            const data: Product[] = await res.json();
            console.log("Danh sách sản phẩm:", data);
        } catch (error) {
            console.error("Lỗi khi fetch API:", error);
        }
    };

    useEffect(() => {
        getAllProduct();
    }, []);

    return (
        <div>
            <h2>Danh sách sản phẩm (kiểm tra console)</h2>
        </div>
    );
}

export default ProductList;
