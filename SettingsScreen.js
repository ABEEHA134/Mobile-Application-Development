import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function CourseDetailScreen({ route, navigation }) {
  const { course } = route.params;
  const { isDarkMode } = useTheme();

  // Colors from HomeScreen
  const colors = {
    bg: isDarkMode ? '#681431' : '#F8FAFC',
    card: isDarkMode ? '#8a5165' : '#FFFFFF',
    text: isDarkMode ? '#E2E8F0' : '#681431',
    subText: '#b08c98',
    primary: '#681431',
    accent: '#bf6383',
  };

  const cardStyle = {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    elevation: 5,
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
    >
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {/* HEADER CARD */}
      <View style={[cardStyle, { alignItems: 'center', paddingVertical: 24 }]}>
        <View
          style={{
            backgroundColor: colors.accent,
            paddingHorizontal: 12,
            paddingVertical: 4,
            borderRadius: 12,
            marginBottom: 16,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>
            Course Details
          </Text>
        </View>
        <Text
          style={{ color: colors.text, fontWeight: 'bold', fontSize: 22, textAlign: 'center' }}
        >
          {course.name}
        </Text>
      </View>

      {/* INFORMATION CARD */}
      <View style={cardStyle}>
        <Text style={{ color: colors.text, fontWeight: 'bold', marginBottom: 8 }}>
          Information
        </Text>

        {[
          { label: 'Timings', value: course.timing },
          { label: 'Instructor', value: course.instructor },
          { label: 'Room', value: course.room },
          { label: 'Credits', value: `${course.credits} Hours` },
        ].map((item, i) => (
          <View
            key={i}
            style={{
              flexDirection: 'row',
              marginBottom: i < 3 ? 16 : 0,
              alignItems: 'center',
            }}
          >
            <View style={{ marginRight: 12 }}></View>
            <View>
              <Text style={{ color: colors.subText, fontSize: 12 }}>{item.label}</Text>
              <Text style={{ color: colors.text, fontWeight: '600' }}>{item.value}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* DESCRIPTION CARD */}
      <View style={cardStyle}>
        <Text style={{ color: colors.text, fontWeight: 'bold', marginBottom: 8 }}>
          Description
        </Text>
        <Text style={{ color: colors.text, opacity: 0.8, lineHeight: 22 }}>
          This course covers {course.name} with practical examples and real-world projects.
        </Text>
      </View>

      {/* BACK BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          backgroundColor: colors.primary,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          borderRadius: 15,
          marginTop: 10,
          marginBottom: 30,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}