import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

const UserCard = ({ user }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{user.name}</Text>

      <Text style={styles.username}>
        @{user.username}
      </Text>

      <View style={styles.divider} />

      <Text style={styles.info}>
        Email: {user.email}
      </Text>

      <Text style={styles.info}>
        Address: {user.address.street}, {user.address.city}
      </Text>

      <Text style={styles.info}>
        Company: {user.company.name}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#cca6c7',
    padding: 16,
    marginBottom: 14,
    borderRadius: 14,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E9D5FF',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4c2f04',
  },

  username: {
    fontSize: 13,
    color: '#980921',
    marginTop: 3,
  },

  divider: {
    height: 1,
    backgroundColor: '#c2a9dd',
    marginVertical: 12,
  },

  info: {
    fontSize: 13,
    color: '#946464',
    marginBottom: 7,
  },
});

export default UserCard;