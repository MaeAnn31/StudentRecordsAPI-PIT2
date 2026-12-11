
import axios from 'axios';


const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Axios instance for Supabase
const supabaseAPI = axios.create({
  baseURL: `${SUPABASE_URL}/rest/v1`,
  headers: {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
});

// ==========================================
// JSONPLACEHOLDER API
// ==========================================

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

export const fetchUsers = async () => {
  try {
    const response = await api.get('/users');
    return response.data;
  } catch (error) {
    console.error('Fetch Users Error:', error.message);
    throw error;
  }
};

// ==========================================
// READ - FETCH STUDENTS
// ==========================================

export const fetchStudents = async () => {
  try {
    const response = await supabaseAPI.get('/students', {
      params: {
        select: '*',
        order: 'id.asc',
      },
    });

    return response.data;
  } catch (error) {
    console.error(
      'Fetch Students Error:',
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message || error.message
    );
  }
};

// ==========================================
// CREATE - ADD STUDENT
// ==========================================

export const createStudent = async (student) => {
  try {
    const response = await supabaseAPI.post(
      '/students',
      student,
      {
        headers: {
          Prefer: 'return=representation',
        },
      }
    );

    return response.data[0];
  } catch (error) {
    console.error(
      'Create Student Error:',
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message || error.message
    );
  }
};

// ==========================================
// UPDATE - EDIT STUDENT
// ==========================================

export const updateStudent = async (id, updates) => {
  try {
    const response = await supabaseAPI.patch(
      `/students?id=eq.${id}`,
      updates,
      {
        headers: {
          Prefer: 'return=representation',
        },
      }
    );

    if (!response.data || response.data.length === 0) {
      throw new Error(`No student found with ID: ${id}`);
    }

    return response.data[0];
  } catch (error) {
    console.error(
      'Update Student Error:',
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message || error.message
    );
  }
};

// ==========================================
// DELETE - REMOVE STUDENT
// ==========================================

export const deleteStudent = async (id) => {
  try {
    const response = await supabaseAPI.delete(
      `/students?id=eq.${id}`,
      {
        headers: {
          Prefer: 'return=representation',
        },
      }
    );

    if (!response.data || response.data.length === 0) {
      throw new Error(`No student was deleted. Student ID: ${id}`);
    }

    console.log('Successfully deleted student:', id);

    return id;
  } catch (error) {
    console.error(
      'Delete Student Error:',
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message || error.message
    );
  }
};
