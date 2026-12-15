import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getEmployeeById, createEmployee, updateEmployee } from '../api/employeeService';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  website: '',
  company: '',
};

function EmployeeForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;

    const controller = new AbortController();

    async function fetchEmployee() {
      setLoading(true);
      setError('');
      try {
        const data = await getEmployeeById(id, controller.signal);
        setForm({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          website: data.website || '',
          company: data.company?.name || '',
        });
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
  }, [id, isEdit]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      website: form.website,
      company: { name: form.company },
    };

    try {
      if (isEdit) {
        await updateEmployee(id, payload);
      } else {
        await createEmployee(payload);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <h1>{isEdit ? 'Edit Employee' : 'Add Employee'}</h1>

      {error && <ErrorMessage message={error} />}

      <form onSubmit={handleSubmit} className="employee-form">
        <label>
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Phone
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </label>

        <label>
          Website
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
          />
        </label>

        <label>
          Company
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
          />
        </label>

        <div className="form-actions">
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : isEdit ? 'Update' : 'Create'}
          </button>
          <button type="button" onClick={() => navigate('/')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
