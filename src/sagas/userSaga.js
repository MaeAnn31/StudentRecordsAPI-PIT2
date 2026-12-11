
import {
  call,
  put,
  takeLatest,
  takeEvery,
} from 'redux-saga/effects';

import {
  fetchUsers,
  fetchStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../services/apiService';

import {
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
} from '../reducers/userReducer';

// Fetch users from JSONPlaceholder
function* handleFetchUsers() {
  try {
    const users = yield call(fetchUsers);
    yield put(fetchUsersSuccess(users));
  } catch (error) {
    yield put(fetchUsersFailure(error.message));
  }
}

// Load students from Supabase
function* handleFetchStudents() {
  try {
    const students = yield call(fetchStudents);
    yield put(fetchStudentsSuccess(students));
  } catch (error) {
    yield put(fetchStudentsFailure(error.message));
  }
}

// Create student in Supabase
function* handleCreateStudent(action) {
  try {
    const student = yield call(createStudent, action.payload);
    yield put(createStudentSuccess(student));
  } catch (error) {
    yield put(studentOperationFailure(error.message));
  }
}

// Update student in Supabase
function* handleUpdateStudent(action) {
  try {
    const { id, updates } = action.payload;
    const student = yield call(updateStudent, id, updates);
    yield put(updateStudentSuccess(student));
  } catch (error) {
    yield put(studentOperationFailure(error.message));
  }
}

// Delete student from Supabase
function* handleDeleteStudent(action) {
  try {
    const id = yield call(deleteStudent, action.payload);
    yield put(deleteStudentSuccess(id));
  } catch (error) {
    yield put(studentOperationFailure(error.message));
  }
}

// Watch all Redux actions
export default function* userSaga() {
  yield takeLatest(fetchUsersRequest.type, handleFetchUsers);
  yield takeLatest(fetchStudentsRequest.type, handleFetchStudents);

  yield takeEvery(createStudentRequest.type, handleCreateStudent);
  yield takeEvery(updateStudentRequest.type, handleUpdateStudent);
  yield takeEvery(deleteStudentRequest.type, handleDeleteStudent);
}
