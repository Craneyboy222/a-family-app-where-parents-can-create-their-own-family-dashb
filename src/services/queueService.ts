import Queue from 'bull';

const jobQueue = new Queue('jobQueue');

export const queueService = {
  addJob: async (jobData: any) => {
    try {
      await jobQueue.add(jobData);
    } catch (error) {
      console.error('Queue add job error:', error);
    }
  },

  processJobs: () => {
    jobQueue.process(async (job, done) => {
      try {
        // Process job
        done();
      } catch (error) {
        console.error('Job processing error:', error);
        done(new Error('Job failed'));
      }
    });
  }
};