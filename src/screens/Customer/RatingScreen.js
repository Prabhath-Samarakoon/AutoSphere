import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  FadeInDown,
  ZoomIn,
} from 'react-native-reanimated';

import { Colors } from '../../theme';
import { DRIVER } from '../../data/driver';
import { styles } from './RatingScreen.styles';

const QUICK_TAGS = [
  'Safe Driver',
  'Friendly',
  'Professional',
  'Clean Vehicle',
  'On Time'
];

function StarButton({ index, rating, onPress, scaleValue, getStarColor }) {
  const animatedStarStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleValue.value }],
    };
  });

  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      onPress={() => onPress(index)}
      style={styles.starButton}
    >
      <Animated.View style={animatedStarStyle}>
        <Ionicons 
          name={index < rating ? "star" : "star-outline"} 
          size={44} 
          color={getStarColor(index, rating)} 
        />
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function RatingScreen({ route, navigation }) {
  const driver = route.params?.driver || DRIVER;

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Star animations
  const starScales = [
    useSharedValue(1),
    useSharedValue(1),
    useSharedValue(1),
    useSharedValue(1),
    useSharedValue(1),
  ];

  const getStarColor = (starIndex, currentRating) => {
    if (starIndex >= currentRating) return Colors.grayLight;
    // 1 star = red, 2 stars = orange, 3 stars = yellow, 4 stars = light green, 5 stars = green
    switch (currentRating) {
      case 1: return '#EF4444'; // Red
      case 2: return '#F97316'; // Orange
      case 3: return '#FACC15'; // Yellow
      case 4: return '#84CC16'; // Light Green
      case 5: return '#22C55E'; // Green
      default: return Colors.grayLight;
    }
  };

  const handleRate = (index) => {
    setRating(index + 1);
    
    // Scale animation feedback on the selected star
    starScales[index].value = withSequence(
      withSpring(1.5, { damping: 10 }),
      withSpring(1)
    );
  };

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigation.navigate('CustomerHome');
    }, 1500);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Custom Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => navigation.navigate('CustomerHome')}
          >
            <Ionicons name="close" size={28} color={Colors.black} />
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <Animated.View entering={FadeInDown.duration(400)} style={styles.heroSection}>
          <Text style={styles.heroTitle}>⭐ Rate Your Ride</Text>
          <Text style={styles.heroSubtitle}>Your feedback helps improve AutoSphere</Text>
        </Animated.View>

        {/* Driver Summary Card */}
        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.driverCard}>
          <Image source={{ uri: driver.photo || 'https://via.placeholder.com/150' }} style={styles.driverAvatar} />
          
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="#D97706" />
            <Text style={styles.ratingText}>{driver.rating}</Text>
          </View>

          <View style={styles.driverInfo}>
            <View style={styles.driverNameRow}>
              <Text style={styles.driverName}>{driver.name}</Text>
            </View>
            <View style={styles.vehicleRow}>
              <Ionicons name="car" size={16} color={Colors.gray} />
              <Text style={styles.vehicleText}>{driver.vehicleColor} • {driver.vehicle}</Text>
            </View>
            <View style={styles.plateContainer}>
              <Text style={styles.plateText}>{driver.plate}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Rating Section */}
        <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.ratingSection}>
          <View style={styles.starsContainer}>
            {[0, 1, 2, 3, 4].map((index) => (
              <StarButton
                key={index}
                index={index}
                rating={rating}
                onPress={handleRate}
                scaleValue={starScales[index]}
                getStarColor={getStarColor}
              />
            ))}
          </View>
        </Animated.View>

        {/* Quick Tags Section (Visible only after rating) */}
        {rating > 0 && (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.tagsSection}>
            <Text style={styles.tagsTitle}>What stood out?</Text>
            <View style={styles.tagsContainer}>
              {QUICK_TAGS.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <TouchableOpacity
                    key={tag}
                    style={[styles.tagChip, isSelected && styles.tagChipSelected]}
                    activeOpacity={0.7}
                    onPress={() => toggleTag(tag)}
                  >
                    <Text style={[styles.tagText, isSelected && styles.tagTextSelected]}>
                      {tag}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>
        )}

        {/* Comment Section */}
        <Animated.View entering={FadeInDown.duration(400).delay(300)} style={styles.commentSection}>
          <View style={styles.commentHeader}>
            <Text style={styles.commentLabel}>Add a comment</Text>
            <Text style={styles.charCount}>{comment.length}/200</Text>
          </View>
          <TextInput
            style={styles.commentInput}
            placeholder="Tell us about your experience..."
            placeholderTextColor={Colors.gray}
            multiline
            maxLength={200}
            numberOfLines={4}
            value={comment}
            onChangeText={setComment}
            textAlignVertical="top"
          />
        </Animated.View>

      </ScrollView>

      {/* Sticky Submit Button */}
      <Animated.View entering={FadeInDown.duration(400).delay(400)} style={styles.bottomContainer}>
        <TouchableOpacity 
          style={[styles.submitButton, rating === 0 && styles.submitButtonDisabled]}
          activeOpacity={0.8}
          onPress={handleSubmit}
          disabled={rating === 0}
        >
          <Ionicons name="star" size={20} color={Colors.white} />
          <Text style={styles.submitButtonText}>Submit Rating</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Success Modal */}
      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <Animated.View entering={ZoomIn.duration(300)} style={styles.modalCard}>
            <View style={styles.modalIconContainer}>
              <Ionicons name="checkmark" size={40} color={Colors.success} />
            </View>
            <Text style={styles.modalTitle}>Thank You!</Text>
            <Text style={styles.modalMessage}>
              Your feedback helps improve AutoSphere.
            </Text>
          </Animated.View>
        </View>
      </Modal>
      
    </KeyboardAvoidingView>
  );
}
