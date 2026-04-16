import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const defaultStudentData = {
    name: 'Abeeha',
    sapId: '58893',
    semester: '4th Semester',
    gpa: '3.82',
    cgpa: '3.75',
    profilePic: 'https://randomuser.me/api/portraits/men/1.jpg',
    email: 'abeeha@gmail.com',
    password: '123456',
    courses: [
      { id: 1, name: 'English', timing: 'Mon/Wed 10:00 AM', instructor: ' Ma`am Ambreen', room: 'Room 201', credits: 3 },
      { id: 2, name: 'Urdu', timing: 'Tue/Thu 11:00 AM', instructor: 'Prof. Samina', room: 'Room 105', credits: 3 },
      { id: 3, name: 'Maths', timing: 'Mon/Wed 02:00 PM', instructor: 'Prof. Kausar', room: 'Room 308', credits: 4 },
      { id: 4, name: 'Science', timing: 'Tue/Thu 03:00 PM', instructor: 'Ma`am amber', room: 'Room 112', credits: 3 },
      { id: 5, name: 'MAD', timing: 'Friday 10:00 AM', instructor: 'Ma`am roheena', room: 'Room 205', credits: 3 },
      { id: 6, name: 'Database', timing: 'Mon/Wed 04:00 PM', instructor: 'Ma`am faria', room: 'Room 309', credits: 3 },
      { id: 7, name: 'Human Computer Interaction', timing: 'Tue/Thu 01:00 PM', instructor: 'amber', room: 'Room 107', credits: 4 },
    ]
  };

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.log('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = (email, password) => {
    return new Promise(async (resolve, reject) => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          if (userData.email === email && userData.password === password) {
            setUser(userData);
            resolve(userData);
          } else {
            reject({ message: 'Invalid email or password' });
          }
        } else {
          reject({ message: 'No account found. Please sign up first.' });
        }
      } catch (error) {
        reject({ message: 'Something went wrong' });
      }
    });
  };

  const signup = async (email, password, name, sapId) => {
    try {
      const newUser = {
        ...defaultStudentData,
        email: email,
        password: password,
        name: name,
        sapId: sapId,
      };
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      return newUser;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
  };

  const updateStudentData = async (updatedData) => {
    const newData = { ...user, ...updatedData };
    await AsyncStorage.setItem('user', JSON.stringify(newData));
    setUser(newData);
  };

  const resetAllData = async () => {
    await AsyncStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      signup,
      logout,
      updateStudentData,
      resetAllData
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);