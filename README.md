# CalibrateFit

[Open the live app](https://oiko06.github.io/CalibrateFit/)

Turn paired observations into a regression line. Check residuals before using the model.

## Method and example

Paste reference values (X) and sensor readings (Y). The starting data are synthetic. Replace them with your own pairs or load a two-column text file. Use decimal points and an optional X,Y header. No quoted fields or missing values. Maximum 10,000 observations.

The slope is the centered cross-product divided by the centered X sum of squares. The intercept forces the line through the means. Residual standard deviation uses n − 2 degrees of freedom. R² is undefined for constant Y. The model assumes negligible uncertainty in X. Inverse estimates can be unstable when the slope is near zero.

Try X = 0, 1, 2 with Y = 1, 3, 5. The expected slope is 2 and the intercept is 1. Switch to residuals and export the fitted table for independent checks.

## Local use and tests

Open index.html in a modern browser. No installation, account or data upload is required. Run `node test.cjs` with Node.js 20+ for numerical tests against the embedded functions.

MIT license. Built with AI assistance.
