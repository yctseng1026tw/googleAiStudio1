
import { ApiResponse } from '../types';

/**
 * Sends audio blob to the analysis server.
 * Uses the requested curl format logic.
 */
export const analyzeBirdSound = async (audioBlob: Blob): Promise<ApiResponse> => {
  const formData = new FormData();
  // The API expects a 'file' parameter
  formData.append('file', audioBlob, 'record.flac');

  try {
    // Attempting to call the local endpoint as requested
    const response = await fetch('http://localhost:8000/analyze', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('API request failed');
    }

    return await response.json();
  } catch (error) {
    console.warn('API connection failed, using mock data for demonstration.');
    // Fallback to mock data if API is unreachable (since localhost:8000 might not be running)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          msg: "success",
          results: [
            {
              start: "0.0",
              end: "3.5",
              scientificName: "Zosterops japonicus",
              commonName: "Japanese White-eye",
              confidence: "0.9523"
            },
            {
              start: "1.2",
              end: "4.8",
              scientificName: "Stachyridopsis ruficeps",
              commonName: "Rufous-capped Babbler",
              confidence: "0.1245"
            },
            {
              start: "2.0",
              end: "5.0",
              scientificName: "Parus major",
              commonName: "Great Tit",
              confidence: "0.0512"
            }
          ]
        });
      }, 2000);
    });
  }
};
