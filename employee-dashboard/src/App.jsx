import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const API_URL = "http://localhost:8000/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    empId: "",
    name: "",
    designation: "",
    band: ""
  });

  const bandOrder = ["B1", "B2", "B3", "B4"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchEmployees = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setEmployees(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    setFormData({ empId: "", name: "", designation: "", band: "" });
    fetchEmployees();
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const bandCount = {};
  employees.forEach(emp => {
    bandCount[emp.band] = (bandCount[emp.band] || 0) + 1;
  });

  const chartData = {
    labels: bandOrder,
    datasets: [
      {
        label: "Employees per Band",
        data: bandOrder.map(b => bandCount[b] || 0),
        backgroundColor: ["#4CAF50", "#2196F3", "#FF9800", "#F44336"]
      }
    ]
  };

  const chartOptions = {
    indexAxis: "y",
    responsive: true,
    scales: { x: { beginAtZero: true } }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management</h2>

      <form style={{ display: "flex", gap: "12px", marginBottom: "20px" }} onSubmit={handleSubmit}>
        <input name="empId" placeholder="Emp ID" value={formData.empId} onChange={handleChange} required />
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} required />
        <select name="band" value={formData.band} onChange={handleChange} required>
          <option value="">Band</option>
          <option value="B1">B1</option>
          <option value="B2">B2</option>
          <option value="B3">B3</option>
          <option value="B4">B4</option>
        </select>
        <button>Add</button>
      </form>

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Band</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.empId}</td>
              <td>{emp.name}</td>
              <td>{emp.designation}</td>
              <td>{emp.band}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: "30px" }}>Band Distribution</h3>
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
}

export default App;
