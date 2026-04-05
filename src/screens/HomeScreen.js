import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, FlatList, StyleSheet,
  ActivityIndicator, SafeAreaView, TouchableOpacity,
  Modal, Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MovieCard from '../components/MovieCard';
import { useMovies, useSearch } from '../hooks/useMovies';

const FILTERS = [
  { key: 'popular',     label: 'Popular' },
  { key: 'now_playing', label: 'Now Playing' },
  { key: 'upcoming',    label: 'Upcoming' },
  { key: 'top_rated',   label: 'Top Rated' },
];

export default function HomeScreen() {
  const [filter, setFilter] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
  const dropdownBtnRef = useRef(null);

  const { movies, loading } = useMovies(filter);
  const { results, loading: searching } = useSearch(searchQuery);

  const displayMovies = searchQuery.trim() ? results : movies;
  const isLoading = searchQuery.trim() ? searching : loading;
  const activeLabel = FILTERS.find((f) => f.key === filter)?.label ?? 'Popular';

  const openDropdown = () => {
    dropdownBtnRef.current?.measure((fx, fy, w, h, px, py) => {
      setDropdownPos({ top: py + h + 4, left: px, width: Math.max(w, 160) });
      setDropdownOpen(true);
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoMini}>
            <Text style={styles.logoM}>M</Text>
          </View>
          <Text style={styles.logoText}>MOVIX</Text>
        </View>
      </View>

      {/* Search + Dropdown row */}
      <View style={styles.searchRow}>
        <View style={styles.searchWrap}>
          <Ionicons name="search" size={16} color="#888" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies..."
            placeholderTextColor="#555"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={16} color="#888" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          ref={dropdownBtnRef}
          style={styles.dropdownBtn}
          onPress={openDropdown}
        >
          <Text style={styles.dropdownBtnText} numberOfLines={1}>
            {activeLabel}
          </Text>
          <Ionicons
            name={dropdownOpen ? 'chevron-up' : 'chevron-down'}
            size={14}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      {/* Dropdown Modal */}
      <Modal
        visible={dropdownOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setDropdownOpen(false)}>
          <View style={[styles.dropdownMenu, {
            top: dropdownPos.top,
            left: dropdownPos.left,
            minWidth: dropdownPos.width,
          }]}>
            {FILTERS.map((f) => (
              <TouchableOpacity
                key={f.key}
                style={[styles.dropdownItem, filter === f.key && styles.dropdownItemActive]}
                onPress={() => { setFilter(f.key); setDropdownOpen(false); }}
              >
                <Text style={[styles.dropdownItemText, filter === f.key && styles.dropdownItemTextActive]}>
                  {f.label}
                </Text>
                {filter === f.key && (
                  <Ionicons name="checkmark" size={14} color="#E50914" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Grid */}
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#E50914" />
        </View>
      ) : (
        <FlatList
          data={displayMovies}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => <MovieCard movie={item} />}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="film-outline" size={48} color="#333" />
              <Text style={styles.emptyText}>
                {searchQuery ? 'No results found' : 'No movies'}
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoMini: {
    width: 32, height: 32, borderRadius: 8,
    backgroundColor: '#E50914', justifyContent: 'center', alignItems: 'center',
  },
  logoM: { color: '#fff', fontWeight: '900', fontSize: 20 },
  logoText: { color: '#fff', fontWeight: '800', fontSize: 20, letterSpacing: 4 },
  searchRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, marginVertical: 12, gap: 8,
  },
  searchWrap: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#1a1a1a', borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 10,
    gap: 8, borderWidth: 1, borderColor: '#2a2a2a',
  },
  searchInput: { flex: 1, color: '#fff', fontSize: 14, padding: 0 },
  dropdownBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#1a1a1a', borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 10,
    borderWidth: 1, borderColor: '#333',
  },
  dropdownBtnText: { color: '#fff', fontSize: 13, fontWeight: '600', maxWidth: 90 },
  modalOverlay: { flex: 1 },
  dropdownMenu: {
    position: 'absolute', backgroundColor: '#1e1e1e',
    borderRadius: 12, borderWidth: 1, borderColor: '#333',
    overflow: 'hidden', elevation: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5, shadowRadius: 8,
  },
  dropdownItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#2a2a2a',
  },
  dropdownItemActive: { backgroundColor: '#2a0a0a' },
  dropdownItemText: { color: '#ccc', fontSize: 14, fontWeight: '500' },
  dropdownItemTextActive: { color: '#E50914', fontWeight: '700' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  grid: { paddingHorizontal: 16, paddingBottom: 20 },
  row: { justifyContent: 'space-between' },
  empty: { alignItems: 'center', marginTop: 80, gap: 12 },
  emptyText: { color: '#555', fontSize: 16 },
});