import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Search, Filter, MapPin, Clock } from 'lucide-react-native';

export default function SearchTab() {
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'WebTech Solutions',
      location: 'Mumbai',
      salary: '₹10-15 LPA',
      type: 'Full-time',
      posted: '1 day ago'
    },
    {
      id: 2,
      title: 'Backend Engineer',
      company: 'CloudSystems',
      location: 'Bangalore',
      salary: '₹18-25 LPA',
      type: 'Remote',
      posted: '2 days ago'
    },
    {
      id: 3,
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Hyderabad',
      salary: '₹20-30 LPA',
      type: 'Full-time',
      posted: '3 days ago'
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search Jobs</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search color="#64748b" size={20} strokeWidth={2} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for jobs, companies..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter color="#64748b" size={20} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.results} showsVerticalScrollIndicator={false}>
        <Text style={styles.resultsCount}>
          {searchResults.length} jobs found
        </Text>

        {searchResults.map((job) => (
          <TouchableOpacity key={job.id} style={styles.jobCard} activeOpacity={0.7}>
            <View style={styles.jobHeader}>
              <Text style={styles.jobTitle}>{job.title}</Text>
              <Text style={styles.jobSalary}>{job.salary}</Text>
            </View>
            <Text style={styles.jobCompany}>{job.company}</Text>
            
            <View style={styles.jobDetails}>
              <View style={styles.jobDetail}>
                <MapPin color="#64748b" size={14} strokeWidth={2} />
                <Text style={styles.jobDetailText}>{job.location}</Text>
              </View>
              <View style={styles.jobDetail}>
                <Clock color="#64748b" size={14} strokeWidth={2} />
                <Text style={styles.jobDetailText}>{job.posted}</Text>
              </View>
            </View>
            
            <View style={styles.jobFooter}>
              <View style={[styles.jobType, 
                job.type === 'Remote' ? styles.remoteType : styles.fullTimeType
              ]}>
                <Text style={[styles.jobTypeText,
                  job.type === 'Remote' ? styles.remoteTypeText : styles.fullTimeTypeText
                ]}>{job.type}</Text>
              </View>
              <TouchableOpacity style={styles.applyButton}>
                <Text style={styles.applyButtonText}>Apply Now</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#000',
  },
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  results: {
    flex: 1,
    paddingHorizontal: 20,
  },
  resultsCount: {
    fontSize: 16,
    color: '#64748b',
    marginVertical: 16,
  },
  jobCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    flex: 1,
    marginRight: 8,
  },
  jobSalary: {
    fontSize: 16,
    fontWeight: '700',
    color: '#10b981',
  },
  jobCompany: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 12,
  },
  jobDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  jobDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobDetailText: {
    fontSize: 12,
    color: '#64748b',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobType: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  fullTimeType: {
    backgroundColor: '#eff6ff',
  },
  remoteType: {
    backgroundColor: '#f0fdf4',
  },
  jobTypeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  fullTimeTypeText: {
    color: '#3b82f6',
  },
  remoteTypeText: {
    color: '#10b981',
  },
  applyButton: {
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
});