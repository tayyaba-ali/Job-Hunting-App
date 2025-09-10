import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useApp } from '@/contexts/AppContext';
import { Briefcase, Plus, Eye, CreditCard as Edit3, Calendar, Users, MapPin, Clock } from 'lucide-react-native';

export default function JobsTab() {
  const { currentUser } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'applied' | 'posted'>('all');

  const allJobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp Inc.',
      location: 'Mumbai',
      salary: '₹15-25 LPA',
      type: 'Full-time',
      posted: '2 days ago',
      status: 'Open'
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'InnovateLabs',
      location: 'Bangalore',
      salary: '₹20-30 LPA',
      type: 'Full-time',
      posted: '1 day ago',
      status: 'Open'
    },
  ];

  const appliedJobs = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'WebTech Solutions',
      appliedDate: '3 days ago',
      status: 'Under Review'
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      company: 'DesignStudio',
      appliedDate: '1 week ago',
      status: 'Interview Scheduled'
    },
  ];

  const postedJobs = [
    {
      id: 1,
      title: 'Backend Developer',
      posted: '5 days ago',
      applications: 24,
      status: 'Active'
    },
    {
      id: 2,
      title: 'DevOps Engineer',
      posted: '2 weeks ago',
      applications: 18,
      status: 'Active'
    },
  ];

  const renderTabButton = (tabKey: typeof activeTab, label: string) => (
    <TouchableOpacity
      style={[styles.tabButton, activeTab === tabKey && styles.activeTabButton]}
      onPress={() => setActiveTab(tabKey)}
    >
      <Text style={[styles.tabButtonText, activeTab === tabKey && styles.activeTabButtonText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderJobCard = (job: any, type: 'all' | 'applied' | 'posted') => (
    <TouchableOpacity key={job.id} style={styles.jobCard} activeOpacity={0.7}>
      {type === 'all' && (
        <>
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
            <View style={[styles.jobType, styles.fullTimeType]}>
              <Text style={[styles.jobTypeText, styles.fullTimeTypeText]}>{job.type}</Text>
            </View>
            <TouchableOpacity style={styles.applyButton}>
              <Text style={styles.applyButtonText}>Apply Now</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {type === 'applied' && (
        <>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <View style={[styles.statusBadge, 
              job.status === 'Under Review' ? styles.reviewStatus : styles.interviewStatus
            ]}>
              <Text style={[styles.statusText,
                job.status === 'Under Review' ? styles.reviewStatusText : styles.interviewStatusText
              ]}>{job.status}</Text>
            </View>
          </View>
          <Text style={styles.jobCompany}>{job.company}</Text>
          <View style={styles.jobDetail}>
            <Calendar color="#64748b" size={14} strokeWidth={2} />
            <Text style={styles.jobDetailText}>Applied {job.appliedDate}</Text>
          </View>
        </>
      )}

      {type === 'posted' && (
        <>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <TouchableOpacity style={styles.editButton}>
              <Edit3 color="#64748b" size={16} strokeWidth={2} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.jobStats}>
            <View style={styles.jobStat}>
              <Users color="#64748b" size={14} strokeWidth={2} />
              <Text style={styles.jobStatText}>{job.applications} applications</Text>
            </View>
            <View style={styles.jobStat}>
              <Calendar color="#64748b" size={14} strokeWidth={2} />
              <Text style={styles.jobStatText}>Posted {job.posted}</Text>
            </View>
          </View>
          
          <View style={styles.jobFooter}>
            <View style={[styles.statusBadge, styles.activeStatus]}>
              <Text style={[styles.statusText, styles.activeStatusText]}>{job.status}</Text>
            </View>
            <TouchableOpacity style={styles.viewButton}>
              <Eye color="#3b82f6" size={16} strokeWidth={2} />
              <Text style={styles.viewButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {currentUser?.userType === 'Employer' ? 'Manage Jobs' : 'My Jobs'}
        </Text>
        {currentUser?.userType === 'Employer' && (
          <TouchableOpacity style={styles.addButton}>
            <Plus color="#ffffff" size={20} strokeWidth={2} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.tabContainer}>
        {currentUser?.userType === 'JobSeeker' ? (
          <>
            {renderTabButton('all', 'All Jobs')}
            {renderTabButton('applied', 'Applied')}
          </>
        ) : (
          <>
            {renderTabButton('posted', 'Posted Jobs')}
            {renderTabButton('all', 'All Jobs')}
          </>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'all' && allJobs.map(job => renderJobCard(job, 'all'))}
        {activeTab === 'applied' && appliedJobs.map(job => renderJobCard(job, 'applied'))}
        {activeTab === 'posted' && postedJobs.map(job => renderJobCard(job, 'posted'))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  addButton: {
    width: 40,
    height: 40,
    backgroundColor: '#1e3a8a',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  activeTabButton: {
    backgroundColor: '#1e3a8a',
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  activeTabButtonText: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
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
  jobStats: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  jobStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobStatText: {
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
  jobTypeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  fullTimeTypeText: {
    color: '#3b82f6',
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
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  reviewStatus: {
    backgroundColor: '#fef3c7',
  },
  interviewStatus: {
    backgroundColor: '#dbeafe',
  },
  activeStatus: {
    backgroundColor: '#d1fae5',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  reviewStatusText: {
    color: '#d97706',
  },
  interviewStatusText: {
    color: '#2563eb',
  },
  activeStatusText: {
    color: '#16a34a',
  },
  editButton: {
    padding: 4,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewButtonText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
  },
});