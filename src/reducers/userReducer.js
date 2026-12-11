
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  students: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,

  reducers: {
    // Fetch API users
    fetchUsersRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    fetchUsersSuccess: (state, action) => {
      state.loading = false;
      state.users = action.payload;
    },

    fetchUsersFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Load Supabase students
    fetchStudentsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    fetchStudentsSuccess: (state, action) => {
      state.loading = false;
      state.students = action.payload;
    },

    fetchStudentsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create student
    createStudentRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    createStudentSuccess: (state, action) => {
      state.loading = false;
      state.students.push(action.payload);
    },

    // Update student
    updateStudentRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    updateStudentSuccess: (state, action) => {
      state.loading = false;

      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    // Delete student
    deleteStudentRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    deleteStudentSuccess: (state, action) => {
      state.loading = false;

      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },

    // Handle CRUD errors
    studentOperationFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFailure,
  fetchStudentsRequest,
  fetchStudentsSuccess,
  fetchStudentsFailure,
  createStudentRequest,
  createStudentSuccess,
  updateStudentRequest,
  updateStudentSuccess,
  deleteStudentRequest,
  deleteStudentSuccess,
  studentOperationFailure,
} = userSlice.actions;

export default userSlice.reducer;
