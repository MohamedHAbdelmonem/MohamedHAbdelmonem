![Data Science · Moneam · Python, SQL and statistics](assets/data-science.svg)

[![Featured project · PixCrawler · Image datasets for computer vision · Collection and validation](assets/pixcrawler-data.svg)](https://github.com/alaamer12/PixCrawler)

I helped build **[PixCrawler](https://github.com/alaamer12/PixCrawler)** to turn search terms into datasets for computer vision. I wrote the [image downloader](https://github.com/alaamer12/PixCrawler/commit/96c5041ac4ef3b387c14e3b2c86118da0dad71cb), added [data integrity tests](https://github.com/alaamer12/PixCrawler/commit/90d96e3581e034831a37da35562cddffeaec11a3) and built the [dataset API](https://github.com/alaamer12/PixCrawler/commit/b26c05aa39d1d6fa9f5ef34caca5ea6b61e2b89a).

## City Pulse · Statistical analysis

**When do NYC yellow taxi pickups peak?** I analyzed **2,786,363 trips** from January 2024. Pickups peaked at **6 pm on weekdays** and **4 pm on weekends**.

![Average hourly yellow taxi pickups in January 2024, comparing 23 weekdays with 8 weekend days.](assets/city-pulse.svg)

**Were peak-hour rides more expensive?** Average fares were **$0.65 lower** during peak hours. These averages include trips of different lengths and routes.

<details>
<summary>Explore the data and methods</summary>

- **Data preparation** · I started with 2,964,624 records. I filtered by date, checked missing values and removed implausible trip durations, distances and speeds.
- **Hourly demand** · I divided each hour’s pickup count by the number of days in its group, 23 weekdays or 8 weekend days.
- **Fare comparison** · Mean fares were **$17.55** at peak times and **$18.20** off peak. I used Welch’s two-sample t-test to compare the means (t = −30.13, p < 0.001).
- **Dimensionality reduction** · I standardized eight trip and payment variables. The first three principal components captured **82.48%** of the variance.

</details>

## AI & machine learning

![FER2013 · 64.26% test accuracy. Movie revenue · Test R² of 0.863 on log revenue.](assets/models.svg)

**Computer vision** · I compared eight neural networks on FER2013. My CNN outperformed VGG16 by **4.16 percentage points** with **88% fewer parameters**. I built a FastAPI demo to try each model on the same photo.

**[Movie revenue prediction](https://github.com/joe101-cmyk/Regression/blob/add-xgboost-notebook/notebooks/Movie_Revenue_Preprocessing_and_XGBoost.ipynb)** · I trained XGBoost on post-release data and evaluated it on **3,679 films**. Adding the release weekday lowered mean absolute error by about **$175,000** per film, even though R² barely changed.

<details>
<summary><strong>Explore the model comparisons</strong></summary>

### FER2013 · Seven expression classes

![Test accuracy across eight models. ImprovedCNN leads at 64.26%, followed by VGG16 at 60.10% and ResNet50 at 59.54%.](assets/fer2013.png)

ImprovedCNN used **1.77 million** parameters. VGG16 used **14.78 million**. Both models used the same test split.

### Movie revenue · Feature selection

| XGBoost experiment | Test R² on log revenue | Mean absolute error in USD |
| --- | ---: | ---: |
| Default settings | 0.8582 | $26.95M |
| Tuned model | 0.8636 | $26.51M |
| Selected features | 0.8633 | $26.12M |
| Selected features + release weekday | 0.8632 | $25.95M |

I used cross-validation on the training set to select the final model. The two metrics answer different questions. R² describes the fit on the log scale, while absolute error measures the size of a miss in dollars.

[Read the XGBoost notebook](https://github.com/joe101-cmyk/Regression/blob/add-xgboost-notebook/notebooks/Movie_Revenue_Preprocessing_and_XGBoost.ipynb)

</details>

<details>
<summary><strong>More projects · Databases and software</strong></summary>

### Database projects

- **University Performance** · I combined seven datasets in SQL Server using SSIS. The Power BI report connects assessment scores with activity on the learning platform.
- **Student Records** · I built a Python portal with five access roles, restricted SQL views and encrypted student records.
- **Library Management** · I used Oracle PL/SQL to track loans and late fees, then tested how a lock in one session can delay a transaction in another.

### Software projects

<a href="https://github.com/MohamedH2005/Smart-Cart"><img src="assets/smartcart.svg" width="49%" alt="SmartCart · Java Swing inventory, sales and reporting app"></a>&nbsp;<a href="https://github.com/MohamedH2005/AUTO-BL3A2L"><img src="assets/autoelite.svg" width="49%" alt="AutoElite · Compare vehicles, estimate payments and book test drives"></a>

</details>
