import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployees, deleteEmployee } from '../api/employeeService';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 5;

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployees() {
      setLoading(true);
      setError('');
      try {
        const data = await getEmployees({}, controller.signal);
        setEmployees(data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchEmployees();

    return () => controller.abort();
  }, []);

  async function handleDelete(id) {
    try {
      await deleteEmployee(id);
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const filtered = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());
    const matchesDepartment = department
      ? emp.company?.bs?.toLowerCase().includes(department.toLowerCase())
      : true;
    return matchesSearch && matchesDepartment;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handleDepartmentChange(e) {
    setDepartment(e.target.value);
    setCurrentPage(1);
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Employees</h1>
        <button onClick={() => navigate('/employees/new')}>Add Employee</button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={handleSearchChange}
        />
        <input
          type="text"
          placeholder="Filter by department"
          value={department}
          onChange={handleDepartmentChange}
        />
      </div>

      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && filtered.length === 0 && (
        <p className="empty">No employees found.</p>
      )}

      {!loading && paginated.length > 0 && (
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.company?.name}</td>
                <td>
                  <button onClick={() => navigate(`/employees/${emp.id}`)}>View</button>
                  <button onClick={() => navigate(`/employees/${emp.id}/edit`)}>Edit</button>
                  <button onClick={() => handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default EmployeeList;
