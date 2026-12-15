import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getEmployeeById, deleteEmployee } from '../api/employeeService';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployee() {
      setLoading(true);
      setError('');
      try {
        const data = await getEmployeeById(id, controller.signal);
        setEmployee(data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchEmployee();

    return () => controller.abort();
  }, [id]);

  async function handleDelete() {
    try {
      await deleteEmployee(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!employee) return null;

  return (
    <div className="page">
      <div className="page-header">
        <h1>{employee.name}</h1>
        <div>
          <button onClick={() => navigate(`/employees/${id}/edit`)}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      </div>

      <div className="detail-card">
        <p><span>Email:</span> {employee.email}</p>
        <p><span>Phone:</span> {employee.phone}</p>
        <p><span>Website:</span> {employee.website}</p>
        <p><span>Company:</span> {employee.company?.name}</p>
        <p><span>Address:</span> {employee.address?.street}, {employee.address?.city}</p>
      </div>

      <button onClick={() => navigate('/')}>Back to List</button>
    </div>
  );
}

export default EmployeeDetail;
