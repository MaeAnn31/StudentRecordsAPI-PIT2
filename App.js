import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, ScrollView, StyleSheet,
  ActivityIndicator, SafeAreaView, StatusBar,
  TouchableOpacity, Alert, Platform,
} from 'react-native';

import { Provider, useDispatch, useSelector } from 'react-redux';
import store from './src/store/store';

import {
  fetchUsersRequest,
  fetchStudentsRequest,
  createStudentRequest,
  updateStudentRequest,
  deleteStudentRequest,
} from './src/reducers/userReducer';

const C = {
  navy: '#142B4A',
  teal: '#0D8582',
  bg: '#F3F6FA',
  white: '#FFFFFF',
  text: '#1E293B',
  muted: '#718096',
  border: '#E3EAF2',
  paleTeal: '#E7F7F6',
  paleBlue: '#EAF1FA',
  red: '#D94848',
  paleRed: '#FDECEC',
};

const UserListScreen = () => {
  const dispatch = useDispatch();
  const { users, students, loading, error } = useSelector(
    (state) => state.users
  );

  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  const clearForm = () => {
    setName('');
    setUsername('');
    setEmail('');
    setCourse('');
    setEditingId(null);
  };

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      const message = 'Please enter the student name and email.';
      Platform.OS === 'web'
        ? window.alert(message)
        : Alert.alert('Required Fields', message);
      return;
    }

    const studentData = {
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      course: course.trim(),
    };

    if (editingId !== null) {
      dispatch(updateStudentRequest({
        id: editingId,
        updates: studentData,
      }));
    } else {
      dispatch(createStudentRequest(studentData));
    }

    clearForm();
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setName(student.name || '');
    setUsername(student.username || '');
    setEmail(student.email || '');
    setCourse(student.course || '');
  };

  const handleDelete = (id) => {
    const confirmDelete = () => dispatch(deleteStudentRequest(id));

    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to delete this student?')) {
        confirmDelete();
      }
    } else {
      Alert.alert(
        'Delete Student',
        'Are you sure you want to delete this student?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: confirmDelete,
          },
        ]
      );
    }
  };

  const filteredStudents = students.filter((student) =>
    (student.name || '').toLowerCase().includes(search.toLowerCase())
  );

  const StatCard = ({ number, label, symbol, color }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color }]}>
        <Text style={styles.statSymbol}>{symbol}</Text>
      </View>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const SectionTitle = ({ title, subtitle, count }) => (
    <View style={styles.sectionHeading}>
      <View style={{ flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {count !== undefined && (
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{count}</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={C.navy} barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>SR</Text>
          </View>
          <Text style={styles.headerBadge}>MANAGEMENT PORTAL</Text>
        </View>

        <Text style={styles.headerTitle}>Student Records</Text>
        <Text style={styles.headerSubtitle}>
          API and Supabase Database Management
        </Text>
        <Text style={styles.headerDescription}>
          Manage student information in one place.
        </Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* DASHBOARD */}
        <View style={styles.dashboardHeading}>
          <View>
            <Text style={styles.eyebrow}>OVERVIEW</Text>
            <Text style={styles.dashboardTitle}>Dashboard</Text>
          </View>
          <View style={styles.readyBadge}>
            <Text style={styles.readyText}>● System Ready</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <StatCard
            number={students.length}
            label="Supabase Students"
            symbol="▤"
            color={C.paleTeal}
          />
          <StatCard
            number={users.length}
            label="API Users"
            symbol="↗"
            color={C.paleBlue}
          />
        </View>

        {/* DATA SOURCE BUTTONS */}
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Data Sources</Text>
          <Text style={styles.subtitle}>Refresh your records</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: C.navy }]}
              onPress={() => dispatch(fetchUsersRequest())}
              disabled={loading}
            >
              <Text style={styles.buttonText}>↻ Fetch API</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: C.teal }]}
              onPress={() => dispatch(fetchStudentsRequest())}
              disabled={loading}
            >
              <Text style={styles.buttonText}>▤ Load Supabase</Text>
            </TouchableOpacity>
          </View>
        </View>

        {loading && (
          <View style={styles.loadingBox}>
            <ActivityIndicator color={C.teal} />
            <Text style={styles.loadingText}>Processing records...</Text>
          </View>
        )}

        {!!error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>Error: {error}</Text>
          </View>
        )}

        {/* ADD / EDIT FORM */}
        <View style={styles.formCard}>
          <View style={styles.formHeading}>
            <View style={styles.formIcon}>
              <Text style={styles.formIconText}>
                {editingId !== null ? '✎' : '+'}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>
                {editingId !== null ? 'Edit Student' : 'Add New Student'}
              </Text>
              <Text style={styles.subtitle}>
                Enter the student information below.
              </Text>
            </View>
          </View>

          <Text style={styles.inputLabel}>FULL NAME *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter student name"
            placeholderTextColor="#9AA7B7"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.inputLabel}>USERNAME</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter username"
            placeholderTextColor="#9AA7B7"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <Text style={styles.inputLabel}>EMAIL ADDRESS *</Text>
          <TextInput
            style={styles.input}
            placeholder="student@example.com"
            placeholderTextColor="#9AA7B7"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.inputLabel}>COURSE / PROGRAM</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. BS Information Technology"
            placeholderTextColor="#9AA7B7"
            value={course}
            onChangeText={setCourse}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {editingId !== null ? 'Save Changes' : '+ Add Student'}
              </Text>
            </TouchableOpacity>

            {editingId !== null && (
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={clearForm}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>

          <Text style={styles.requiredNote}>* Required fields</Text>
        </View>

        {/* SUPABASE STUDENTS */}
        <SectionTitle
          title="Supabase Students"
          subtitle="Records stored in your database"
          count={students.length}
        />

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search student by name..."
            placeholderTextColor="#9AA7B7"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {filteredStudents.map((student) => (
          <View key={student.id} style={styles.recordCard}>
            <View style={styles.recordTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(student.name || 'S').charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.studentName}>
                  {student.name || 'Unnamed Student'}
                </Text>
                <Text style={styles.usernameText}>
                  @{student.username || 'no-username'}
                </Text>
              </View>

              <View style={styles.databaseTag}>
                <Text style={styles.tagText}>SUPABASE</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.info}>
              <Text style={styles.infoLabel}>Email: </Text>
              {student.email || 'N/A'}
            </Text>
            <Text style={styles.info}>
              <Text style={styles.infoLabel}>Course: </Text>
              {student.course || 'N/A'}
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleEdit(student)}
              >
                <Text style={styles.editText}>✎ Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(student.id)}
                disabled={loading}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {!loading && filteredStudents.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>▤</Text>
            <Text style={styles.emptyTitle}>
              {students.length === 0
                ? 'No student records yet'
                : 'No matching students'}
            </Text>
            <Text style={styles.emptyText}>
              {students.length === 0
                ? 'Load Supabase to view saved records, or add a new student using the form above.'
                : 'Try searching with a different student name.'}
            </Text>
          </View>
        )}

        {/* API USERS */}
        <SectionTitle
          title="Retrieved API Users"
          subtitle="Sample data from JSONPlaceholder"
          count={users.length}
        />

        {users.map((user) => (
          <View key={user.id} style={styles.recordCard}>
            <View style={styles.recordTop}>
              <View style={[styles.avatar, styles.apiAvatar]}>
                <Text style={[styles.avatarText, { color: C.navy }]}>
                  {(user.name || 'U').charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.studentName}>{user.name}</Text>
                <Text style={styles.usernameText}>@{user.username}</Text>
              </View>

              <View style={styles.apiTag}>
                <Text style={[styles.tagText, { color: C.navy }]}>API</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.info}>
              <Text style={styles.infoLabel}>Email: </Text>
              {user.email}
            </Text>
            <Text style={styles.info}>
              <Text style={styles.infoLabel}>Address: </Text>
              {user.address
                ? `${user.address.street}, ${user.address.city}`
                : 'N/A'}
            </Text>
            <Text style={styles.info}>
              <Text style={styles.infoLabel}>Company: </Text>
              {user.company ? user.company.name : 'N/A'}
            </Text>
          </View>
        ))}

        {!loading && users.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No API users loaded</Text>
            <Text style={styles.emptyText}>
              Tap Fetch API to retrieve the sample users.
            </Text>
          </View>
        )}

        <Text style={styles.footer}>
          STUDENT RECORDS MANAGEMENT • API + SUPABASE
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <UserListScreen />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },
  header: {
    backgroundColor: C.navy,
    paddingHorizontal: 22,
    paddingTop: Platform.OS === 'android' ? 28 : 18,
    paddingBottom: 26,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: C.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: C.white,
    fontWeight: '900',
    fontSize: 15,
    letterSpacing: 1,
  },
  headerBadge: {
    color: '#DCE8F4',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    backgroundColor: 'rgba(255,255,255,0.10)',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  headerTitle: {
    color: C.white,
    fontSize: 28,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: '#B8CCDF',
    fontSize: 13,
    marginTop: 6,
  },
  headerDescription: {
    color: '#8FA9C3',
    fontSize: 12,
    marginTop: 12,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 17,
    paddingBottom: 35,
  },
  dashboardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  eyebrow: {
    color: C.teal,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  dashboardTitle: {
    color: C.text,
    fontSize: 22,
    fontWeight: '800',
  },
  readyBadge: {
    backgroundColor: '#E7F5EF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  readyText: {
    color: '#16845B',
    fontSize: 10,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 11,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
    minHeight: 120,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statSymbol: {
    color: C.navy,
    fontSize: 17,
    fontWeight: '800',
  },
  statNumber: {
    color: C.navy,
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    color: C.muted,
    fontSize: 11,
    marginTop: 2,
    fontWeight: '600',
  },
  panel: {
    backgroundColor: C.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    padding: 15,
    marginBottom: 14,
  },
  panelTitle: {
    color: C.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    minHeight: 45,
    borderRadius: 11,
    paddingHorizontal: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: C.white,
    fontSize: 12,
    fontWeight: '800',
  },
  loadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.paleTeal,
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  loadingText: {
    color: C.teal,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 9,
  },
  errorBox: {
    backgroundColor: C.paleRed,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: C.red,
    fontSize: 12,
  },
  formCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    marginBottom: 20,
  },
  formHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 17,
  },
  formIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: C.paleTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  formIconText: {
    color: C.teal,
    fontSize: 22,
    fontWeight: '700',
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 12,
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 17,
    fontWeight: '800',
  },
  inputLabel: {
    color: '#52647A',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    marginBottom: 13,
    color: C.text,
    fontSize: 13,
  },
  saveButton: {
    flex: 1,
    backgroundColor: C.teal,
    borderRadius: 10,
    padding: 13,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#64748B',
    borderRadius: 10,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  requiredNote: {
    color: '#91A0B1',
    fontSize: 10,
    marginTop: 10,
  },
  countBadge: {
    minWidth: 32,
    height: 30,
    borderRadius: 10,
    paddingHorizontal: 9,
    backgroundColor: C.paleTeal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    color: C.teal,
    fontWeight: '800',
    fontSize: 12,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 11,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchIcon: {
    color: C.muted,
    fontSize: 22,
    marginRight: 7,
  },
  searchInput: {
    flex: 1,
    color: C.text,
    fontSize: 12,
    paddingVertical: 12,
  },
  recordCard: {
    backgroundColor: C.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: C.border,
    padding: 14,
    marginBottom: 11,
  },
  recordTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: C.paleTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: C.teal,
    fontSize: 16,
    fontWeight: '800',
  },
  apiAvatar: {
    backgroundColor: C.paleBlue,
  },
  studentName: {
    color: C.navy,
    fontSize: 13,
    fontWeight: '800',
  },
  usernameText: {
    color: C.muted,
    fontSize: 11,
    marginTop: 3,
  },
  databaseTag: {
    backgroundColor: C.paleTeal,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 5,
  },
  tagText: {
    color: C.teal,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  apiTag: {
    backgroundColor: C.paleBlue,
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#EDF1F5',
    marginVertical: 12,
  },
  info: {
    color: '#526174',
    fontSize: 11,
    lineHeight: 18,
    marginBottom: 4,
  },
  infoLabel: {
    color: C.navy,
    fontWeight: '800',
  },
  editButton: {
    flex: 1,
    backgroundColor: C.paleBlue,
    borderRadius: 9,
    padding: 10,
    alignItems: 'center',
  },
  editText: {
    color: C.navy,
    fontSize: 11,
    fontWeight: '800',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: C.paleRed,
    borderRadius: 9,
    padding: 10,
    alignItems: 'center',
  },
  deleteText: {
    color: C.red,
    fontSize: 11,
    fontWeight: '800',
  },
  emptyState: {
    backgroundColor: C.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: C.border,
    borderStyle: 'dashed',
    padding: 22,
    alignItems: 'center',
    marginBottom: 10,
  },
  emptyIcon: {
    color: C.teal,
    fontSize: 25,
    marginBottom: 8,
  },
  emptyTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  emptyText: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 6,
  },
  footer: {
    color: '#9AA7B7',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
});