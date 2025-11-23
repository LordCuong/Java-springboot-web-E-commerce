// import { useRecordContext } from "react-admin";
// import { useState, useEffect } from "react";
// import { fetchUtils } from "react-admin";

// const API_URL = "http://localhost:5000"; // Thay bằng URL API của bạn

// const OrderItemsTable = () => {
//   const record = useRecordContext(); // Lấy order_id từ đơn hàng đang hiển thị
//   const [orderItems, setOrderItems] = useState([]);

//   useEffect(() => {
//     if (record) {
//       fetchUtils.fetchJson(`${API_URL}/order_items?order_id=${record.order_id}`)
//         .then(({ json }) => setOrderItems(json))
//         .catch((error) => console.error("Error fetching order items:", error));
//     }
//   }, [record]);

//   if (!record) return null;

//   return (
//     <div>
//       <h3>Order Items</h3>
//       <table border="1">
//         <thead>
//           <tr>
//             <th>Order Item ID</th>
//             <th>Discount</th>
//             <th>Product Price</th>
//             <th>Quantity</th>
//             <th>Product ID</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orderItems.map((item) => (
//             <tr key={item.order_item_id}>
//               <td>{item.order_item_id}</td>
//               <td>{item.discount}</td>
//               <td>{item.ordered_product_price}</td>
//               <td>{item.quantity}</td>
//               <td>{item.product_id}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default OrderItemsTable;
