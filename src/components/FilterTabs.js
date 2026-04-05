import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

const FILTERS = [
  { key: 'popular', label: 'Popular' },
  { key: 'top_rated', label: 'Top Movies' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'now_playing', label: 'Now Playing' },
];

export default function FilterTabs({ active, onChange }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTERS.map((f) => (
        <TouchableOpacity
          key={f.key}
          onPress={() => onChange(f.key)}
          style={[styles.tab, active === f.key && styles.activeTab]}
        >
          <Text style={[styles.label, active === f.key && styles.activeLabel]}>
            {f.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 8, gap: 8, flexDirection: 'row' },
  tab: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: '#1a1a1a',
    borderWidth: 1, borderColor: '#333',
  },
  activeTab: { backgroundColor: '#E50914', borderColor: '#E50914' },
  label: { color: '#aaa', fontSize: 13, fontWeight: '600' },
  activeLabel: { color: '#fff' },
});