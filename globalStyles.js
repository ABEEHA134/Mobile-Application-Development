import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StatusBar,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { globalStyles, lightTheme, darkTheme } from '../styles/globalStyles';

export default function EditProfileScreen({ navigation }) {
  const { user, updateStudentData } = useAuth();
  const { isDarkMode } = useTheme();
  const theme = isDarkMode ? darkTheme : lightTheme;
  const styles = globalStyles(theme);

  const [name, setName] = useState(user?.name || '');
  const [semester, setSemester] = useState(user?.semester || '');
  const [gpa, setGpa] = useState(user?.gpa || '');
  const [cgpa, setCgpa] = useState(user?.cgpa || '');
  const [profilePic, setProfilePic] = useState(user?.profilePic || '');
  const [loading, setLoading] = useState(false);

  const profilePics = [
    'https://randomuser.me/api/portraits/men/1.jpg',
    'https://randomuser.me/api/portraits/women/1.jpg',
    'https://randomuser.me/api/portraits/men/2.jpg',
    'https://randomuser.me/api/portraits/women/2.jpg',
  ];

  const handleUpdate = async () => {
    if (!name || !semester || !gpa || !cgpa) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      await updateStudentData({ name, semester, gpa, cgpa, profilePic });
      setLoading(false);
      Alert.alert('Success', 'Profile updated');
      navigation.goBack();
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', 'Update failed');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Text style={styles.title}>Edit Profile</Text>

      <View style={[styles.card, { alignItems: 'center' }]}>
        <Image source={{ uri: profilePic }} style={{ width: 100, height: 100, borderRadius: 50, marginBottom: 12, borderWidth: 2, borderColor: theme.primary }} />
        <Text style={{ color: theme.text, marginBottom: 12, fontWeight: '500' }}>Profile Picture</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {profilePics.map((pic, idx) => (
            <TouchableOpacity key={idx} onPress={() => setProfilePic(pic)} style={{ marginRight: 12, borderWidth: profilePic === pic ? 2 : 0, borderColor: theme.primary, borderRadius: 40, padding: 2 }}>
              <Image source={{ uri: pic }} style={{ width: 55, height: 55, borderRadius: 27 }} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.card}>
        <View style={{ marginBottom: 16 }}>
          <Text style={{ color: theme.text, marginBottom: 6, fontWeight: '500' }}>Full Name</Text>
          <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} placeholderTextColor={theme.border} />
        </View>
        <View style={{ marginBottom: 16 }}>
          <Text style={{ color: theme.text, marginBottom: 6, fontWeight: '500' }}>Semester</Text>
          <TextInput placeholder="Semester" value={semester} onChangeText={setSemester} style={styles.input} placeholderTextColor={theme.border} />
        </View>
        <View style={{ marginBottom: 16 }}>
          <Text style={{ color: theme.text, marginBottom: 6, fontWeight: '500' }}>GPA</Text>
          <TextInput placeholder="GPA" value={gpa} onChangeText={setGpa} keyboardType="numeric" style={styles.input} placeholderTextColor={theme.border} />
        </View>
        <View>
          <Text style={{ color: theme.text, marginBottom: 6, fontWeight: '500' }}>CGPA</Text>
          <TextInput placeholder="CGPA" value={cgpa} onChangeText={setCgpa} keyboardType="numeric" style={styles.input} placeholderTextColor={theme.border} />
        </View>
      </View>

      <TouchableOpacity style={[styles.button, { marginBottom: 30 }]} onPress={handleUpdate} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Saving...' : 'Save Changes'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}