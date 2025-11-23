import { List, Datagrid, TextField, DateField, NumberField, ReferenceField, ArrayField, SingleFieldList, ChipField } from 'react-admin';

const OrderList = () => (
    <List>
        <Datagrid rowClick="show">
            <TextField source="id" label="Order ID" />
            <DateField source="orderDate" label="Order Date" />
            <NumberField source="totalAmount" label="Total Amount" />
            <TextField source="status" label="Status" />
            <TextField source="user" label="Customer" />
            
            {/* Hiển thị danh sách sản phẩm trong đơn hàng */}
            <ArrayField source="items" label="Items">
                <SingleFieldList>
                    <ChipField source="productName" />
                </SingleFieldList>
            </ArrayField>
        </Datagrid>
    </List>
);

export default OrderList;
