module.exports = {
  enroll: async (empId) => {
    console.log(`Enrolled fingerprint for ${empId}`);
    // return dummy template as base64 string
    return Buffer.from(empId + "-template").toString('base64');
  },

  verify: async (empId, storedTemplate) => {
    // simulate capture and match
    const capturedTemplate = Buffer.from(empId + "-template").toString('base64');
    const matched = capturedTemplate === storedTemplate;
    console.log(`Verification for ${empId}: ${matched}`);
    return matched;
  }
};
