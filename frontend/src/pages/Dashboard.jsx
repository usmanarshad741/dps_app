import { Button, Card } from "@mui/material";

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <Card style={{ padding: 20 }}>
        <h3>Products</h3>
        <Button variant="contained">Add Product</Button>
      </Card>
    </div>
  );
}