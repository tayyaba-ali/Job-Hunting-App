import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useApp } from '@/contexts/AppContext';
import { 
  Briefcase, 
  TrendingUp, 
  Users, 
  Award,
  ArrowRight,
  MapPin,
  Clock
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function HomeTab() {
  const { currentUser } = useApp();

  const quickStats = [
    { icon: Briefcase, label: 'Jobs Available', value: '1,247', color: '#3b82f6' },
    { icon: Users, label: 'Active Employers', value: '326', color: '#10b981' },
    { icon: Award, label: 'Success Stories', value: '892', color: '#f59e0b' },
    { icon: TrendingUp, label: 'Growth Rate', value: '24%', color: '#ef4444' },
  ];

  const featuredJobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp Inc.',
      location: 'Mumbai',
      salary: '₹15-25 LPA',
      type: 'Full-time',
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'InnovateLabs',
      location: 'Bangalore',
      salary: '₹20-30 LPA',
      type: 'Full-time',
      posted: '1 day ago'
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      company: 'DesignStudio',
      location: 'Pune',
      salary: '₹12-18 LPA',
      type: 'Remote',
      posted: '3 days ago'
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>
            Welcome back,
          </Text>
          <Text style={styles.userName}>
            {currentUser?.firstName} {currentUser?.lastName}
          </Text>
          <Text style={styles.userType}>
            {currentUser?.userType}
          </Text>
        </View>
        <View style={styles.headerIcon}>
          <Briefcase color="#1e3a8a" size={32} strokeWidth={2} />
        </View>
      </View>

      <View style={styles.quickStats}>
        <Text style={styles.sectionTitle}>Quick Stats</Text>
        <View style={styles.statsGrid}>
          {quickStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: `${stat.color}15` }]}>
                <stat.icon color={stat.color} size={24} strokeWidth={2} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {currentUser?.userType === 'JobSeeker' && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Jobs</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
              <ArrowRight color="#3b82f6" size={16} strokeWidth={2} />
            </TouchableOpacity>
          </View>
          
          {featuredJobs.map((job) => (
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
        </View>
      )}

      {currentUser?.userType === 'Employer' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Employer Dashboard</Text>
          
          <View style={styles.employerActions}>
            <TouchableOpacity style={styles.actionCard} activeOpacity={0.7}>
              <View style={styles.actionIcon}>
                <Briefcase color="#3b82f6" size={24} strokeWidth={2} />
              </View>
              <Text style={styles.actionTitle}>Post New Job</Text>
              <Text style={styles.actionSubtitle}>Find the perfect candidate</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard} activeOpacity={0.7}>
              <View style={styles.actionIcon}>
                <Users color="#10b981" size={24} strokeWidth={2} />
              </View>
              <Text style={styles.actionTitle}>Manage Applications</Text>
              <Text style={styles.actionSubtitle}>Review candidate profiles</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          <Text style={styles.activityText}>
            Welcome to JHP! Your account is now active and ready to use.
          </Text>
          <Text style={styles.activityTime}>Just now</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#ffffff',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 2,
  },
  userType: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '600',
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: '600',
  },
  quickStats: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: (width - 56) / 2,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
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
  employerActions: {
    gap: 12,
  },
  actionCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  activityCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  activityText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  activityTime: {
    fontSize: 12,
    color: '#9ca3af',
  },
});