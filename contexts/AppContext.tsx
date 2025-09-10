import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AppState } from '@/types/User';

interface AppContextType extends AppState {
  registerUser: (userData: Omit<User, 'id' | 'isApproved' | 'registeredAt'>) => Promise<void>;
  authenticateUser: (pin: string) => Promise<boolean>;
  approveUser: (userId: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    currentUser: null,
    isAuthenticated: false,
    registeredUsers: []
  });

  // Mock admin auto-approval for demo (in real app, this would be handled by admin)
  const mockAdminApproval = (user: User) => {
    setTimeout(() => {
      // Simulate admin approval process
      setState(prev => ({
        ...prev,
        registeredUsers: prev.registeredUsers.map(u => 
          u.id === user.id 
            ? { ...u, isApproved: true, approvedAt: new Date() }
            : u
        )
      }));
      
      // Send approval email notification
      sendApprovalEmail(user);
    }, 2000); // 2 second delay to simulate admin processing
  };

  const sendApprovalEmail = (user: User) => {
    // In a real app, this would integrate with an email service like SendGrid, AWS SES, etc.
    const emailContent = {
      to: user.email,
      subject: 'JHP Account Approved - Welcome to Job Hunting Portal!',
      body: `
        Dear ${user.firstName} ${user.lastName},
        
        Congratulations! Your JHP (Job Hunting Portal) account has been approved by our admin team.
        
        Account Details:
        - Name: ${user.firstName} ${user.lastName}
        - Email: ${user.email}
        - Account Type: ${user.userType}
        - Approval Date: ${new Date().toLocaleDateString()}
        
        You can now access the full features of JHP using your 4-digit PIN.
        
        ${user.userType === 'JobSeeker' 
          ? 'As a Job Seeker, you can now browse and apply for jobs, manage your applications, and update your profile.'
          : 'As an Employer, you can now post job openings, manage applications, and find the perfect candidates for your company.'
        }
        
        Welcome to the JHP community!
        
        Best regards,
        JHP Admin Team
        
        ---
        This is an automated message. Please do not reply to this email.
      `
    };
    
    // Simulate email sending (in real app, this would be an API call)
    console.log('📧 EMAIL SENT SUCCESSFULLY!');
    console.log('='.repeat(50));
    console.log(`To: ${emailContent.to}`);
    console.log(`Subject: ${emailContent.subject}`);
    console.log('Body:');
    console.log(emailContent.body);
    console.log('='.repeat(50));
    
    // You could also show a toast notification or alert to simulate email delivery
    // Alert.alert('Email Sent', `Approval email sent to ${user.email}`);
  };

  const registerUser = async (userData: Omit<User, 'id' | 'isApproved' | 'registeredAt'>) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      isApproved: false,
      registeredAt: new Date()
    };

    setState(prev => ({
      ...prev,
      registeredUsers: [...prev.registeredUsers, newUser]
    }));

    // Trigger mock admin approval process
    console.log(`📝 New registration submitted for admin review: ${newUser.firstName} ${newUser.lastName} (${newUser.email})`);
    mockAdminApproval(newUser);
  };

  const authenticateUser = async (pin: string): Promise<boolean> => {
    const user = state.registeredUsers.find(u => u.pin === pin && u.isApproved);
    
    if (user) {
      setState(prev => ({
        ...prev,
        currentUser: user,
        isAuthenticated: true
      }));
      return true;
    }
    return false;
  };

  const approveUser = (userId: string) => {
    setState(prev => ({
      ...prev,
      registeredUsers: prev.registeredUsers.map(user =>
        user.id === userId
          ? { ...user, isApproved: true, approvedAt: new Date() }
          : user
      )
    }));
  };

  const logout = () => {
    setState(prev => ({
      ...prev,
      currentUser: null,
      isAuthenticated: false
    }));
  };

  return (
    <AppContext.Provider value={{
      ...state,
      registerUser,
      authenticateUser,
      approveUser,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}