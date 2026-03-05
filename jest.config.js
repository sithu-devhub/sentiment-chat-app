module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  moduleFileExtensions: ['js', 'jsx'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  reporters: [
    'default',
    ['jest-html-reporter', {
      pageTitle: 'Chat App Test Report',
      outputPath: 'test-report.html',
      includeFailureMsg: true,
      includeSuiteFailure: true
    }]
  ]
};
