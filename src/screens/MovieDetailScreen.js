import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, StyleSheet, ScrollView,
  TouchableOpacity, ActivityIndicator, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWishlist } from '../context/WishlistContext';
import { fetchMovies } from '../constants/api';

const { width, height } = Dimensions.get('window');

export default function MovieDetailScreen({ route, navigation }) {
  const { movie } = route.params;
  const { toggleWishlist, toggleLike, isWishlisted, isLiked } = useWishlist();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies(`/movie/${movie.id}`, { append_to_response: 'credits' })
      .then((data) => setDetails(data))
      .catch(() => setDetails(null))
      .finally(() => setLoading(false));
  }, [movie.id]);

  const backdropUri = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const posterUri = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const genres = details?.genres?.map((g) => g.name).join(' • ') ?? '';
  const runtime = details?.runtime
    ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
    : '';
  const director = details?.credits?.crew?.find((c) => c.job === 'Director')?.name ?? '';
  const cast = details?.credits?.cast?.slice(0, 6).map((c) => c.name).join(', ') ?? '';

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Backdrop */}
        <View style={styles.backdropWrap}>
          {backdropUri ? (
            <Image source={{ uri: backdropUri }} style={styles.backdrop} resizeMode="cover" />
          ) : (
            <View style={[styles.backdrop, styles.noBackdrop]} />
          )}
          {/* Gradient overlay */}
          <View style={styles.backdropOverlay} />

          {/* Back button */}
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          {/* Action buttons */}
          <View style={styles.topActions}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => toggleLike(movie.id)}>
              <Ionicons
                name={isLiked(movie.id) ? 'heart' : 'heart-outline'}
                size={22}
                color={isLiked(movie.id) ? '#E74C3C' : '#fff'}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => toggleWishlist(movie)}>
              <Ionicons
                name={isWishlisted(movie.id) ? 'bookmark' : 'bookmark-outline'}
                size={22}
                color={isWishlisted(movie.id) ? '#F39C12' : '#fff'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Poster + Info */}
          <View style={styles.mainRow}>
            {posterUri && (
              <Image source={{ uri: posterUri }} style={styles.poster} resizeMode="cover" />
            )}
            <View style={styles.mainInfo}>
              <Text style={styles.title}>{movie.title}</Text>

              {/* Rating */}
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text style={styles.rating}>
                  {movie.vote_average?.toFixed(1)}
                  <Text style={styles.ratingMax}> / 10</Text>
                </Text>
              </View>

              {runtime !== '' && (
                <View style={styles.metaRow}>
                  <Ionicons name="time-outline" size={13} color="#888" />
                  <Text style={styles.metaText}>{runtime}</Text>
                </View>
              )}

              <Text style={styles.releaseDate}>
                {movie.release_date?.substring(0, 4) ?? '—'}
              </Text>

              {genres !== '' && (
                <Text style={styles.genres} numberOfLines={3}>{genres}</Text>
              )}
            </View>
          </View>

          {/* Overview */}
          {movie.overview ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Overview</Text>
              <Text style={styles.overview}>{movie.overview}</Text>
            </View>
          ) : null}

          {loading ? (
            <ActivityIndicator color="#E50914" style={{ marginTop: 20 }} />
          ) : (
            <>
              {director !== '' && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Director</Text>
                  <Text style={styles.sectionText}>{director}</Text>
                </View>
              )}
              {cast !== '' && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Cast</Text>
                  <Text style={styles.sectionText}>{cast}</Text>
                </View>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },

  backdropWrap: { width, height: height * 0.38, position: 'relative' },
  backdrop: { width: '100%', height: '100%' },
  noBackdrop: { backgroundColor: '#1a1a1a' },
  backdropOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  backBtn: {
    position: 'absolute', top: 48, left: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 20, padding: 8,
  },
  topActions: {
    position: 'absolute', top: 48, right: 16,
    flexDirection: 'row', gap: 10,
  },
  actionBtn: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 20, padding: 8,
  },

  content: { padding: 16 },

  mainRow: { flexDirection: 'row', gap: 14, marginBottom: 20 },
  poster: {
    width: 110, height: 165,
    borderRadius: 10,
    marginTop: -50,
    borderWidth: 2, borderColor: '#222',
  },
  mainInfo: { flex: 1, paddingTop: 8 },
  title: { color: '#fff', fontSize: 18, fontWeight: '800', lineHeight: 24, marginBottom: 8 },

  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 6 },
  rating: { color: '#FFD700', fontSize: 15, fontWeight: '700' },
  ratingMax: { color: '#888', fontSize: 12, fontWeight: '400' },

  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  metaText: { color: '#888', fontSize: 13 },

  releaseDate: { color: '#888', fontSize: 13, marginBottom: 6 },
  genres: { color: '#aaa', fontSize: 12, lineHeight: 18 },

  section: { marginBottom: 16 },
  sectionTitle: {
    color: '#E50914', fontSize: 13, fontWeight: '700',
    letterSpacing: 1, marginBottom: 6, textTransform: 'uppercase',
  },
  overview: { color: '#ccc', fontSize: 14, lineHeight: 22 },
  sectionText: { color: '#ccc', fontSize: 14, lineHeight: 22 },
});