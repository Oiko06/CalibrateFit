# CalibrateFit

[Open the live app](https://oiko06.github.io/CalibrateFit/)

Turn paired observations into a regression line. Check residuals before using the model.

## Method and example

Paste reference values (X) and sensor readings (Y). The starting data are synthetic. Replace them with your own pairs or load a two-column text file. For decimal points, separate the columns with commas, spaces, tabs or semicolons. The header is optional. No quoted fields or missing values. Maximum 10,000 observations.

The slope is the centered cross-product divided by the centered X sum of squares. The intercept forces the line through the means. Residual standard deviation uses n − 2 degrees of freedom. R² is undefined for constant Y. The model assumes negligible uncertainty in X. Inverse estimates can be unstable when the slope is near zero.

Try X = 0, 1, 2 with Y = 1, 3, 5. The expected slope is 2 and the intercept is 1. Switch to residuals and export the fitted table for independent checks.

## Import a decimal-comma CSV

Paste the following into Reference data or save it as UTF-8 and choose **Import CSV**.

```csv
X;Y
-0,5;0,25
0;1,25
1,5;4,25
```

The line has slope 2 and intercept 1.25. A semicolon (or Greek question mark U+037E) selects two semicolon-separated fields for the whole file, including the optional `X;Y` header. Each field can use a decimal comma or point. Omit thousands separators. With no semicolon, `1,5` remains a pair of integers. Export still uses comma-separated columns and decimal points.

## Leave-one-out prediction error

Try these observations in Reference data.

```csv
X,Y
0,1
1,2
2,1
```

Holding out each pair gives signed errors of −2, 1 and −2 in Y units. The root mean squared error (RMSE) is √3, about 1.732. The panel shows the first largest absolute miss in a tie. Inspect that measurement and the model assumptions before deciding whether to repeat it.

The calculation uses the ordinary least squares identity for a line with an intercept. Divide each residual by 1 − h, where h = 1/n + (x − mean X)² / Σ(x − mean X)². This takes one pass after fitting. When 1 − h is at most 10⁻¹⁰ the panel withholds the score because omitting that point can make the fit singular or numerically unstable. The main fit remains available.

This estimates forward prediction error for individual readings. Repeated readings at the same X may still appear in the training data. For an independent check, use a separate calibration run.

## Local use and tests

Open index.html in a modern browser. No installation, account or data upload is required. Run `node test.cjs` with Node.js 20+ for numerical tests against the embedded functions.

MIT license. Built with AI assistance.
