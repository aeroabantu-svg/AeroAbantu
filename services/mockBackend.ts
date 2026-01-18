import { UserProfile, EmergencyContact, Location } from '../types';
import { MOCK_USER, MOCK_CONTACTS } from '../constants';

// Simulating Firebase Auth and Database interactions

export const loginUser = async (email: string, pass: string): Promise<UserProfile> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_USER), 800);
  });
};

export const registerUser = async (email: string, pass: string, name: string): Promise<UserProfile> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ...MOCK_USER, name, email }), 800);
  });
};

export const triggerEmergency = async (location: Location): Promise<boolean> => {
  console.log("------------------------------------------------");
  console.log("🚨 EMERGENCY LOGIC INITIATED 🚨");
  console.log(`Coords: ${location.lat}, ${location.lng}`);

  // In a real deployed environment, this would be:
  /*
  try {
    const response = await fetch('/api/emergency-trigger', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: MOCK_USER,
        location: location,
        contacts: MOCK_CONTACTS
      })
    });
    const result = await response.json();
    console.log("API Result:", result);
    return result.success;
  } catch (e) {
    console.error("API Call Failed", e);
    // Fallback to local logic if API fails
  }
  */
 
  console.log("Sending SMS to contacts via Twilio/Resend...");
  console.log("Notifying Emergency Services...");
  console.log("------------------------------------------------");
  
  // Simulate API call latency
  return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
};

export const updateLiveLocation = async (userId: string, location: Location) => {
  console.debug(`[Firebase] Updated location for ${userId}: ${location.lat}, ${location.lng}`);
};