/* Event configuration */
export const EVENT_CONFIG = {
  notifications: {
    email: {
      enabled: true,
      fromAddress: 'no-reply@familyapp.com'
    },
    sms: {
      enabled: false,
      provider: 'twilio',
      apiKey: process.env.TWILIO_API_KEY
    }
  },
  realTimeUpdates: {
    enabled: true,
    provider: 'socket.io',
    url: 'https://realtime.familyapp.com'
  }
};