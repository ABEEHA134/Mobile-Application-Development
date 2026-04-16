import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [sapId, setSapId] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, signup } = useAuth();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    setLoading(true);
    login(email, password)
      .then(() => setLoading(false))
      .catch((error) => {
        setLoading(false);
        Alert.alert('Login Failed', error.message);
      });
  };

  const handleSignup = async () => {
    if (!email || !password || !name || !sapId) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      await signup(email, password, name, sapId);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      Alert.alert('Signup Failed', error.message);
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/474x/50/15/b1/5015b13da2059daeb3dd296ffd3ec5d8.jpg' }}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <View style={{
          backgroundColor: 'rgba(0,0,0,0.82)',
          margin: 20,
          borderRadius: 28,
          padding: 28,
          backdropFilter: 'blur(10px)',
        }}>
          <Text style={{
            fontSize: 34,
            fontWeight: '700',
            color: '#cf6b6b',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </Text>
          <Text style={{
            textAlign: 'center',
            color: '#b25151',
            marginBottom: 32,
            fontSize: 14,
          }}>
            {isLogin ? 'Login to continue' : 'Sign up to get started'}
          </Text>

          {!isLogin && (
            <>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, paddingHorizontal: 14 }}>
                <Icon name="person" size={22} color="#dacfcf" />
                <TextInput
                  placeholder="Full Name"
                  placeholderTextColor="#edecec"
                  value={name}
                  onChangeText={setName}
                  style={{ flex: 1, padding: 14, color: '#986565', fontSize: 15, marginLeft: 12 }}
                />
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, paddingHorizontal: 14 }}>
                <Icon name="badge" size={22} color="#af9d9f" />
                <TextInput
                  placeholder="SAP ID"
                  placeholderTextColor="#AAAAAA"
                  value={sapId}
                  onChangeText={setSapId}
                  style={{ flex: 1, padding: 14, color: '#955e5e', fontSize: 15, marginLeft: 12 }}
                />
              </View>
            </>
          )}

          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, paddingHorizontal: 14 }}>
            <Icon name="email" size={22} color="#ddd0d0" />
            <TextInput
              placeholder="Email"
              placeholderTextColor="#feecec"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{ flex: 1, padding: 14, color: '#FFFFFF', fontSize: 15, marginLeft: 12 }}
            />
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 28, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, paddingHorizontal: 14 }}>
            <Icon name="lock" size={22} color="#d5c0c0" />
            <TextInput
              placeholder="Password"
              placeholderTextColor="#AAAAAA"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={{ flex: 1, padding: 14, color: '#FFFFFF', fontSize: 15, marginLeft: 12 }}
            />
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: '#9a4040',
              paddingVertical: 16,
              borderRadius: 14,
              alignItems: 'center',
            }}
            onPress={isLogin ? handleLogin : handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={{ color: '', fontSize: 16, fontWeight: '600' }}>
                {isLogin ? 'Login' : 'Sign Up'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={{ marginTop: 20, alignItems: 'center' }}>
            <Text style={{ color: '#953b3b', fontSize: 14 }}>
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}