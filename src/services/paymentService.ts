import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2020-08-27'
});

export const paymentService = {
  createPaymentIntent: async (amount: number, currency: string) => {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency
      });
      return paymentIntent;
    } catch (error) {
      console.error('Create payment intent error:', error);
      throw new Error('Payment processing failed');
    }
  }
};