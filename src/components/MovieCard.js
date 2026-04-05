import React from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useWishlist } from '../context/WishlistContext';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export default function MovieCard({ movie }) {
  const navigation = useNavigation();
  const { toggleWishlist, toggleLike, isWishlisted, isLiked } = useWishlist();

  const posterUri = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('MovieDetail', { movie })}
    >
      {/* Poster */}
      {posterUri ? (
        <Image source={{ uri: posterUri }} style={styles.poster} resizeMode="cover" />
      ) : (
        <View style={[styles.poster, styles.noPoster]}>
          <Ionicons name="film-outline" size={40} color="#555" />
        </View>
      )}

      {/* Rating - top left */}
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={10} color="#FFD700" />
        <Text style={styles.ratingText}>{movie.vote_average?.toFixed(1)}</Text>
      </View>

      {/* Heart + Bookmark - top right ON image */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={(e) => { e.stopPropagation(); toggleLike(movie.id); }}
        >
          <Ionicons
            name={isLiked(movie.id) ? 'heart' : 'heart-outline'}
            size={18}
            color={isLiked(movie.id) ? '#E74C3C' : '#fff'}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={(e) => { e.stopPropagation(); toggleWishlist(movie); }}
        >
          <Ionicons
            name={isWishlisted(movie.id) ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={isWishlisted(movie.id) ? '#F39C12' : '#fff'}
          />
        </TouchableOpacity>
      </View>

      {/* Title + Year */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{movie.title}</Text>
        <Text style={styles.year}>{movie.release_date?.substring(0, 4) ?? '—'}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#1a1a1a',
  },
  poster: { width: '100%', height: CARD_WIDTH * 1.5 },
  noPoster: { backgroundColor: '#222', justifyContent: 'center', alignItems: 'center' },

  ratingBadge: {
    position: 'absolute', top: 8, left: 8,
    backgroundColor: 'rgba(0,0,0,0.75)',
    borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3,
    flexDirection: 'row', alignItems: 'center', gap: 3,
  },
  ratingText: { color: '#FFD700', fontSize: 11, fontWeight: '700' },

  actions: { position: 'absolute', top: 8, right: 8, gap: 6 },
  actionBtn: {
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: 20, padding: 6,
  },

  info: { padding: 8 },
  title: { color: '#fff', fontSize: 13, fontWeight: '600', lineHeight: 18 },
  year: { color: '#888', fontSize: 11, marginTop: 2 },
});