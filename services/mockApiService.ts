
import { Lead } from '../types';

/**
 * Simulates submitting a lead to a backend API.
 * In a real application, this would be an actual HTTP request.
 * It includes mock validation and simulates network delay.
 */
export const submitLead = (lead: Lead): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve, reject) => {
    console.log("Simulating lead submission:", lead);

    // Simulate network delay
    setTimeout(() => {
      // Mock validation
      if (!lead.email.includes('@')) {
        console.error("Mock API Error: Invalid email format.");
        return reject({ success: false, message: "Invalid email format provided." });
      }
      
      if (lead.name.length < 2) {
        console.error("Mock API Error: Name is too short.");
        return reject({ success: false, message: "Name must be at least 2 characters." });
      }

      // Simulate a successful submission
      console.log("Mock API: Lead successfully processed.");
      resolve({ 
        success: true, 
        message: "Lead submitted successfully. We will be in touch shortly." 
      });
      // In a real backend, this is where you would trigger WhatsApp, email, and CRM integrations.
    }, 1500); // 1.5 second delay
  });
};
